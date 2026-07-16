import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { BookOpen, Calendar, Baby, Users, GraduationCap, Clock, Mail, Phone, MapPin, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Catéchèse des enfants",
  description: "La catéchèse des enfants à Forest : parcours, inscriptions et informations pratiques.",
}

export default function CatecheseEnfantsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fafafa] pb-24">
        
        {/* HERO SECTION - Style Illustration */}
        <section className="relative h-[45vh] bg-[#9370DB] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="container relative z-10 px-4 text-center text-white">
            <Baby className="h-12 w-12 mx-auto mb-6 opacity-80" />
            <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tight">
              Catéchèse des enfants
            </h1>
            <p className="mt-4 text-xl md:text-2xl font-medium opacity-90">S'éveiller, grandir et fêter ensemble</p>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-[-40px] relative z-20">
          <div className="max-w-5xl mx-auto space-y-12">
            
            {/* BLOC INTRODUCTION (Reprend le visuel de ton affiche) */}
            <section className="bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl border border-slate-50 overflow-hidden">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <span className="text-purple-600 font-black uppercase tracking-[0.3em] text-xs mb-4 block">Édition 2024 / 2025</span>
                  <h2 className="text-3xl md:text-5xl font-serif font-bold text-church-800 leading-tight mb-8">
                    C'est déjà la <br /><span className="text-purple-500 italic">rentrée caté !</span>
                  </h2>
                  <div className="space-y-4 text-lg text-slate-600">
                    <p className="font-bold text-church-900">J'inscris mon enfant :</p>
                    <ul className="grid grid-cols-1 gap-3">
                      <li className="flex items-center gap-3 bg-purple-50 p-3 rounded-xl border border-purple-100">
                        <ChevronRight className="h-5 w-5 text-purple-500" /> Au Baptême
                      </li>
                      <li className="flex items-center gap-3 bg-purple-50 p-3 rounded-xl border border-purple-100">
                        <ChevronRight className="h-5 w-5 text-purple-500" /> À la Première Communion
                      </li>
                      <li className="flex items-center gap-3 bg-purple-50 p-3 rounded-xl border border-purple-100">
                        <ChevronRight className="h-5 w-5 text-purple-500" /> À la Confirmation
                      </li>
                    </ul>
                  </div>
                </div>
<div className="relative w-full mt-8 lg:mt-0">
   <img 
      src="/kt_2024.jpeg" 
      alt="Illustration Caté" 
      className="w-full h-auto rounded-[2rem] shadow-lg lg:shadow-none" 
   />
