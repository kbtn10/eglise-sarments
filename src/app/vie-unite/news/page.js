import SectionNav from "@/components/SectionNav"
import ArchiveNav from "@/components/ArchiveNav"
import Navbar from "@/components/Navbar";
import EditorialBanner from "@/components/EditorialBanner";

export const dynamic = 'force-dynamic';

import Footer from "@/components/Footer";
import { Newspaper, ArrowRight, Calendar, Tag } from "lucide-react";
import Link from "next/link";
import { publicNews } from "@/lib/public-news"
import { articlePath } from "@/lib/publications.mjs"
import { newsCover } from "@/lib/news-cover.mjs";

export const metadata = {
  title: "Actualités",
  description: "Les actualités de l'unité pastorale des Sarments Forestois à Forest.",
}

export default async function NewsPage({ searchParams }) {
  const archive = (await searchParams).archives === "1"
  const { current, archives, unavailable } = await publicNews().catch(() => ({ current: [], archives: [], unavailable: true }))
  const news = archive ? archives : current

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <SectionNav section="community" current="news" />
        <EditorialBanner
          image="/bannieres/actualites.webp"
          title="Actualités"
          description="Retrouvez les dernières nouvelles et messages de notre Unité Pastorale."
          icon={Newspaper}
          focus="57% 51%"
        />

        <div className="container mx-auto px-4 py-16">
          <ArchiveNav archive={archive} path="/vie-unite/news" labels={["À lire", "Archives"]} />
          {!news.length && <p className="text-center">{unavailable ? "Actualités temporairement indisponibles." : archive ? "Aucune actualité archivée." : "Aucune actualité pour le moment."}</p>}
          <div key={String(archive)} className="period-content grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((post) => (
              <Link data-news-card href={articlePath(post)} key={post.id} className="group">
                <div className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="h-64 overflow-hidden">
                    <img
                      src={newsCover(post.image_url)}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-2 text-xs font-bold text-church-600 uppercase tracking-widest mb-4">
                      <Tag className="h-3 w-3" /> {post.category}
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-church-800 mb-4 group-hover:text-church-600 transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-slate-500 line-clamp-3 mb-6">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center font-bold text-church-800 text-sm">
                      Lire l'article <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
