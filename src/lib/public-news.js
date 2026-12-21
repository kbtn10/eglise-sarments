import { cache } from "react"
import { notFound } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { STATIC_NEWS } from "@/data/static-news"
import { CHRISTMAS_SCHEDULE_ID } from "./christmas-schedule.mjs"
import { newsSections, readable } from "./publications.mjs"
import { newsCover } from "./news-cover.mjs"

// Déploiement avant migration : seule l'absence de la colonne autorise
// l'ancien catalogue. Une liste vide après migration n'est jamais un repli.
export const publicNews = cache(async () => {
  const { data, error } = await supabase.from("news")
    .select("id,title,category,excerpt,image_url,created_at,is_featured,template_slug,is_banner,is_draft,is_archived,publish_on,expires_on")
  if (!error) return newsSections(data)
  if (error.code !== "42703") throw new Error("Actualités indisponibles")
  const legacy = await supabase.from("news").select("*")
  if (legacy.error) throw new Error("Actualités indisponibles")
  return newsSections([...STATIC_NEWS.map(p => ({ ...p, template_slug: p.id })),
    ...legacy.data.map(p => p.id === CHRISTMAS_SCHEDULE_ID
      ? { ...p, is_banner: true, expires_on: "2027-01-01" } : p)])
})

export const templatePost = cache(async slug => {
  const { data, error } = await supabase.from("news").select("*").eq("template_slug", slug).maybeSingle()
  if (error?.code === "42703") return STATIC_NEWS.find(p => p.id === slug)
  if (error || !readable(data)) notFound()
  return data
})

export async function templateMetadata(slug) {
  const post = await templatePost(slug)
  return { title: post.title, description: post.excerpt, openGraph: { images: [newsCover(post.image_url)] } }
}
