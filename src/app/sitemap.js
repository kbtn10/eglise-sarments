import { PAROISSES_DATA } from "@/data/paroisses-data"
import { supabase } from "@/lib/supabase"

export const baseUrl = "https://www.sarmentsforestois.be"

// Pages éditoriales : leur contenu ne bouge qu'à la main.
const STATIC_ROUTES = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/vie-unite/messes", priority: 0.9, changeFrequency: "monthly" },
  { path: "/vie-unite/news", priority: 0.8, changeFrequency: "weekly" },
  { path: "/vie-unite/news/action-vivre-ensemble", priority: 0.6, changeFrequency: "monthly" },
  { path: "/vie-unite/news/du-bitume-a-la-plume", priority: 0.6, changeFrequency: "monthly" },
  { path: "/vie-unite/news/lettre-avent-archeveque", priority: 0.6, changeFrequency: "monthly" },
  { path: "/vie-unite/news/lettre-pastorale-vous-serez-mes-temoins", priority: 0.6, changeFrequency: "monthly" },
  { path: "/vie-unite/feuilles", priority: 0.8, changeFrequency: "weekly" },
  { path: "/vie-unite/events", priority: 0.8, changeFrequency: "weekly" },
  { path: "/vie-unite/funerailles", priority: 0.6, changeFrequency: "weekly" },
  { path: "/vie-unite/adoration", priority: 0.6, changeFrequency: "monthly" },
  { path: "/vie-unite/chorales", priority: 0.6, changeFrequency: "monthly" },
  { path: "/vie-unite/intentions", priority: 0.6, changeFrequency: "monthly" },
  { path: "/sacrements/bapteme", priority: 0.8, changeFrequency: "monthly" },
  { path: "/sacrements/mariage", priority: 0.8, changeFrequency: "monthly" },
  { path: "/sacrements/funerailles", priority: 0.8, changeFrequency: "monthly" },
  { path: "/sacrements/confirmation-communion", priority: 0.8, changeFrequency: "monthly" },
  { path: "/sacrements/reconciliation", priority: 0.7, changeFrequency: "monthly" },
  { path: "/catechese/catechese-enfants", priority: 0.7, changeFrequency: "monthly" },
  { path: "/catechese/catechumenat-adultes", priority: 0.7, changeFrequency: "monthly" },
  { path: "/catechese/approfondir-la-foi", priority: 0.6, changeFrequency: "monthly" },
  { path: "/vie-unite/equipe-pastorale", priority: 0.7, changeFrequency: "monthly" },
  { path: "/divers/equipe-relais-locale", priority: 0.7, changeFrequency: "monthly" },
  { path: "/divers/pole-solidarite", priority: 0.7, changeFrequency: "monthly" },
  { path: "/divers/legion-de-marie", priority: 0.6, changeFrequency: "monthly" },
  { path: "/divers/demande-certificat", priority: 0.6, changeFrequency: "yearly" },
  { path: "/divers/location-salle", priority: 0.6, changeFrequency: "yearly" },
  { path: "/divers/combien-ca-coute", priority: 0.5, changeFrequency: "yearly" },
  { path: "/vivre-la-maladie", priority: 0.6, changeFrequency: "monthly" },
  { path: "/don", priority: 0.6, changeFrequency: "yearly" },
]

export default async function sitemap() {
  const now = new Date()

  const staticEntries = STATIC_ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }))

  const paroisseEntries = Object.keys(PAROISSES_DATA).map((slug) => ({
    url: `${baseUrl}/paroisses/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }))

  // Les articles viennent de Supabase : si la requête échoue, on préfère un
  // sitemap incomplet à un build cassé.
  let newsEntries = []
  try {
    const { data } = await supabase
      .from("news")
      .select("id, created_at")
      .order("created_at", { ascending: false })
      .limit(500)

    newsEntries = (data || []).map((post) => ({
      url: `${baseUrl}/vie-unite/news/${post.id}`,
      lastModified: post.created_at ? new Date(post.created_at) : now,
      changeFrequency: "yearly",
      priority: 0.5,
    }))
  } catch {
    newsEntries = []
  }

  return [...staticEntries, ...paroisseEntries, ...newsEntries]
}
