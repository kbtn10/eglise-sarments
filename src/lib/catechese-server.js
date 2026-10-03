import { createClient } from '@supabase/supabase-js'
import { createHmac } from 'node:crypto'
import { reply } from './catechese-submission.mjs'

const config = () => ({ url: process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL, anon: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, secret: process.env.SUPABASE_SERVICE_ROLE_KEY })
export function submissionClient() {
  const { url, secret } = config()
  return url && secret ? createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } }) : null
}
export function submissionIpHash(request) {
  const { secret } = config()
  // Vercel overwrites x-forwarded-for with the connecting client's address.
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  return createHmac('sha256', secret || 'unconfigured').update(ip).digest('hex')
}
export async function registrationAdmin(request) {
  const token = request.headers.get('authorization')?.match(/^Bearer (.+)$/)?.[1]
  if (!token) return { denied: reply({ message: 'Connexion requise.' }, 401) }
  const { url, anon } = config()
  if (!url || !anon) return { denied: reply({ message: 'Service indisponible.' }, 503) }
  const client = createClient(url, anon, { auth: { persistSession: false, autoRefreshToken: false }, global: { headers: { Authorization: `Bearer ${token}` } } })
  try {
    const { data: { user }, error } = await client.auth.getUser(token)
    if (error || !user) return { denied: reply({ message: 'Session expirée. Reconnectez-vous.' }, 401) }
    const role = await client.from('catechese_admins').select('user_id').eq('user_id', user.id).maybeSingle().abortSignal(AbortSignal.timeout(10000))
    if (role.error) return { denied: reply({ message: 'La gestion des inscriptions n’est pas encore activée.' }, 503) }
    if (!role.data) return { denied: reply({ message: 'Accès réservé à l’équipe autorisée.' }, 403) }
    return { client }
  } catch { return { denied: reply({ message: 'Service momentanément indisponible.' }, 503) } }
}
