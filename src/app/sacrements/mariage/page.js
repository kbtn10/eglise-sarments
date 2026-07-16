import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Heart, Calendar, Users, Info, Mail, Phone, ChevronRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Mariage",
  description: "Se marier à l'église à Forest : préparation, démarches et contacts de l'unité pastorale des Sarments Forestois.",
}

export default function MariagePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fafafa] pb-24 text-slate-900">
        
        {/* HERO SECTION - Élégante et lumineuse */}
        <section className="relative h-[50vh] bg-church-900 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000')] bg-cover bg-center"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-church-900/20 to-[#fafafa]"></div>
          <div className="container relative z-10 px-4 text-center text-white">
            <Heart className="h-12 w-12 text-rose-300 mx-auto mb-6 opacity-90" />
            <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight">
              Se marier à l'Église
            </h1>
            <p className="mt-4 text-xl md:text-2xl font-medium text-rose-100 opacity-90">« Un projet d'aimer pour toute la vie »</p>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-[-60px] relative z-20">
          <div className="max-w-4xl mx-auto space-y-16">
            
            {/* SECTION 1 : ACCUEIL & JOIE */}
            <section className="bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl border border-slate-100 text-center">
              <h2 className="text-2xl md:text-4xl font-serif italic text-church-800 leading-relaxed mb-8">
                « Vous vous aimez et vous pensez que Dieu n’est pas étranger à votre cheminement... »
              </h2>
              <div className="h-1 w-20 bg-rose-200 mx-auto mb-8"></div>
              <p className="text-xl text-slate-600 leading-relaxed">
                Nous nous réjouissons de votre désir de vous engager dans cette grande aventure humaine et spirituelle et de donner à votre démarche une dimension sacrée.
              </p>
            </section>

            {/* SECTION 2 : LE SENS DU SACREMENT */}
            <section className="grid md:grid-cols-2 gap-12 items-center px-4">
                <div className="space-y-6">
                    <h3 className="text-3xl font-serif font-bold text-church-900">Le Sacrement d’alliance</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                        Pour l’Eglise, le mariage catholique est l’union d’un homme et d’une femme qui ont le projet de s’aimer pour toute la vie et désirent former une famille. 
                    </p>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium italic">
                        C’est le Sacrement d’alliance dans lequel Dieu s’engage et l’Eglise prend très au sérieux votre démarche.
                    </p>
                </div>
                <div className="bg-church-50 p-10 rounded-[3rem] border border-church-100 flex items-center justify-center shadow-inner">
                    <Sparkles className="h-24 w-24 text-church-200" />
                </div>
            </section>

            {/* SECTION 3 : DÉLAIS ET PRÉPARATION (IMPORTANT - UX SENIOR) */}
            <section className="bg-church-900 text-white p-8 md:p-16 rounded-[4rem] shadow-2xl relative overflow-hidden">
               <div className="relative z-10 flex flex-col md:flex-row gap-10 items-center">
                  <div className="bg-white/10 p-6 rounded-3xl border border-white/20 shrink-0">
                    <Calendar className="h-12 w-12 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4 text-amber-300">Délai de préparation</h3>
                    <p className="text-xl leading-relaxed">
                        Dès que votre décision est prise, prévenez l'Église **au moins 6 mois à l'avance** auprès du prêtre ou du diacre.
                    </p>
                    <div className="mt-8 p-6 bg-white/5 rounded-2xl border border-white/10">
                        <p className="text-sm italic opacity-80 leading-relaxed">
                            Ce temps de préparation est une chance : il permet de réfléchir avec d’autres couples aux différents aspects de votre engagement.
                        </p>
                    </div>
                  </div>
               </div>
            </section>

            {/* SECTION 4 : LE CONTACT (PHOTO DE CHRISTIAN) */}
            <section className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-serif font-bold text-church-800">Renseignements & Inscriptions</h2>
              </div>
              
              <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-xl border border-slate-100 flex flex-col md:flex-row items-center gap-12">
                <div className="w-48 h-48 rounded-3xl overflow-hidden shadow-lg border-4 border-slate-50 shrink-0 rotate-[-2deg]">
                   <img src="/christian.jpg" alt="Christian Van Robaeys" className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow space-y-4 text-center md:text-left">
                    <div>
                        <h3 className="text-2xl font-serif font-bold text-church-900">Christian Van Robaeys</h3>
                        <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Diacre de l'Unité</p>
                    </div>
                    <p className="text-slate-600 font-medium italic">
                        Responsable pour les paroisses Saint-Augustin, Saint-Denis, Ste Marie, Mère de Dieu et St-Pie X.
                    </p>
                    <div className="pt-4">
                        <a href="mailto:cvrdia@outlook.be" className="inline-flex items-center gap-2 bg-church-50 text-church-800 px-6 py-3 rounded-xl font-bold hover:bg-church-800 hover:text-white transition-all border border-church-100">
                            <Mail className="h-5 w-5" /> cvrdia@outlook.be
                        </a>
                    </div>
                </div>
              </div>
            </section>

            {/* SECTION 5 : NOTE SUR LA PRÉPARATION (*) */}
            <section className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100">
                <div className="flex items-center gap-3 mb-6">
                    <Info className="h-6 w-6 text-church-600" />
                    <h4 className="font-bold text-church-800 uppercase tracking-widest text-sm">Le saviez-vous ?</h4>
                </div>
                <p className="text-lg text-slate-600 leading-relaxed italic">
                    La « préparation au mariage » peut s’intituler plus précisément **« préparation à la vie conjugale et familiale »**. 
                    Il ne s'agit pas uniquement de préparer la cérémonie religieuse elle-même, mais bien le projet de vie qui suit, à la lumière de l’enseignement du Christ.
                </p>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}