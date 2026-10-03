import Link from "next/link"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Coffee,
  Gift,
  Globe2,
  HandHeart,
  Handshake,
  HeartHandshake,
  ShieldCheck,
  Shirt,
  Sparkles,
  Users,
} from "lucide-react"

export const metadata = {
  title: "Pôle Solidarité",
  description:
    "Découvrez le Pôle Solidarité des Sarments Forestois : une présence fraternelle qui prend soin, accompagne et répond aux besoins avec discrétion.",
}

const commitments = [
  {
    title: "Prendre soin",
    text: "Être attentif aux personnes fragilisées par la solitude, l’isolement ou une période difficile.",
    icon: HandHeart,
  },
  {
    title: "Accompagner",
    text: "Offrir une présence fraternelle, une écoute et du réconfort, dans le respect du chemin de chacun.",
    icon: HeartHandshake,
  },
  {
    title: "Donner et partager",
    text: "Mettre en commun du temps, des talents et des biens utiles pour répondre à des besoins concrets.",
    icon: Gift,
  },
  {
    title: "Agir avec discrétion",
    text: "Protéger la dignité et la vie privée des personnes accompagnées, sans exposer les situations individuelles.",
    icon: ShieldCheck,
  },
]

const actions = [
  {
    title: "Créer du lien",
    text: "Café du Cœur, Noël sur le parvis, apéros festifs et autres moments conviviaux pour rompre l’isolement et faire communauté.",
    icon: Coffee,
  },
  {
    title: "Mobiliser la communauté",
    text: "Brocantes, confitures, tricots, ventes solidaires et collectes de l’Avent : des initiatives simples qui permettent à chacun de contribuer.",
    icon: Sparkles,
  },
  {
    title: "Répondre aux besoins",
    text: "Aides alimentaires et vêtements, selon les demandes et les possibilités de l’équipe, ainsi que des réponses ponctuelles aux urgences imprévues.",
    icon: Shirt,
  },
  {
    title: "S’ouvrir au-delà de Forest",
    text: "Soutien à des actions pour l’Ukraine, les inondations en Belgique et le séisme en Turquie, notamment par des collectes de matériel, de vêtements et de nourriture.",
    icon: Globe2,
  },
]

const team = [
  "Père Anicet Placide",
  "Nathalie Le Grelle",
  "Flora Zoda",
  "William Mulhern",
  "Marie-Claire Michaux",
  "Noémie Ferreira",
]

