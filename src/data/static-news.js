// Actualités écrites dans le code (avec PDF et vidéos intégrés), affichées
// avec celles du dashboard. L'id sert de slug : /vie-unite/news/<id> pointe
// vers la page statique du même nom.
export const STATIC_NEWS = [
  {
    id: "lettre-pastorale-vous-serez-mes-temoins",
    title: "Lettre pastorale de Mgr Terlinden : « Vous serez mes témoins »",
    category: "Diocèse",
    excerpt:
      "Balises pour une Église diocésaine missionnaire : la lettre pastorale de l'archevêque de Malines-Bruxelles, à lire en ligne.",
    image_url: "/actualites/lettre-pastorale-2026-vous-serez-mes-temoins.jpg",
    created_at: "2026-12-15T12:00:00Z",
  },
  {
    id: "lettre-avent-archeveque",
    title: "Lettre de l'Avent de l'archevêque : « La paix, une mission enracinée dans la grâce »",
    category: "Diocèse",
    excerpt:
      "« La paix est le premier pas vers l'hospitalité et la rencontre. Mais elle exige aussi un engagement concret. » La lettre de l'Avent de Mgr Luc Terlinden.",
    image_url: "/actualites/lettre-avent-2026-archeveque.jpg",
    created_at: "2026-12-06T12:00:00Z",
  },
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
