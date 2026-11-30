import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import Link from "next/link"
import { ChevronLeft, Tag, FileText, ExternalLink, Calendar, Clock, MapPin, Ticket, PlayCircle } from "lucide-react"

export const metadata = {
  title: "« Du bitume à la plume » — poésie de rue",
  description:
    "Spectacle de poésie de rue de Jonathan Carrier et ses amis musiciens, dimanche 20 décembre 2026 à 14h30, paroisse Saint-Curé d'Ars (Forest). Entrée libre.",
  openGraph: { images: ["/actualites/du-bitume-a-la-plume-affiche.jpg"] },
}

const AFFICHE_PDF = "/actualites/du-bitume-a-la-plume-affiche.pdf"
const PRESENTATION_PDF = "/actualites/du-bitume-a-la-plume-presentation.pdf"
const REPORTAGE_URL = "https://drive.google.com/file/d/1djU_TDYjWnOQQhJodxlSFWxqvRDtNgmo/view"

const infos = [
  { icon: Calendar, label: "Date", value: "Dimanche 20 décembre 2026" },
  { icon: Clock, label: "Horaire", value: "14h00 – 16h30 · performance à 14h30" },
  { icon: MapPin, label: "Lieu", value: "Paroisse Saint-Curé d'Ars, av. de Haveskercke 25, 1190 Forest" },
  { icon: Ticket, label: "Entrée", value: "Libre · panier de soutien au profit des artistes" },
]

export default function DuBitumeALaPlumePage() {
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
              <Tag className="h-3 w-3" /> Événement • Poésie de rue
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Du bitume à la plume</h1>
            <p className="text-church-100 text-lg md:text-xl leading-relaxed">
              Le spectacle de Jonathan Carrier, poète de rue, et de ses amis musiciens, à la paroisse Saint-Curé d'Ars.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 max-w-4xl -mt-10 space-y-10">

          {/* INFOS PRATIQUES */}
          <section className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl border border-slate-100 grid gap-4 sm:grid-cols-2">
            {infos.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4 rounded-2xl bg-church-50 border border-church-100 p-5">
                <Icon className="h-6 w-6 text-church-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-church-600 mb-1">{label}</p>
                  <p className="font-bold text-church-900">{value}</p>
                </div>
              </div>
            ))}
          </section>

          {/* TEXTE */}
          <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-5 text-lg text-slate-600 leading-relaxed">
            <p>
              L'année dernière, lors du premier week-end de l'Avent, Jonathan, poète de rue, avait présenté son spectacle
              de poésies en l'église Saint-Curé d'Ars. Celles-ci exprimaient ses 12 années de galère sur le bitume.
              Accompagné par ses amis musiciens et une danseuse, nous avions vécu un moment authentique, fort, touchant
              et même bouleversant.
            </p>
            <p>
              Ses mots écrits de sa plume clamaient, certes, la révolte et l'injustice, mais aussi son espoir, son amour
              de la justice et de la vie.
            </p>
            <p>
              Vu le beau succès rencontré, l'équipe <strong className="text-church-800">A.R.S. (Action et Réflexion Sociale)</strong> a
              souhaité qu'il revienne avec ses amis musiciens, le <strong className="text-church-800">dimanche 20 décembre 2026</strong>,
              à 5 jours de Noël.
            </p>
            <blockquote className="border-l-4 border-church-200 pl-5 italic text-church-800">
              « La dignité de toute personne humaine doit être respectée maintenant, pas demain », nous dit notre Pape.
              Peut-être l'occasion d'offrir à Jonathan un beau cadeau de Noël d'espoir en venant l'écouter, ainsi que ses amis.
            </blockquote>
            <p className="text-base text-slate-400">— Christian Boucquéau, pour l'équipe A.R.S.</p>
            <a
              href={REPORTAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl bg-church-800 text-white px-6 py-4 font-bold text-base hover:bg-church-900 transition-colors"
            >
              <PlayCircle className="h-5 w-5" /> Voir le reportage du spectacle de l'an dernier <ExternalLink className="h-4 w-4" />
            </a>
          </section>

          {/* AFFICHE */}
          <section className="bg-white p-4 md:p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 px-2">
              <h2 className="flex items-center gap-3 text-xl md:text-2xl font-serif font-bold text-church-800">
                <FileText className="h-6 w-6 text-church-600 shrink-0" /> L'affiche
              </h2>
              <a href={AFFICHE_PDF} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-church-700 hover:text-church-900">
                Ouvrir le PDF <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <a href={AFFICHE_PDF} target="_blank" rel="noopener noreferrer" className="block max-w-xl mx-auto">
              <img
                src="/actualites/du-bitume-a-la-plume-affiche.jpg"
                alt="Affiche du spectacle « Du bitume à la plume », 20 décembre 2026 à la paroisse Saint-Curé d'Ars"
                className="w-full h-auto rounded-2xl border border-slate-100 shadow-md"
              />
            </a>
          </section>

          {/* PRÉSENTATION PDF */}
          <section className="bg-white p-4 md:p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 px-2">
              <h2 className="flex items-center gap-3 text-xl md:text-2xl font-serif font-bold text-church-800">
                <FileText className="h-6 w-6 text-church-600 shrink-0" /> Texte de présentation
              </h2>
              <a href={PRESENTATION_PDF} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-church-700 hover:text-church-900">
                Ouvrir en plein écran <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <iframe
              src={`${PRESENTATION_PDF}#view=FitH`}
              title="Texte de présentation — Du bitume à la plume"
              className="w-full h-[75vh] min-h-[500px] rounded-2xl border border-slate-100 bg-slate-100"
            />
          </section>

        </div>
      </main>
      <Footer />
    </>
  )
}