</div>
              </div>
            </section>

            {/* LES PARCOURS PAR ÂGE */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* 7-8 ans */}
              <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl hover:translate-y-[-5px] transition-transform">
                <div className="bg-amber-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                  <Sun className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-church-800 mb-4">7 et 8 ans : L'éveil à la foi</h3>
                <p className="text-slate-500 leading-relaxed">
                  Une belle opportunité pour votre enfant, entouré de copains, d’apprendre à connaître et aimer Jésus, s’ouvrir à la prière et à la vie de l’Église.
                </p>
              </div>

              {/* 9-11 ans */}
              <div className="bg-church-800 text-white p-10 rounded-[3rem] shadow-xl hover:translate-y-[-5px] transition-transform">
                <div className="bg-white/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-white">
                  <BookOpen className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4 text-purple-200">9 à 11 ans : Le parcours de 2 ans</h3>
                <ul className="space-y-3 text-church-100 text-sm">
                  <li>• Découvrir que Dieu aime chacun d'entre nous</li>
                  <li>• Se mettre en marche à la suite de Jésus</li>
                  <li>• Prier, lire la Bible et réfléchir ensemble</li>
                  <li>• Rencontrer d'autres jeunes sympas</li>
                </ul>
              </div>
            </div>

            {/* INFOS PRATIQUES (Seniors-ready) */}
            <section className="bg-slate-100 p-10 md:p-16 rounded-[4rem]">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-serif font-bold text-church-800">Côté Pratique</h3>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                <PracticalInfo 
                  icon={<Users className="text-purple-600" />} 
                  title="Âge de départ" 
                  text="Dès 7 ans (2ème primaire). Mais les enfants de 3, 4, 5 et 6ème sont les bienvenus !" 
                />
                <PracticalInfo 
                  icon={<Calendar className="text-purple-600" />} 
                  title="Rythme" 
                  text="Une fois par mois le dimanche matin. Rencontres spéciales à Noël et Pâques." 
                />
                <PracticalInfo 
                  icon={<GraduationCap className="text-purple-600" />} 
                  title="Sacrements" 
                  text="C'est ici qu'on prépare au baptême, à la première communion et à la confirmation." 
                />
              </div>
            </section>

            {/* LES PLUS GRANDS (11-15 ans) */}
            <section className="bg-white p-10 md:p-16 rounded-[3rem] border-2 border-purple-50 flex flex-col md:flex-row gap-12 items-center">
               <div className="md:w-1/3">
                  <div className="bg-purple-600 text-white p-8 rounded-[2.5rem] shadow-lg text-center rotate-[-3deg]">
                    <h4 className="text-2xl font-serif font-bold mb-2">Jeunes & Cathos</h4>
                    <p className="text-sm opacity-80">11 à 15 ans</p>
                  </div>
               </div>
               <div className="md:w-2/3 space-y-4">
                  <h3 className="text-2xl font-serif font-bold text-church-800 italic">« Pour les plus grands »</h3>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    Un moment convivial (dîner, jeux, débats, sorties) une fois par mois pour vivre sa foi entre jeunes. 
                    Préparation spécifique aux sacrements pour ceux qui le demandent.
                  </p>
               </div>
            </section>

            {/* MOMENT SPÉCIFIQUE À SAINT-DENIS */}
            <section className="bg-church-900 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
               <MapPin className="absolute -right-10 -bottom-10 h-64 w-64 opacity-5" />
               <div className="relative z-10">
                 <h3 className="text-2xl font-serif font-bold mb-6 flex items-center gap-3 text-amber-300">
                    <Clock className="h-6 w-6" /> Liturgie adaptée aux enfants
                 </h3>
                 <p className="text-xl leading-relaxed mb-8">
                    Lors de la messe dominicale de **11h30 à l’église Saint Denis**, un moment spécifique est prévu : la liturgie de la parole adaptée aux enfants.
                 </p>
                 <div className="inline-block bg-white/10 p-4 rounded-2xl border border-white/20 text-sm">
                    📍 26 chaussée de Bruxelles, 1190 Forest
                 </div>
               </div>
            </section>

            {/* CONTACT FINAL (Reprend l'affiche) */}
            <section className="bg-white p-10 rounded-[3rem] shadow-xl text-center border-4 border-purple-100">
               <h3 className="text-3xl font-serif font-bold text-church-800 mb-8">Nous contacter pour l'inscription</h3>
               <div className="flex flex-col md:flex-row justify-center gap-12 items-center">
                  <div className="flex items-center gap-4">
                    <div className="bg-purple-50 p-4 rounded-2xl"><Mail className="text-purple-600" /></div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-slate-400 uppercase">Email</p>
                      <a href="mailto:kt.upsf@gmail.com" className="font-bold text-church-800">kt.upsf@gmail.com</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-purple-50 p-4 rounded-2xl"><Phone className="text-purple-600" /></div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-slate-400 uppercase">Téléphone</p>
                      <a href="tel:023444117" className="font-bold text-church-800">02 / 344 41 17</a>
                    </div>
                  </div>
               </div>
               <p className="mt-12 text-slate-400 font-medium">Site web : www.sarmentsforestois.be</p>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

// Petit composant helper
function PracticalInfo({ icon, title, text }) {
  return (
    <div className="flex flex-col items-center text-center p-6">
      <div className="bg-white p-4 rounded-2xl shadow-sm mb-4">{icon}</div>
      <h4 className="font-bold text-church-800 mb-2">{title}</h4>
      <p className="text-sm text-slate-500 leading-relaxed">{text}</p>
    </div>
  )
}

// Pour éviter l'erreur si Sun n'est pas importé
import { Sun } from "lucide-react"