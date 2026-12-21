import { readable, articlePath, publicationState, linkedEvent, dateRange } from "@/lib/publications.mjs"
import { redirect } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { notFound } from "next/navigation"
import { newsCover } from "@/lib/news-cover.mjs"

export const dynamic = 'force-dynamic'

import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ChristmasSchedule from "@/components/ChristmasSchedule"
import { CHRISTMAS_SCHEDULE_ID, parseChristmasSchedule } from "@/lib/christmas-schedule.mjs"
import { Calendar, Tag, ChevronLeft } from "lucide-react"
import Link from "next/link"

const chantArticleId = "ce89b000-df52-4229-9b48-495f98a2c90a"
const chantVideoId = "oLIkK451JCk"
const chantVideoUrl = `https://youtu.be/${chantVideoId}`
const chantVideoThumbnail = `https://i.ytimg.com/vi/${chantVideoId}/hqdefault.jpg`

export async function generateMetadata({ params }) {
  const { id } = await params
  const { data: post } = await supabase
    .from('news')
    .select('*')
    .eq('id', id)
    .single()

  if (!readable(post)) return {}

  return {
    title: post.title,
    description: post.excerpt || undefined,
    openGraph: {
      title: post.title,
      description: post.excerpt || undefined,
      images: [newsCover(post.image_url)],
    },
  }
}

export default async function ArticleDetailPage({ params }) {
  const { id } = await params
  const { data: post, error } = await supabase.from('news').select('*').eq('id', id).single()

  if (error || !readable(post)) return notFound()
  if (post.template_slug) redirect(articlePath(post))
  const archived = publicationState(post) === "archived"
  const event = linkedEvent(post)

  // On sépare le texte par les doubles retours à la ligne pour créer des paragraphes
  const paragraphs = (post.content || post.excerpt || "")
    .split(/\n\s*\n/)
    .filter(p => p.trim() !== "");
  const chantVideoIndex = id === chantArticleId
    ? paragraphs.findIndex(para => para.trim() === chantVideoUrl)
    : -1;
  const showCover = chantVideoIndex === -1 || post.image_url !== chantVideoThumbnail;
  const schedule = id === CHRISTMAS_SCHEDULE_ID ? parseChristmasSchedule(paragraphs) : null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pb-24">
        <div className="container mx-auto px-4 pt-10">
          <Link href={archived ? "/vie-unite/news?archives=1" : "/vie-unite/news"} className="group flex items-center text-slate-400 hover:text-church-800 transition-colors w-fit">
            <ChevronLeft className="mr-1 h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Retour</span>
          </Link>
        </div>

        <article className="mt-12">
          <header className="container mx-auto px-4 max-w-2xl text-center mb-12">
            <span className="text-church-600 font-bold text-[10px] uppercase tracking-[0.2em] mb-4 block">{archived && "Archive · "}{post.category}</span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-church-900 leading-tight mb-6">{post.title}</h1>
            {event && <p className="mb-5 rounded-2xl bg-church-50 p-4 font-semibold text-church-800 wrap-anywhere">
              {dateRange(event)} · {event.location}
            </p>}
            <div className="flex items-center justify-center gap-2 text-slate-400 text-sm">
              <Calendar className="h-4 w-4" />
              <span>{new Date(post.publish_on || post.created_at).toLocaleDateString('fr-BE', { timeZone: 'Europe/Brussels', day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
          </header>

          {showCover && (
            <div className="container mx-auto px-4 mb-16 text-center">
              <div className="inline-block max-w-4xl w-full rounded-3xl overflow-hidden shadow-sm bg-slate-50">
                <img
                  src={newsCover(post.image_url)}
                  alt={post.title}
                  className="w-full h-auto object-cover max-h-[500px]"
                />
              </div>
            </div>
          )}

          <div className="container mx-auto px-4 max-w-2xl">
            {/* TEXTE PRINCIPAL : PROPRE ET LISIBLE */}
            {schedule ? <ChristmasSchedule schedule={schedule} /> : <div className="space-y-8">
              {paragraphs.map((para, index) => index === chantVideoIndex ? (
                <figure key={index} className="space-y-3">
                  <div className="aspect-video overflow-hidden rounded-2xl bg-slate-900">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${chantVideoId}`}
                      title="Je vous salue Marie — chant marial"
                      className="h-full w-full"
                      allow="encrypted-media; picture-in-picture"
                      referrerPolicy="strict-origin-when-cross-origin"
                      loading="lazy"
                      allowFullScreen
                    />
                  </div>
                  <figcaption className="text-right">
                    <a href={chantVideoUrl} className="text-sm font-semibold text-church-700 underline underline-offset-4">
                      Écouter sur YouTube
                    </a>
                  </figcaption>
                </figure>
              ) : (
                <p 
                  key={index} 
                  className="text-slate-700 text-lg md:text-xl leading-[1.8] font-sans text-justify"
                >
                  {para}
                </p>
              ))}
            </div>}

            <div className="mt-20 py-10 border-t border-slate-100 italic text-slate-400 text-center font-serif">
              L'équipe de l'Unité Pastorale des Sarments Forestois
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
