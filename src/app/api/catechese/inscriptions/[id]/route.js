import { registrationAdmin } from '@/lib/catechese-server'
import { readBody, reply, UUID, STATUSES } from '@/lib/catechese-submission.mjs'
export const dynamic = 'force-dynamic'
export async function PATCH(request, { params }) {
  const { client, denied } = await registrationAdmin(request)
  if (denied) return denied
  const { id } = await params
  if (!UUID.test(id)) return reply({ message: 'Dossier introuvable.' }, 404)
  let body
  try { body = await readBody(request) } catch { return reply({ message: 'Modification invalide.' }, 400) }
  if (!body || typeof body !== 'object' || Array.isArray(body) || ('statut' in body && !STATUSES.includes(body.statut)) || ('lu' in body && body.lu !== true) || Object.keys(body).some(k => !['statut', 'lu'].includes(k)) || !Object.keys(body).length) return reply({ message: 'Modification invalide.' }, 400)
  const patch = {}
  if (body.statut) patch.statut = body.statut
  if (body.lu) patch.lu_at = new Date().toISOString()
  try {
    const { data, error } = await client.from('inscriptions_catechese').update(patch).eq('id', id).select('id,statut,lu_at').maybeSingle().abortSignal(AbortSignal.timeout(10000))
    if (error) return reply({ message: 'La modification n’a pas été enregistrée.' }, 503)
    return data ? reply({ ok: true, row: data }) : reply({ message: 'Dossier introuvable.' }, 404)
  } catch { return reply({ message: 'La modification n’a pas été enregistrée.' }, 503) }
}
