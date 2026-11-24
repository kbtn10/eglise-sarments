// Actualités écrites dans le code (avec PDF et vidéos intégrés), affichées
// avec celles du dashboard. L'id sert de slug : /vie-unite/news/<id> pointe
// vers la page statique du même nom.
export const STATIC_NEWS = [
  {
    id: "action-vivre-ensemble",
    title: "Action Vivre Ensemble — Noël sans toit",
    category: "Solidarité",
    excerpt:
      "Faire une place aux familles en errance : la collecte du 3e dimanche de l'Avent (12 et 13 décembre) est dédiée à Action Vivre Ensemble.",
    image_url: "/actualites/ave-noel-sans-toit-2026.jpg",
    created_at: "2026-11-24T12:00:00Z",
  },
]

// Fusionne avec les actualités Supabase, la plus récente en premier.
export function withStaticNews(news) {
  return [...STATIC_NEWS, ...(news || [])].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  )
}
