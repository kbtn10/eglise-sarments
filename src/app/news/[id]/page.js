import { supabase } from "@/lib/supabase"
import { notFound } from "next/navigation"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Calendar, Tag, ChevronLeft, Share2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function ArticleDetailPage({ params }) {
  const { id } = await params

  // Récupération de l'article précis
  const { data: post, error } = await supabase
    .from('news')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !post) return notFound()

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pb-24">
        
        {/* BOUTON RETOUR */}
        <div className="container mx-auto px-4 pt-8">
          <Link href="/news">
            <Button variant="ghost" className="text-slate-500 hover:text-church-800 p-0 hover:bg-transparent group">
              <ChevronLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              Retour aux actualités
            </Button>
          </Link>
        </div>

        {/* EN-TÊTE DE L'ARTICLE */}
        <article className="mt-8">
          <header className="container mx-auto px-4 max-w-4xl">
            <div className="flex items-center gap-3 text-church-600 font-bold text-sm uppercase tracking-[0.2em] mb-6">
              <Tag className="h-4 w-4" />
              {post.category}
            </div>
            
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-church-800 leading-tight mb-8">
              {post.title}
            </h1>

            <div className="flex items-center justify-between border-y border-slate-100 py-6 mb-12">
              <div className="flex items-center gap-4 text-slate-500">
                <Calendar className="h-5 w-5 text-church-600" />
                <span className="font-medium">
                  Publié le {new Date(post.created_at).toLocaleDateString('fr-FR', { 
                    day: 'numeric', month: 'long', year: 'numeric' 
                  })}
                </span>
              </div>
              <Button variant="outline" className="rounded-full border-slate-200">
                <Share2 className="mr-2 h-4 w-4" /> Partager
              </Button>
            </div>
          </header>

          {/* IMAGE À LA UNE */}
          <div className="container mx-auto px-4 mb-16">
            <div className="aspect-video w-full max-w-5xl mx-auto rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src={post.image_url} 
                alt={post.title} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* CORPS DE L'ARTICLE */}
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="prose prose-slate lg:prose-xl mx-auto">
              {/* Le texte de l'article */}
              <p className="text-2xl text-church-800 font-serif italic leading-relaxed mb-8">
                {post.excerpt}
              </p>
              
              <div className="text-slate-600 leading-relaxed text-xl space-y-8 whitespace-pre-line">
                {/* 
                   Ici on affiche le contenu complet. 
                   Pour l'instant on réutilise l'excerpt si tu n'as pas de colonne 'content' 
                   mais tu devrais ajouter une colonne 'content' de type TEXT dans Supabase 
                */}
                {post.content || "Le contenu détaillé de cet article sera bientôt disponible..."}
              </div>
            </div>

            {/* SIGNATURE / FIN D'ARTICLE */}
            <div className="mt-20 pt-10 border-t border-slate-100 flex flex-col items-center text-center">
              <div className="w-16 h-1 w-1 bg-church-200 rounded-full mb-6"></div>
              <p className="text-slate-400 font-serif italic">
                L'équipe paroissiale des Sarments Forestois
              </p>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}