import { supabase } from "@/lib/supabase"

// Empêche la mise en pause du projet Supabase.
//
// L'offre gratuite suspend un projet après 7 jours sans activité BASE DE DONNÉES
// (les visites du dashboard Supabase ne suffisent pas). Cette route effectue une
// vraie requête, ce qui remet le compteur à zéro. Elle est appelée une fois par
// jour par le cron Vercel déclaré dans vercel.json.
//
// Note : dès que le site a du trafic réel, la page d'accueil interroge déjà
// Supabase à chaque visite et suffit à le garder actif. Ceci est l'assurance
// pour les périodes creuses.

export const dynamic = 'force-dynamic'

export async function GET(request) {
  // Vercel envoie automatiquement ce header si la variable CRON_SECRET est
  // définie sur le projet. Sans secret configuré, on refuse plutôt que de
  // laisser l'URL ouverte à tout le monde.
  const authHeader = request.headers.get('authorization')
  const cronSecret = process.env.CRON_SECRET

  if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
    return new Response('Unauthorized', { status: 401 })
  }

  const { error } = await supabase.from('news').select('id').limit(1)

  // On renvoie une erreur pour que l'échec soit visible dans les logs du cron
  // Vercel, plutôt que de laisser croire que le ping a fonctionné.
  if (error) {
    return Response.json(
      { ok: false, error: error.message },
      { status: 500 }
    )
  }

  return Response.json({ ok: true, pingedAt: new Date().toISOString() })
}
