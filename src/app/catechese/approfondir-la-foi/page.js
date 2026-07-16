import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { BookOpen, ExternalLink, Compass, HelpCircle, GraduationCap, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Approfondir la foi",
  description: "Formations, groupes et parcours pour approfondir sa foi dans l'unité pastorale des Sarments Forestois.",
}

export default function ApprofondirFoiPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fafafa] pb-24">
        
        {/* HERO SECTION */}
        <section className="relative h-[45vh] bg-church-900 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1507434965515-61970f2bd7c6?q=80&w=2000')] bg-cover bg-center"></div>
          <div className="container relative z-10 px-4 text-center text-white">
            <Compass className="h-12 w-12 text-amber-200 mx-auto mb-6 animate-spin-slow" />
            <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tight">
              Approfondir la foi
            </h1>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-[-30px] md:-mt-12 relative z-20">
          <div className="max-w-5xl mx-auto space-y-16">
            
            {/* SECTION 1 : FRATELLI TUTTI (LE PAPE) */}
            <section className="bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl border border-slate-50 overflow-hidden relative group">
              <div className="flex flex-col lg:flex-row items-center gap-12">
                <div className="lg:w-1/3">
                  <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-slate-50 rotate-[-2deg] group-hover:rotate-0 transition-transform duration-500">
                    <img 
                      src="https://images.unsplash.com/photo-1549488344-cbb6c34cf08b?q=80&w=800" 
                      alt="Pape François" 
                      className="w-full h-auto"
                    />
                    <div className="absolute inset-0 bg-church-800/10"></div>
                  </div>
                </div>
                <div className="lg:w-2/3">
                  <span className="bg-church-50 text-church-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6 inline-block">
                    Encyclique • Pape François
                  </span>
                  <h2 className="text-3xl md:text-5xl font-serif font-bold text-church-900 leading-tight mb-6">
                    ‘Fratelli Tutti’
                  </h2>
                  <p className="text-xl text-slate-500 font-serif italic mb-6">
                    Le « cœur du message franciscain » délivré au monde.
                  </p>
                  <p className="text-lg text-slate-600 leading-relaxed mb-8">
                    Signée le 3 octobre, cette troisième encyclique est une longue exhortation à la fraternité humaine et à l'amitié sociale. Le Souverain pontife y lance également sept appels concrets pour un monde plus juste.
                  </p>
                  <Button asChild className="bg-church-800 text-white rounded-2xl h-14 px-8 font-bold text-lg group">
                    <a href="https://www.vatican.va" target="_blank">
                      Découvrir l'encyclique <ExternalLink className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                </div>
              </div>
            </section>

            {/* SECTION 2 : LE MOOC DE LA MESSE (FORMATION) */}
            <section className="bg-church-900 text-white p-8 md:p-20 rounded-[4rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-5">
                <GraduationCap className="h-64 w-64" />
              </div>
              
              <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8">
                    Le Mooc de la messe
                  </h2>
                  <p className="text-xl text-church-100 leading-relaxed mb-10 opacity-90">
                    Pourquoi aller à la messe ? Quelle est la signification des gestes et des rites ? Quel est le sens des lectures ?
                  </p>
                  
                  <div className="space-y-4 mb-10">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-2 rounded-full bg-amber-400"></div>
                      <p className="text-church-100 font-medium">Comprendre le "mémorial" et la présence réelle.</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-2 rounded-full bg-amber-400"></div>
                      <p className="text-church-100 font-medium">Découvrir pourquoi la messe est une action de grâce.</p>
                    </div>
                  </div>

                  <p className="text-lg font-serif italic text-amber-200 mb-8">
                    "Si pour vous aussi tout cela n’est pas très clair… ce MOOC gratuit est fait pour vous !"
                  </p>

                  <Button variant="outline" asChild className="border-white text-church-900 hover:bg-white hover:text-church-600 rounded-2xl h-16 px-10 font-bold text-xl transition-all shadow-lg">
                    <a href="https://www.catho-bruxelles.be/des-le-28-septembre-mooc-de-la-messe-une-formation-gratuite-pour-vous/" target="_blank">S'inscrire au MOOC <ChevronRight className="ml-2 h-6 w-6" /></a>
                  </Button>
                </div>

                <div className="bg-white/10 backdrop-blur-md p-10 rounded-[3rem] border border-white/20">
                  <div className="flex items-center gap-4 mb-8">
                    <HelpCircle className="h-8 w-8 text-amber-300" />
                    <h3 className="text-2xl font-serif font-bold">Questions abordées</h3>
                  </div>
                  <ul className="space-y-6 text-church-50">
                    <li className="pb-4 border-b border-white/10">• Les gestes de la liturgie</li>
                    <li className="pb-4 border-b border-white/10">• L'unité des textes dans le monde</li>
                    <li className="pb-4 border-b border-white/10">• Le sens caché des rites</li>
                    <li className="font-bold text-white italic">Et bien plus encore...</li>
                  </ul>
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