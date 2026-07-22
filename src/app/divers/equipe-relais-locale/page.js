import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Church,
  Ear,
  ExternalLink,
  HandHelping,
  Handshake,
  HeartHandshake,
  Lightbulb,
  MapPin,
  Network,
  Users,
} from "lucide-react"

export const metadata = {
  title: "Équipe relais locale de Saint-Augustin",
  description:
    "Découvrez l’équipe relais locale de Saint-Augustin, ses membres, ses missions et son lien avec l’Unité pastorale des Sarments Forestois.",
}

const members = [
  {
    name: "Daniel",
    roles: ["Équipe relais locale", "Équipe pastorale d’Unité (EPU)", "Œcuménisme et dialogue interreligieux"],
  },
  {
    name: "Dominique",
    roles: ["Équipe relais locale", "Équipe solidarité"],
  },
  {
    name: "Nell",
    roles: ["Équipe relais locale"],
  },
  {
    name: "Mireille",
    roles: ["Équipe relais locale", "Équipe pastorale d’Unité (EPU)", "Pastorale de la santé"],
  },
  {
    name: "Marie-Claire",
    roles: ["Équipe relais locale", "Équipe pastorale d’Unité (EPU)", "Sacristine de l’église Saint-Augustin", "Équipe solidarité"],
  },
]

const missions = [
  {
    title: "Accueillir",
    text: "Organiser la communauté pour qu’elle soit participative et rayonnante.",
    icon: Users,
  },
  {
    title: "Être à l’écoute",
    text: "Veiller aux nouveaux venus, aux absents et aux personnes les plus fragiles.",
    icon: Ear,
  },
  {
    title: "Être un relais",
    text: "Créer une passerelle entre la communauté locale et l’Unité pastorale, pour relier et faire vivre la communion.",
    icon: Network,
  },
  {
    title: "Imaginer et soutenir",
    text: "Faire grandir des initiatives locales spécifiques ou qui consolident l’Unité pastorale.",
    icon: Lightbulb,
  },
  {
    title: "Servir et accompagner",
    text: "Soutenir les temps forts de l’année liturgique et les grands événements de la communauté.",
    icon: HandHelping,
  },
  {
    title: "Mettre en synergie",
    text: "Rassembler les ressources locales pour bâtir une Église solidaire et fraternelle.",
    icon: Handshake,
  },
]

