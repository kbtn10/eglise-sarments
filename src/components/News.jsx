"use client" // <--- CETTE LIGNE EST INDISPENSABLE ICI

import React from 'react'
import { Button } from "@/components/ui/button"
import { ArrowRight, Tag } from "lucide-react"
import Link from 'next/link'

const News = ({ data }) => {
  if (!data || data.length === 0) return null;

  const featuredPost = data.find(n => n.is_featured) || data[0];
  const secondaryPosts = data.filter(n => n.id !== featuredPost.id).slice(0, 2);

  const placeholder = "https://images.unsplash.com/photo-1438032005730-c779502df39b?q=80&w=800";

  return (
    <section id="news" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-serif font-bold text-church-800">Actualités</h2>
            <div className="h-1 w-20 bg-church-600 mt-4 rounded-full"></div>
          </div>
          <Link href="/news">
            <Button variant="outline" className="rounded-full border-church-200 text-church-800 hover:bg-church-50">
              Toutes les actus
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* ARTICLE À LA UNE */}
          <Link href={`/news/${featuredPost.id}`} className="lg:col-span-7 group cursor-pointer">
            <div className="relative h-[450px] overflow-hidden rounded-[2.5rem] mb-6 shadow-lg bg-slate-100">
              <img 
                src={featuredPost.image_url || placeholder} 
                alt={featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => { e.target.src = placeholder }}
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
                {featuredPost.category} • {new Date(featuredPost.created_at).toLocaleDateString()}
              </div>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-church-800 mb-4 group-hover:text-church-600 transition-colors">
                {featuredPost.title}
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed mb-6 line-clamp-2">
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
              <Link href={`/news/${post.id}`} key={post.id} className="flex gap-6 group cursor-pointer">
                <div className="w-32 h-32 md:w-40 md:h-40 flex-shrink-0 overflow-hidden rounded-[2rem] shadow-md bg-slate-100">
                  <img 
                    src={post.image_url || placeholder} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => { e.target.src = placeholder }}
                  />
                </div>
                <div className="flex flex-col justify-center">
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

            {secondaryPosts.length === 0 && (
                <div className="bg-slate-50 p-8 rounded-[2rem] border border-dashed border-slate-200 text-center">
                    <p className="text-slate-400 italic">D'autres actualités arrivent bientôt...</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default News