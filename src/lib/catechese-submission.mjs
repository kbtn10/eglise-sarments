import { validateRegistration } from './catechese-schema.mjs'
export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
export const STATUSES = ['Nouvelle', 'En cours', 'À compléter', 'Validée']
export const reply = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

export async function readBody(request) {
  if (!request.headers.get('content-type')?.includes('application/json')) throw new Error('FORMAT')
  const reader = request.body?.getReader()
  if (!reader) throw new Error('FORMAT')
  let total = 0, chunks = []
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      total += value.byteLength
      if (total > 20000) { await reader.cancel(); throw new Error('SIZE') }
      chunks.push(value)
    }
  } finally { reader.releaseLock() }
  const bytes = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length }
  return JSON.parse(new TextDecoder().decode(bytes))
}

export async function handleSubmission(request, client, ipHash) {
  const origin = request.headers.get('origin')
  // Next may use an internal hostname in request.url. Host remains the visitor's
  // destination; Vercel supplies the external protocol. Never trust forwarded-host.
  const url = new URL(request.url)
  const protocol = request.headers.get('x-forwarded-proto')?.split(',')[0].trim() || url.protocol.replace(':','')
  let allowedOrigin
  try { allowedOrigin = new URL(`${protocol}://${request.headers.get('host') || url.host}`).origin } catch { allowedOrigin = null }
  if (origin && origin !== allowedOrigin) return reply({ ok: false, message: 'Origine de la demande non autorisée.' }, 403)
  let input
  try { input = await readBody(request) } catch (e) { return reply({ ok: false, message: e.message === 'SIZE' ? 'Le formulaire est trop volumineux.' : 'Le formulaire reçu est invalide.' }, e.message === 'SIZE' ? 413 : 400) }
  if (!input || !UUID.test(input.submission_id || '') || (input.website != null && (typeof input.website !== 'string' || input.website.trim()))) return reply({ ok: false, message: 'La demande n’a pas été acceptée.' }, 400)
  const { values, errors } = validateRegistration(input.donnees)
  if (Object.keys(errors).length) return reply({ ok: false, errors, message: 'Veuillez vérifier les champs indiqués.' }, 422)
  if (!client) return reply({ ok: false, message: 'Les inscriptions en ligne ne sont pas encore activées. Contactez l’équipe catéchèse.' }, 503)
  try {
    const { data, error } = await client.rpc('submit_catechese', { p_submission_id: input.submission_id, p_donnees: values, p_ip_hash: ipHash }).abortSignal(AbortSignal.timeout(20000))
    if (error || !data?.reference || !/^KT-2627-\d+$/.test(data.reference)) {
      if (error?.message === 'RATE_LIMIT') return reply({ ok: false, message: 'Trop de demandes ont été envoyées. Veuillez réessayer plus tard ou contacter l’équipe.' }, 429)
      if (error?.message === 'SUBMISSION_CONFLICT') return reply({ ok: false, message: 'Cette demande a déjà été enregistrée avec d’autres réponses. Contactez l’équipe catéchèse.' }, 409)
      console.error('Inscription catéchèse non confirmée', { code: error?.code || 'UNCONFIRMED' })
      return reply({ ok: false, message: 'L’enregistrement n’a pas pu être confirmé. Vos réponses sont conservées ; vous pouvez réessayer avec cette même demande.' }, 503)
    }
    return reply({ ok: true, reference: data.reference }, 201)
  } catch {
    return reply({ ok: false, message: 'L’enregistrement n’a pas pu être confirmé. Veuillez réessayer avec cette même demande.' }, 503)
  }
}