export default function EquipeRelaisLocalePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fbfaf4] text-slate-900 overflow-hidden">
        <section className="relative bg-[#40205f] text-white py-20 md:py-28">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,#b5c73a_0,transparent_34%),radial-gradient(circle_at_80%_70%,#8f5db7_0,transparent_32%)]" />
          <div className="absolute -top-28 -right-20 h-72 w-72 rounded-full border-[45px] border-white/5" />
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-[#d9e47a] mb-7">
                <Church className="h-4 w-4" /> Saint-Augustin
              </div>
              <h1 className="text-4xl md:text-7xl font-serif font-bold leading-tight">
                Équipe relais <span className="text-[#d7df63]">locale</span>
              </h1>
              <p className="mt-6 text-xl md:text-2xl text-purple-100 max-w-3xl leading-relaxed">
                À votre écoute, au service de notre communauté et en lien avec l’Unité pastorale des Sarments Forestois.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row gap-4">
                <Button asChild className="h-14 rounded-2xl bg-[#a6b62a] px-7 text-white font-bold hover:bg-[#8f9e1f]">
                  <a href="#equipe">
                    Découvrir l’équipe <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline" className="h-14 rounded-2xl border-white/30 bg-white/10 px-7 text-white hover:bg-white hover:text-[#40205f] font-bold">
                  <Link href="/paroisses/saint-augustin">
                    Voir la paroisse Saint-Augustin
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="equipe" className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid lg:grid-cols-12 gap-10 xl:gap-14 items-start max-w-7xl mx-auto">
            <div className="lg:col-span-7">
              <div className="rounded-[2.5rem] bg-white p-3 md:p-6 shadow-2xl shadow-purple-950/10 border border-purple-100">
                <div className="overflow-hidden rounded-[1.9rem] bg-[#fffdf6]">
                  <Image
                    src="/equipe-relais-locale-saint-augustin.png"
                    width={1024}
                    height={1536}
                    priority
                    alt="Affiche de l’équipe relais locale de Saint-Augustin présentant Daniel, Dominique, Nell, Mireille, Marie-Claire et leurs missions"
                    className="w-full h-auto"
                  />
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-3 pt-6 pb-2">
                  <p className="text-sm text-slate-500 text-center sm:text-left">Affiche officielle de l’équipe relais locale</p>
                  <a
                    href="/equipe-relais-locale-saint-augustin.png"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-bold text-[#67328a] hover:text-[#40205f]"
                  >
                    Ouvrir en grand <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
              <div className="rounded-[2.5rem] bg-white p-8 md:p-10 border border-slate-100 shadow-xl shadow-slate-900/5">
                <div className="h-14 w-14 rounded-2xl bg-[#eff2c9] text-[#76820f] flex items-center justify-center mb-6">
                  <HeartHandshake className="h-7 w-7" />
                </div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-[#84931a] mb-3">Une présence de proximité</p>
                <h2 className="text-3xl font-serif font-bold text-[#40205f]">Au service de la communauté</h2>
                <p className="mt-5 text-slate-600 leading-relaxed">
                  L’équipe relais locale soutient la vie de Saint-Augustin au quotidien. Elle accueille, écoute, accompagne les initiatives et veille au lien vivant entre la paroisse et l’Unité pastorale.
                </p>
              </div>

              <div className="rounded-[2.5rem] bg-[#f2eafa] p-8 md:p-10 border border-purple-100">
                <h2 className="text-2xl font-serif font-bold text-[#40205f] mb-6">Les membres de l’équipe</h2>
                <div className="space-y-5">
                  {members.map((member, index) => (
                    <div key={member.name} className="flex gap-4 items-start">
                      <div className={`h-11 w-11 shrink-0 rounded-full flex items-center justify-center font-serif font-bold ${index % 2 === 0 ? "bg-[#9cad25] text-white" : "bg-[#67328a] text-white"}`}>
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-[#40205f] text-lg">{member.name}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{member.roles.join(" · ")}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] bg-[#40205f] text-white p-7 flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="h-6 w-6 text-[#d7df63]" />
                </div>
                <div>
                  <p className="font-bold">Église Saint-Augustin</p>
                  <p className="text-sm text-purple-100">Place de l’Altitude Cent, 1190 Forest</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 md:py-28 border-y border-slate-100">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#84931a] mb-3">Nos missions</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#40205f]">Faire grandir la vigne, ensemble</h2>
              <p className="mt-5 text-lg text-slate-600">Six engagements concrets guident l’action de l’équipe dans la paroisse.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {missions.map((mission, index) => {
                const Icon = mission.icon
                return (
                  <article key={mission.title} className="group rounded-[2rem] bg-[#fbfaf4] p-7 border border-[#ece8d7] hover:-translate-y-1 hover:shadow-xl transition-all">
                    <div className={`h-14 w-14 rounded-2xl flex items-center justify-center mb-6 ${index % 2 === 0 ? "bg-[#eff2c9] text-[#76820f]" : "bg-[#f0e5f8] text-[#67328a]"}`}>
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-bold text-[#40205f]">{mission.title}</h3>
                    <p className="mt-3 text-slate-600 leading-relaxed">{mission.text}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-20 md:py-28">
          <div className="max-w-5xl mx-auto rounded-[3rem] bg-gradient-to-br from-[#8e9e1d] to-[#67730f] text-white p-9 md:p-14 relative overflow-hidden">
            <div className="absolute -right-12 -bottom-16 h-64 w-64 rounded-full border-[35px] border-white/10" />
            <div className="relative z-10 max-w-3xl">
              <p className="font-serif italic text-2xl text-[#f6f7d8]">« Ensemble, faisons grandir la vigne du Seigneur ! »</p>
              <h2 className="mt-5 text-3xl md:text-5xl font-serif font-bold">Une équipe proche, disponible et fraternelle</h2>
              <p className="mt-5 text-lg text-white/85 leading-relaxed">Retrouvez-nous à Saint-Augustin et participez à la vie de la communauté.</p>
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
