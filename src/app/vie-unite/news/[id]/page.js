import { supabase } from "@/lib/supabase"
import { notFound } from "next/navigation"

export const dynamic = 'force-dynamic'

import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Calendar, Tag, ChevronLeft } from "lucide-react"
import Link from "next/link"

export async function generateMetadata({ params }) {
  const { id } = await params
  const { data: post } = await supabase
    .from('news')
    .select('title, excerpt, image_url')
    .eq('id', id)
    .single()

  if (!post) return {}

  return {
    title: post.title,
    description: post.excerpt || undefined,
    openGraph: {
      title: post.title,
      description: post.excerpt || undefined,
      images: post.image_url ? [post.image_url] : undefined,
    },
  }
}

export default async function ArticleDetailPage({ params }) {
  const { id } = await params
  const { data: post, error } = await supabase.from('news').select('*').eq('id', id).single()

  if (error || !post) return notFound()

  // On sépare le texte par les doubles retours à la ligne pour créer des paragraphes
  const paragraphs = (post.content || post.excerpt || "")
    .split(/\n\s*\n/)
    .filter(p => p.trim() !== "");

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pb-24">
        <div className="container mx-auto px-4 pt-10">
          <Link href="/vie-unite/news" className="group flex items-center text-slate-400 hover:text-church-800 transition-colors w-fit">
            <ChevronLeft className="mr-1 h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Retour</span>
          </Link>
        </div>

        <article className="mt-12">
          <header className="container mx-auto px-4 max-w-2xl text-center mb-12">
            <span className="text-church-600 font-bold text-[10px] uppercase tracking-[0.2em] mb-4 block">{post.category}</span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-church-900 leading-tight mb-6">{post.title}</h1>
            <div className="flex items-center justify-center gap-2 text-slate-400 text-sm">
              <Calendar className="h-4 w-4" />
              <span>{new Date(post.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
          </header>

<div className="container mx-auto px-4 mb-16 text-center">
  <div className="inline-block max-w-4xl w-full rounded-3xl overflow-hidden shadow-sm bg-slate-50">
    <img 
      src={(post.image_url && post.image_url !== "") 
        ? post.image_url 
        : "https://images.unsplash.com/photo-1544591918-af9c1e4c752c?q=80&w=1200"
      } 
      alt={post.title} 
      className="w-full h-auto object-cover max-h-[500px]" 
    />
  </div>
</div>

          <div className="container mx-auto px-4 max-w-2xl">
            {/* TEXTE PRINCIPAL : PROPRE ET LISIBLE */}
            <div className="space-y-8">
              {paragraphs.map((para, index) => (
                <p 
                  key={index} 
                  className="text-slate-700 text-lg md:text-xl leading-[1.8] font-sans text-justify"
                >
                  {para}
                </p>
              ))}
            </div>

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