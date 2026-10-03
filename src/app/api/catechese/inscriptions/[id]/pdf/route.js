import { registrationAdmin } from '@/lib/catechese-server'
import { UUID, reply } from '@/lib/catechese-submission.mjs'
import { registrationPdf } from '@/lib/catechese-pdf.mjs'
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export async function GET(request, { params }) {
  const { client, denied } = await registrationAdmin(request)
  if (denied) return denied
  const { id } = await params
  if (!UUID.test(id)) return reply({ message: 'Dossier introuvable.' }, 404)
  try {
    const { data, error } = await client.from('inscriptions_catechese').select('*').eq('id', id).maybeSingle().abortSignal(AbortSignal.timeout(10000))
    if (error) return reply({ message: 'Le dossier ne peut pas être chargé.' }, 503)
    if (!data) return reply({ message: 'Dossier introuvable.' }, 404)
    const bytes = await registrationPdf(data)
    return new Response(new Uint8Array(bytes), { headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="inscription-${data.reference}.pdf"`,
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    } })
  } catch { return reply({ message: 'Le PDF n’a pas pu être généré. L’inscription reste enregistrée ; veuillez réessayer.' }, 503) }
}
