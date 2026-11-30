// Actualités écrites dans le code (avec PDF et vidéos intégrés), affichées
// avec celles du dashboard. L'id sert de slug : /vie-unite/news/<id> pointe
// vers la page statique du même nom.
export const STATIC_NEWS = [
  {
    id: "du-bitume-a-la-plume",
    title: "« Du bitume à la plume » — poésie de rue à Saint-Curé d'Ars",
    category: "Événement",
    excerpt:
      "Dimanche 20 décembre à 14h30 : Jonathan Carrier, poète de rue, revient à Saint-Curé d'Ars avec ses amis musiciens. Entrée libre.",
    image_url: "/actualites/du-bitume-a-la-plume-affiche.jpg",
    created_at: "2026-11-30T12:00:00Z",
  },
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