export default function PoleSolidaritePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen overflow-hidden bg-[#fbfaf4] text-slate-900">
        <section className="relative bg-[#40205f] py-20 text-white md:py-28">
          <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_15%_25%,#b5c73a_0,transparent_30%),radial-gradient(circle_at_85%_75%,#8f5db7_0,transparent_34%)]" />
          <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border-[45px] border-white/5" />
          <div className="container relative z-10 mx-auto px-4">
            <div className="max-w-4xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-[#d9e47a]">
                <HeartHandshake className="h-4 w-4" /> Sarments Forestois
              </div>
              <h1 className="text-4xl font-serif font-bold leading-tight md:text-7xl">
                Pôle <span className="text-[#d7df63]">Solidarité</span>
              </h1>
              <p className="mt-6 max-w-3xl text-xl leading-relaxed text-purple-100 md:text-2xl">
                Prendre soin, donner, partager et aider : une présence fraternelle
                auprès de celles et ceux qui traversent une période difficile.
              </p>
              <Button
                asChild
                className="mt-9 h-14 rounded-2xl bg-[#a6b62a] px-7 font-bold text-white hover:bg-[#8f9e1f]"
              >
                <a href="#mission">
                  Découvrir notre mission <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section id="mission" className="container mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#84931a]">
                Notre engagement
              </p>
              <h2 className="mt-3 text-3xl font-serif font-bold text-[#40205f] md:text-5xl">
                Une solidarité proche et respectueuse
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                Le Pôle Solidarité agit avec sollicitude et compassion. Il cherche à
                accompagner, réconforter et répondre concrètement, tout en préservant
                la dignité et la vie privée de chaque personne.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {commitments.map((commitment, index) => {
                const Icon = commitment.icon
                return (
                  <article
                    key={commitment.title}
                    className="rounded-[2rem] border border-[#ece8d7] bg-white p-7 shadow-lg shadow-slate-900/5"
                  >
                    <div
                      className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${
                        index % 2 === 0
                          ? "bg-[#eff2c9] text-[#76820f]"
                          : "bg-[#f0e5f8] text-[#67328a]"
                      }`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-bold text-[#40205f]">
                      {commitment.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-slate-600">
                      {commitment.text}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="border-y border-purple-100 bg-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-[#84931a]">
                  Sur le terrain
                </p>
                <h2 className="mt-3 text-3xl font-serif font-bold text-[#40205f] md:text-5xl">
                  Des gestes qui rapprochent
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-slate-600">
                  Les actions évoluent selon les besoins, les urgences et les forces
                  disponibles. Elles sont menées avec les autres équipes de l’Unité
                  pastorale et des partenaires locaux.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:col-span-8">
                {actions.map((action) => {
                  const Icon = action.icon
                  return (
                    <article
                      key={action.title}
                      className="rounded-[2rem] border border-purple-100 bg-[#fbfaf4] p-7 transition-transform hover:-translate-y-1"
                    >
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#40205f] text-[#d7df63]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-bold text-[#40205f]">
                        {action.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-slate-600">
                        {action.text}
                      </p>
                    </article>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
            <div className="rounded-[2.5rem] bg-[#40205f] p-8 text-white md:p-12">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#d7df63]">
                <Handshake className="h-7 w-7" />
              </div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#d7df63]">
                Travailler ensemble
              </p>
              <h2 className="mt-3 text-3xl font-serif font-bold">
                Une mission partagée
              </h2>
              <p className="mt-5 leading-relaxed text-purple-100">
                Le Pôle Solidarité collabore notamment avec les équipes relais
                locales, la Pastorale de la santé, l’Entraide de Saint-Gilles et
                Auderghem en Couleurs. Ces liens permettent de mieux repérer les
                besoins et d’organiser des actions adaptées.
              </p>
              <Button
                asChild
                variant="outline"
                className="mt-7 h-12 rounded-2xl border-white/25 bg-white/10 px-6 font-bold text-white hover:bg-white hover:text-[#40205f]"
              >
                <Link href="/divers/equipe-relais-locale">
                  Voir les équipes relais
                </Link>
              </Button>
            </div>

            <div className="rounded-[2.5rem] border border-[#e7e1cc] bg-[#f4f1e6] p-8 md:p-12">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#84931a]">
                <Users className="h-7 w-7" />
              </div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#84931a]">
                L’équipe
              </p>
              <h2 className="mt-3 text-3xl font-serif font-bold text-[#40205f]">
                Des personnes engagées
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {team.map((member) => (
                  <li
                    key={member}
                    className="rounded-2xl border border-[#e7e1cc] bg-white px-5 py-4 font-bold text-[#40205f]"
                  >
                    {member}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-20 md:pb-28">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#8e9e1d] to-[#67730f] p-9 text-white md:p-14">
            <div className="max-w-3xl">
              <ShieldCheck className="h-10 w-10 text-[#f6f7d8]" />
              <h2 className="mt-5 text-3xl font-serif font-bold md:text-5xl">
                Besoin d’écoute ou envie d’aider ?
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-white/90">
                Toute demande est accueillie avec respect et discrétion. Vous pouvez
                également proposer un peu de temps, un savoir-faire ou participer à
                une prochaine action.
              </p>
              <Button
                asChild
                className="mt-8 h-14 rounded-2xl bg-white px-7 font-bold text-[#59650a] hover:bg-[#f6f7d8]"
              >
                <Link href="/#contact">
                  Contacter l’Unité pastorale
                  <ArrowRight className="ml-2 h-4 w-4" />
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
