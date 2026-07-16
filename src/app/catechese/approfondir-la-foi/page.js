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