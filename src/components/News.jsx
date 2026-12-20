"use client"
import React from 'react'
import { displayDate } from "@/lib/display-date.mjs"
import { Button } from "@/components/ui/button"
import { ArrowRight, Tag } from "lucide-react"
import Link from 'next/link'

const News = ({ data }) => {
  // Si pas de données, on affiche un message d'attente au lieu de rien
  if (!data || data.length === 0) {
    return (
      <section id="news" className="py-24 bg-white text-center">
        <p className="text-slate-400 italic font-serif">Les actualités arrivent bientôt...</p>
      </section>
    )
  }

  const featuredPost = data.find(n => n.is_featured) || data[0];
  const secondaryPosts = data.filter(n => n.id !== featuredPost.id).slice(0, 2);
  const placeholder = "https://images.unsplash.com/photo-1438032005730-c779502df39b?q=80&w=800";

  return (
    <section id="news" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-4xl font-serif font-bold text-church-800">Actualités</h2>
            <div className="h-1 w-20 bg-church-600 mt-4 rounded-full"></div>
          </div>
          <Button asChild variant="outline" className="rounded-full border-church-200 text-church-800 hover:bg-church-50">
            <Link href="/vie-unite/news">Toutes les actus</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* ARTICLE À LA UNE */}
          <Link href={`/vie-unite/news/${featuredPost.id}`} className="lg:col-span-7 group">
            <div className="relative h-[450px] overflow-hidden rounded-[2.5rem] mb-6 shadow-lg bg-slate-100">
              <img 
                src={(featuredPost.image_url && featuredPost.image_url !== "") ? featuredPost.image_url : placeholder} 
                alt={featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-6 left-6">
                <span className="bg-white/90 backdrop-blur-md text-church-800 text-xs font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-lg">
                  À la une
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3 text-slate-400 text-sm font-bold mb-3 uppercase tracking-wider">
                <Tag className="h-4 w-4 text-church-600" />
                {featuredPost.category} • {displayDate(featuredPost.created_at)}
              </div>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-church-800 mb-4 group-hover:text-church-600 transition-colors">
                {featuredPost.title}
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed mb-6 line-clamp-2 italic">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center font-bold text-church-800">
                Lire la suite <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </Link>

          {/* ARTICLES SECONDAIRES */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            {secondaryPosts.map((post) => (
              <Link href={`/vie-unite/news/${post.id}`} key={post.id} className="flex gap-4 sm:gap-6 group">
                <div className="size-24 sm:size-32 md:size-40 flex-shrink-0 overflow-hidden rounded-[2rem] shadow-md bg-slate-100">
                  <img 
                    src={(post.image_url && post.image_url !== "") ? post.image_url : placeholder} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="flex min-w-0 flex-col justify-center wrap-anywhere">
                  <div className="text-xs font-black text-church-600 mb-2 uppercase tracking-widest">
                    {post.category}
                  </div>
                  <h4 className="text-xl font-serif font-bold text-church-800 mb-2 leading-tight group-hover:text-church-600 transition-colors">
                    {post.title}
                  </h4>
                  <p className="text-slate-400 text-sm line-clamp-2 font-medium">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default News
