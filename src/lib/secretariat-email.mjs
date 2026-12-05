const EMAIL = /^[^\s<>@,;\r\n]+@[^\s<>@,;\r\n]+\.[^\s<>@,;\r\n]+$/
const labels = {
  nom: 'Nom', prenom: 'Prénom', email: 'E-mail du demandeur', telephone: 'Téléphone',
  message: 'Message', date_naissance: 'Date de naissance', lieu_naissance: 'Lieu de naissance',
  nom_pere: 'Nom du père', nom_mere: 'Nom de la mère', adresse_envoi: 'Adresse d’envoi',
  date_bapteme: 'Date du baptême', eglise_bapteme: 'Église du baptême',
  adresse_moment_bapteme: 'Adresse au moment du baptême', motif: 'Motif de la demande',
  remarques: 'Remarques', type_certificat: 'Type de certificat', sacrement: 'Sacrement',
}
const technical = new Set(['id','created_at','lu_at','est_traite','is_read','updated_at'])
function readEmailConfig(env) {
  const to = env.SECRETARIAT_EMAIL_TO?.trim(), from = env.SECRETARIAT_EMAIL_FROM?.trim()
  const invalidVariables = []
  if (env.SECRETARIAT_EMAIL_ENABLED !== 'true') invalidVariables.push('SECRETARIAT_EMAIL_ENABLED')
  if (!env.RESEND_API_KEY) invalidVariables.push('RESEND_API_KEY')
  if (!EMAIL.test(to || '')) invalidVariables.push('SECRETARIAT_EMAIL_TO')
  if (!EMAIL.test(from || '')) invalidVariables.push('SECRETARIAT_EMAIL_FROM')
  // The production recipient requires a second, explicit operator confirmation.
  const testOnly = env.SECRETARIAT_EMAIL_ALLOW_PRODUCTION !== 'true'
  if (to?.toLowerCase() === 'secr.upsf@gmail.com' && testOnly)
    invalidVariables.push('SECRETARIAT_EMAIL_TO (incompatible with test mode)')
  const config = invalidVariables.length ? null : { to, from, apiKey: env.RESEND_API_KEY, testOnly }
  return { config, invalidVariables }
}

export function emailConfig(env) {
  return readEmailConfig(env).config
}

export function notificationServerConfig(env) {
  const { config, invalidVariables } = readEmailConfig(env)
  const url = env.SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL
  const key = env.SUPABASE_SERVICE_ROLE_KEY
  if (!url) invalidVariables.push('SUPABASE_URL or NEXT_PUBLIC_SUPABASE_URL')
  if (!key) invalidVariables.push('SUPABASE_SERVICE_ROLE_KEY')
  return { config, url, key, invalidVariables }
}
export function notificationEmail(job, config) {
  if (!['messages','demandes_certificat'].includes(job.source_table)) throw new Error('INVALID_SOURCE')
  const d = job.payload
  if (!d || !EMAIL.test(d.email || '')) throw new Error('INVALID_REPLY_TO')
  const kind = job.source_table === 'messages' ? 'Message de contact' : 'Demande de certificat'
  const text = [kind, `Référence : ${job.source_id}`, `Reçu le : ${job.created_at}`, '',
    ...Object.entries(d).filter(([k]) => !technical.has(k)).map(([k,v]) =>
      `${labels[k] || k.replaceAll('_',' ')} :\n${v == null || v === '' ? 'Non précisé' : typeof v === 'object' ? JSON.stringify(v) : v}\n`),
    'Pour répondre au demandeur, utilisez Répondre. La demande reste disponible dans l’espace secrétariat.',
  ].join('\n')
  // Plain text intentionally: no user-supplied HTML or mail headers.
  return { from: config.from, to: [config.to], reply_to: d.email,
    subject: `[Sarments] ${kind} — réf. ${job.source_id}`, text }
}

export async function deliverNotifications(client, config, fetcher = fetch) {
  const counts = { accepted: 0, failed: 0 }
  const rpc = async (name, args) => {
    const { data, error } = await client.rpc(name,args).abortSignal(AbortSignal.timeout(10000))
    if (error) throw new Error('QUEUE_UNAVAILABLE')
    return data
  }
  for (let i=0;i<1;i++) {
    const jobs = await rpc('claim_secretariat_email', {p_test_recipient:config.testOnly ? config.to : null})
    const job = jobs?.[0]
    if (!job) break
    let providerId = null, failure = null
    try {
      // Freeze destination, sender, content and Reply-To before the first send.
      // A config change during a retry must not change an idempotent request.
      const delivery = await rpc('prepare_secretariat_email', {
        p_id: job.id,p_token: job.lease_token,p_delivery: job.delivery || notificationEmail(job,config),
      })
      if (!delivery) throw new Error('LEASE_LOST')
      if (delivery.to?.length !== 1 || delivery.to[0] !== config.to) throw new Error('RECIPIENT_CHANGED')
      const response = await fetcher('https://api.resend.com/emails', {
        method:'POST',signal:AbortSignal.timeout(10000),
        headers:{Authorization:`Bearer ${config.apiKey}`,'Content-Type':'application/json','Idempotency-Key':`secretariat/${job.id}`},
        body:JSON.stringify(delivery),
      })
      if (!response.ok) throw new Error(`PROVIDER_HTTP_${response.status}`)
      const result = await response.json()
      if (typeof result.id !== 'string' || !result.id) throw new Error('PROVIDER_UNCONFIRMED')
      providerId = result.id
    } catch (e) {
      // Do not persist provider bodies, keys or personal details in error logs.
      failure = /^(INVALID_REPLY_TO|LEASE_LOST|RECIPIENT_CHANGED|PROVIDER_HTTP_\d{3}|PROVIDER_UNCONFIRMED)$/.test(e.message) ? e.message : 'DELIVERY_UNCONFIRMED'
    }
    const saved = await rpc('finish_secretariat_email', {p_id:job.id,p_token:job.lease_token,p_provider_id:providerId,p_error:failure})
    if (!saved) throw new Error('LEASE_LOST')
    if (providerId) counts.accepted++; else counts.failed++
  }
  return counts
}
