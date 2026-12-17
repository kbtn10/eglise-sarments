import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import Link from "next/link"
import { ChevronLeft, Tag, FileText, ExternalLink } from "lucide-react"

export const metadata = {
  title: "Lettre pastorale de Mgr Terlinden : « Vous serez mes témoins »",
  description:
    "« Vous serez mes témoins. Balises pour une Église diocésaine missionnaire » : la lettre pastorale de Mgr Luc Terlinden, archevêque de Malines-Bruxelles (décembre 2026).",
  openGraph: { images: ["/actualites/lettre-pastorale-2026-vous-serez-mes-temoins.jpg"] },
}

const PDF = "/actualites/lettre-pastorale-2026-vous-serez-mes-temoins.pdf"

const AXES = [
  "La fraternité avec le Christ",
  "La fraternité universelle : solidarité et partage",
  "La fraternité accueillante : accueil, accompagnement et catéchuménat",
  "La fraternité en marche : synodalité et reconnaissance des charismes",
  "La fraternité nourrie : la formation et le soutien des acteurs de l'évangélisation",
]

export default function LettrePastoraleTemoinsPage() {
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
              <Tag className="h-3 w-3" /> Diocèse • Lettre pastorale
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold mb-6 leading-tight">
              « Vous serez mes témoins » : la lettre pastorale de Mgr Luc Terlinden
            </h1>
            <p className="text-church-100 text-lg">Balises pour une Église diocésaine missionnaire</p>
          </div>
        </section>

        <div className="container mx-auto px-4 max-w-4xl -mt-10 space-y-10">

          <article className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
            <div className="grid md:grid-cols-[minmax(0,260px)_1fr] gap-8 p-8 md:p-14">
              <a href={PDF} target="_blank" rel="noopener noreferrer" className="block mx-auto md:mx-0 max-w-[260px]">
                <img
                  src="/actualites/lettre-pastorale-2026-vous-serez-mes-temoins.jpg"
                  alt="Couverture de la lettre pastorale « Vous serez mes témoins »"
                  className="w-full h-auto rounded-xl shadow-md border border-slate-100"
                />
              </a>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p className="font-semibold text-church-800 text-xl">
                  À la demande du Père Charles, nous partageons avec vous la lettre pastorale de Mgr Luc Terlinden,
                  archevêque de Malines-Bruxelles.
                </p>
                <p>
                  Adressée aux fidèles du diocèse à l'approche de Noël, cette lettre fait suite au document de travail
                  publié le Jeudi saint et aux nombreuses réactions reçues de toutes les communautés. Elle trace des
                  balises pour une Église diocésaine plus missionnaire, notamment à travers la mise en place de
                  « pôles missionnaires ».
                </p>
                <p>
                  Le document complet reprend la lettre pastorale ainsi que le document de travail qui l'a préparée.
                </p>
              </div>
            </div>

            <div className="px-8 md:px-14 pb-8 md:pb-14 space-y-6 text-lg text-slate-600 leading-relaxed">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-church-800">Cinq axes de fraternité</h2>
              <ol className="space-y-3">
                {AXES.map((axe, i) => (
                  <li key={axe} className="flex gap-4">
                    <span className="shrink-0 h-8 w-8 rounded-full bg-church-100 text-church-800 font-bold flex items-center justify-center text-base">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{axe}</span>
                  </li>
                ))}
              </ol>
              <p>
                En conclusion, l'archevêque rappelle le témoignage irremplaçable de l'amour fraternel :
                « <em>À ceci, tous reconnaîtront que vous êtes mes disciples : si vous avez de l'amour les uns pour les autres</em> »
                (Jn 13, 35).
              </p>
              <p className="pt-4 font-serif font-bold text-church-900 text-xl">
                + Luc Terlinden
                <span className="block text-base font-sans font-medium text-slate-500">Archevêque de Malines-Bruxelles</span>
              </p>
            </div>
          </article>

          {/* PDF ORIGINAL */}
          <section className="bg-white p-4 md:p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 px-2">
              <h2 className="flex items-center gap-3 text-xl md:text-2xl font-serif font-bold text-church-800">
                <FileText className="h-6 w-6 text-church-600 shrink-0" /> La lettre pastorale complète (PDF)
              </h2>
              <a href={PDF} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-church-700 hover:text-church-900">
                Ouvrir en plein écran <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <iframe
              src={`${PDF}#view=FitH`}
              title="Lettre pastorale « Vous serez mes témoins » de Mgr Luc Terlinden (PDF)"
              className="w-full h-[80vh] min-h-[500px] rounded-2xl border border-slate-100 bg-slate-100"
            />
          </section>

        </div>
      </main>
      <Footer />
    </>
  )
}
