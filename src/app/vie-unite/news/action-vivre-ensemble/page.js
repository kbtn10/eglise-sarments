import { templateMetadata, templatePost } from "@/lib/public-news"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import Link from "next/link"
import { ChevronLeft, Tag, FileText, PlayCircle, ExternalLink, HandHeart } from "lucide-react"

export const dynamic = "force-dynamic"
const slug = "action-vivre-ensemble"
export const generateMetadata = () => templateMetadata(slug)

const documents = [
  {
    title: "Noël sans toit : faire une place aux familles en errance",
    file: "/actualites/ave-noel-sans-toit-2026.pdf",
  },
  {
    title: "Action Vivre Ensemble — « Contre la pauvreté, je choisis la solidarité »",
    file: "/actualites/ave-presentation-2026.pdf",
  },
]

const videos = [
  { title: "Qu'est-ce que le sans-abrisme ?", id: "m_WAKfuAec0" },
  { title: "Quel est le rôle des associations de terrain ?", id: "JrYgEYSnmCM" },
  { title: "Des politiques qui manquent d'ambition", id: "WcSlmo5DVdU" },
]

export default async function ActionVivreEnsemblePage() {
  const post = await templatePost(slug)
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pb-24">

        <section className="bg-church-900 py-20 text-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <Link href="/vie-unite/news" className="inline-flex items-center text-church-100 hover:text-white text-sm font-bold mb-8">
              <ChevronLeft className="h-4 w-4 mr-1" /> Toutes les actualités
            </Link>
            <div className="flex items-center gap-2 text-xs font-bold text-church-100 uppercase tracking-widest mb-4">
              <Tag className="h-3 w-3" /> Solidarité • Avent 2026
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">{post.title}</h1>
            {post.content && <p className="mb-4 whitespace-pre-line">{post.content}</p>}
            <p className="text-church-100 text-lg md:text-xl leading-relaxed">
              Noël sans toit : faire une place aux familles en errance. Près de 29 000 personnes
              sont recensées sans abri en Wallonie et à Bruxelles, dont 6 709 enfants.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 max-w-4xl -mt-10 space-y-10">

          {/* COLLECTE */}
          <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <HandHeart className="h-7 w-7 text-church-600" />
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-church-800">Collecte du 3e dimanche de l'Avent</h2>
            </div>
            <p className="text-lg text-slate-600 leading-relaxed">
              La collecte des <strong className="text-church-800">12 et 13 décembre</strong> est dédiée à Action Vivre Ensemble,
              qui soutient 83 associations de terrain pour que les familles en errance puissent retrouver
              un toit et des conditions de vie dignes.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-church-50 border border-church-100 p-6">
                <p className="text-xs font-black uppercase tracking-widest text-church-600 mb-2">Par virement</p>
                <p className="font-bold text-church-900 text-lg">BE91 7327 7777 7676</p>
                <p className="text-slate-500 text-sm mt-1">Communication : 7429</p>
              </div>
              <a
                href="https://avent.vivre-ensemble.be"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-church-50 border border-church-100 p-6 hover:bg-church-100 transition-colors"
              >
                <p className="text-xs font-black uppercase tracking-widest text-church-600 mb-2">En ligne</p>
                <p className="font-bold text-church-900 text-lg inline-flex items-center gap-2">
                  avent.vivre-ensemble.be <ExternalLink className="h-4 w-4" />
                </p>
                <p className="text-slate-500 text-sm mt-1">Attestation fiscale dès 40 € par année civile</p>
              </a>
            </div>
          </section>

          {/* DOCUMENTS PDF */}
          {documents.map((doc) => (
            <section key={doc.file} className="bg-white p-4 md:p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 px-2">
                <h2 className="flex items-center gap-3 text-xl md:text-2xl font-serif font-bold text-church-800">
                  <FileText className="h-6 w-6 text-church-600 shrink-0" /> {doc.title}
                </h2>
                <a
                  href={doc.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-church-700 hover:text-church-900"
                >
                  Ouvrir en plein écran <ExternalLink className="h-4 w-4" />
                </a>
              </div>
              <iframe
                src={`${doc.file}#view=FitH`}
                title={doc.title}
                className="w-full h-[75vh] min-h-[500px] rounded-2xl border border-slate-100 bg-slate-100"
              />
            </section>
          ))}

          {/* VIDÉOS */}
          <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-2">
              <PlayCircle className="h-7 w-7 text-church-600" />
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-church-800">Les capsules vidéo de la campagne</h2>
            </div>
            <p className="text-slate-500 mb-8">3 vidéos de 3 à 4 minutes chacune.</p>
            <div className="space-y-10">
              {videos.map((video, i) => (
                <div key={i}>
                  <h3 className="font-bold text-church-900 text-lg mb-3">{i + 1}. {video.title}</h3>
                  <div className="aspect-video rounded-2xl overflow-hidden bg-slate-900">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                      title={video.title}
                      className="w-full h-full"
                      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <p className="text-center text-sm text-slate-400">
            Action Vivre Ensemble – rue du Gouvernement Provisoire, 32 – 1000 Bruxelles – 02 227 66 80 –{" "}
            <a href="mailto:info@vivre-ensemble.be" className="underline hover:text-church-700">info@vivre-ensemble.be</a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
