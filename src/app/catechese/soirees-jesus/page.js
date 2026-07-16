import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { MessageSquare, Calendar, MapPin, Users, Sparkles, Info, Quote, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Soirées Jésus",
  description: "Les Soirées Jésus de l'unité pastorale des Sarments Forestois : rencontres, louange et partage.",
}

export default function SoireesJesusPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pb-24">
        
        {/* HERO SECTION */}
        <section className="relative h-[50vh] bg-church-900 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1543191878-f6a362626487?q=80&w=2000')] bg-cover bg-center"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-church-900 via-transparent to-transparent"></div>
          <div className="container relative z-10 px-4 text-center text-white">
            <Sparkles className="h-12 w-12 text-amber-300 mx-auto mb-6 opacity-80" />
            <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tight">
              Soirées « Vous avez dit Jésus ? »
            </h1>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-[-50px] relative z-20">
          <div className="max-w-5xl mx-auto space-y-16">
            
            {/* SECTION 1 : LA QUESTION CENTRALE */}
            <section className="bg-white p-10 md:p-20 rounded-[4rem] shadow-2xl border border-slate-50 text-center relative overflow-hidden">
              <Quote className="absolute top-10 left-10 h-20 w-20 text-slate-50 -z-10" />
              <h2 className="text-3xl md:text-5xl font-serif italic text-church-800 leading-tight mb-8">
                « Que dit-on de moi ? <br className="hidden md:block" /> Pour vous, qui suis-je ? »
              </h2>
              <div className="h-1 w-24 bg-amber-400 mx-auto mb-8 rounded-full"></div>
              <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
                Nous avons tous une expérience différente de Jésus. Parfois nous pensons trop bien le connaître, parfois nous nous demandons qui il est vraiment. 
                Ces soirées sont une invitation à redécouvrir sa personne de façon personnelle.
              </p>
            </section>

            {/* SECTION 2 : LE CONCEPT (CE QUE C'EST / N'EST PAS) */}
            <section className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <h3 className="text-3xl font-serif font-bold text-church-900">Une expérience à vivre</h3>
                <p className="text-lg text-slate-500 leading-relaxed">
                  Destinée aux adultes, la « Soirée Jésus » n’est ni une conférence, ni un enseignement, ni une veillée de prière. 
                  C'est un parcours à travers l’Évangile sous la forme d’un récit.
                </p>
                <div className="grid gap-4">
                  <FeatureItem text="Découvrir une facette ignorée du Christ" />
                  <FeatureItem text="Se laisser toucher par une parole" />
                  <FeatureItem text="Entrer dans une connaissance intérieure" />
                </div>
              </div>
              <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
                 <div className="bg-church-800 text-white p-8 rounded-2xl shadow-xl">
                    <h4 className="font-bold text-xl mb-4 flex items-center gap-2">
                       <Users className="text-amber-400" /> Pour qui ?
                    </h4>
                    <p className="text-church-100 leading-relaxed italic">
                      Parents demandant le baptême, futurs mariés, catéchumènes, parents du caté ou toute personne curieuse de découvrir le Christ.
                    </p>
                 </div>
              </div>
            </section>

            {/* SECTION 3 : INFOS PRATIQUES & DATES */}
            <section className="bg-church-50 p-8 md:p-16 rounded-[4rem] border border-church-100 shadow-sm">
              <div className="grid lg:grid-cols-12 gap-12 items-start">
                
                {/* Lieu */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="bg-church-100 p-3 rounded-xl"><MapPin className="text-church-800" /></div>
                      <h4 className="text-xl font-bold text-church-800">Lieu de rendez-vous</h4>
                    </div>
                    <p className="text-slate-600 font-medium">Maison Saint-Denis</p>
                    <p className="text-slate-400 text-sm">Rue des Abbesses, 15 – 1190 Forest</p>
                    <div className="mt-4 pt-4 border-t border-slate-50 flex items-center gap-2 text-church-600 font-bold">
                       <Info className="h-4 w-4" /> Rendez-vous à 20h
                    </div>
                  </div>
                </div>

                {/* Dates */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-3 mb-4 px-4">
                    <Calendar className="text-church-800" />
                    <h4 className="text-2xl font-serif font-bold text-church-800">Prochaines rencontres</h4>
                  </div>
                  
                  <div className="space-y-4">
                    <DateRow day="10" month="FÉVRIER" year="2025" info="Exceptionnellement à l'église Saint-Denis" />
                    <DateRow day="24" month="MARS" year="2025" />
                    <DateRow day="05" month="MAI" year="2025" />
                  </div>

                  <div className="mt-8 bg-amber-100/50 p-6 rounded-2xl border border-amber-200 text-amber-900 text-sm">
                    <strong>Note :</strong> En fonction des consignes, certaines soirées peuvent avoir lieu directement à l'église Saint-Denis.
                  </div>
                </div>

              </div>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

// COMPOSANTS INTERNES
function FeatureItem({ text }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-2 w-2 rounded-full bg-amber-500"></div>
      <span className="text-slate-700 font-medium">{text}</span>
    </div>
  )
}

function DateRow({ day, month, year, info }) {
  return (
    <div className="flex items-center gap-6 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm group hover:shadow-md transition-all">
      <div className="bg-church-800 text-white w-20 h-20 rounded-2xl flex flex-col items-center justify-center shrink-0">
        <span className="text-2xl font-bold leading-none">{day}</span>
        <span className="text-[10px] font-black tracking-widest mt-1 opacity-70 uppercase">{month}</span>
      </div>
      <div>
        <p className="font-bold text-church-900 text-lg">Soirée Jésus • {year}</p>
        {info ? (
           <p className="text-amber-600 text-sm font-medium mt-1 italic">{info}</p>
        ) : (
           <p className="text-slate-400 text-sm mt-1">Maison Saint-Denis — 20h00</p>
        )}
      </div>
      <ChevronRight className="ml-auto h-6 w-6 text-slate-200 group-hover:text-church-600 group-hover:translate-x-1 transition-all" />
    </div>
  )
}