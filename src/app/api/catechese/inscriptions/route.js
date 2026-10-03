import { submissionClient, submissionIpHash, registrationAdmin } from '@/lib/catechese-server'
import { handleSubmission, reply, STATUSES } from '@/lib/catechese-submission.mjs'
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request) {
  return handleSubmission(request, submissionClient(), submissionIpHash(request))
}
export async function GET(request) {
  const { client, denied } = await registrationAdmin(request)
  if (denied) return denied
  const params = new URL(request.url).searchParams
  const page = Math.max(0, Math.min(10000, Number.parseInt(params.get('page') || '0', 10) || 0))
  const query = params.get('q')?.trim().slice(0, 100)
  const status = params.get('statut')
  let rows = client.from('inscriptions_catechese').select('*', { count: 'exact' }).order('created_at', { ascending: false }).range(page * 50, page * 50 + 49)
  if (query) rows = rows.ilike('donnees->>nom_enfant', `%${query.replace(/[\\%_]/g, c => '\\' + c)}%`)
  if (STATUSES.includes(status)) rows = rows.eq('statut', status)
  try {
    const [list, count] = await Promise.all([
      rows.abortSignal(AbortSignal.timeout(10000)),
      client.from('inscriptions_catechese').select('id', { count: 'exact', head: true }).is('lu_at', null).abortSignal(AbortSignal.timeout(10000)),
    ])
    if (list.error || count.error) return reply({ message: 'Impossible de charger les inscriptions.' }, 503)
    return reply({ rows: list.data, total: list.count, unread: count.count })
  } catch { return reply({ message: 'Impossible de charger les inscriptions.' }, 503) }
}
