import SectionNav from "@/components/SectionNav"
import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { EditorialBannerBackdrop } from "@/components/EditorialBanner"
import { Button } from "@/components/ui/button"
import { ArrowRight, Church, ExternalLink, Handshake } from "lucide-react"

export const metadata = {
  title: "Équipes relais locales",
  description:
    "Découvrez les équipes relais locales de Saint-Augustin et Saint-Denis au sein de l’Unité pastorale des Sarments Forestois.",
}

const teams = [
  {
    id: "saint-augustin",
    name: "Saint-Augustin",
    image: "/equipe-relais-locale-saint-augustin.png",
    width: 1024,
    height: 1536,
    alt: "Affiche de l’équipe relais locale de Saint-Augustin présentant ses membres et ses missions",
    parishUrl: "/paroisses/saint-augustin",
    priority: true,
  },
  {
    id: "saint-denis",
    name: "Saint-Denis",
    image: "/equipe-relais-locale-saint-denis-kevin-noemie.png",
    width: 1054,
    height: 1875,
    alt: "Affiche de l’équipe relais locale de Saint-Denis présentant ses sept membres, dont Kevin et Noémie, et ses missions",
    parishUrl: "/paroisses/saint-denis",
    priority: false,
  },
]

function TeamPoster({ team }) {
  return (
    <article id={team.id} className="scroll-mt-28 rounded-[2.5rem] bg-white p-3 md:p-5 shadow-2xl shadow-purple-950/10 border border-purple-100">
      <div className="flex items-center justify-between gap-4 px-3 py-4 md:px-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#84931a]">Équipe relais locale</p>
          <h2 className="mt-1 text-2xl md:text-3xl font-serif font-bold text-[#40205f]">{team.name}</h2>
        </div>
        <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f0e5f8] text-[#67328a]">
          <Handshake className="h-6 w-6" />
        </div>
      </div>

      <div className="overflow-hidden rounded-[1.9rem] bg-[#fffdf6] border border-[#f1ecdd]">
        <Image
          src={team.image}
          width={team.width}
          height={team.height}
          priority={team.priority}
          sizes="(min-width: 1024px) 46vw, 92vw"
          alt={team.alt}
          className="w-full h-auto"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 px-2 pt-5 pb-1 md:px-3">
        <Button asChild variant="outline" className="rounded-2xl border-purple-200 text-[#67328a] hover:bg-purple-50">
          <Link href={team.parishUrl}>Voir la paroisse</Link>
        </Button>
        <a
          href={team.image}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 font-bold text-[#67328a] hover:bg-purple-50 hover:text-[#40205f]"
        >
          Ouvrir l’affiche en grand <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </article>
  )
}

export default function EquipeRelaisLocalePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fbfaf4] text-slate-900 overflow-hidden">
        <SectionNav section="teams" current="local" />
        <section className="relative isolate overflow-hidden bg-church-900 py-20 text-white md:py-28">
          <EditorialBannerBackdrop image="/bannieres/equipe-relais-locale.webp" focus="69% 50%" align="left" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-[#d9e47a] mb-7">
                <Church className="h-4 w-4" /> Saint-Augustin & Saint-Denis
              </div>
              <h1 className="text-4xl md:text-7xl font-serif font-bold leading-tight">
                Équipes relais <span className="text-[#d7df63]">locales</span>
              </h1>
              <p className="mt-6 text-xl md:text-2xl text-purple-100 max-w-3xl leading-relaxed">
                Deux équipes de proximité, à l’écoute et au service de leurs communautés, en lien avec l’Unité pastorale des Sarments Forestois.
              </p>
              <Button asChild className="mt-9 h-14 rounded-2xl bg-[#a6b62a] px-7 text-white font-bold hover:bg-[#8f9e1f]">
                <a href="#equipes">
                  Découvrir les équipes <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section id="equipes" className="container mx-auto px-4 py-14 md:py-20">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl mx-auto text-center mb-10 md:mb-14">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#84931a]">À votre écoute</p>
              <h2 className="mt-3 text-3xl md:text-5xl font-serif font-bold text-[#40205f]">Les équipes en un coup d’œil</h2>
              <p className="mt-4 text-slate-600 md:text-lg">Chaque affiche rassemble les membres, leurs rôles et les missions de l’équipe.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 xl:gap-12 items-start">
              {teams.map((team) => (
                <TeamPoster key={team.id} team={team} />
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-20 md:pb-28">
          <div className="max-w-5xl mx-auto rounded-[3rem] bg-gradient-to-br from-[#8e9e1d] to-[#67730f] text-white p-9 md:p-14 relative overflow-hidden">
            <div className="absolute -right-12 -bottom-16 h-64 w-64 rounded-full border-[35px] border-white/10" />
            <div className="relative z-10 max-w-3xl">
              <p className="font-serif italic text-2xl text-[#f6f7d8]">« Ensemble, faisons grandir la vigne du Seigneur ! »</p>
              <h2 className="mt-5 text-3xl md:text-5xl font-serif font-bold">Une présence proche et fraternelle</h2>
              <p className="mt-5 text-lg text-white/85 leading-relaxed">Pour participer à la vie de votre communauté, prenez contact avec l’Unité pastorale.</p>
              <Button asChild className="mt-8 h-14 rounded-2xl bg-white px-7 text-[#59650a] hover:bg-[#f6f7d8] font-bold">
                <Link href="/#contact">
                  Contacter l’Unité pastorale <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
