import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Clock, Quote, Sun, MapPin, Heart, ChevronRight } from "lucide-react"

export const metadata = {
  title: "Adoration",
  description: "Les temps d'adoration eucharistique dans l'unité pastorale des Sarments Forestois à Forest.",
}

export default function AdorationPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pb-20">
        
        {/* HERO - Ambiance lumineuse et calme */}
        <section className="relative h-[45vh] bg-church-900 flex items-center justify-center overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1548625361-195feee10f8c?q=80&w=2000" 
            alt="Adoration" 
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/10"></div>
          <div className="container relative z-10 px-4 text-center text-white">
            <Sun className="h-12 w-12 text-amber-300 mx-auto mb-6 animate-pulse" />
            <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tight">
              Adoration Eucharistique
            </h1>
          </div>
        </section>

<div className="container mx-auto px-4 mt-[-30px] md:-mt-12 relative z-20">
          <div className="max-w-4xl mx-auto">
            
            {/* PAROLE BIBLIQUE - Format Citation Élargi */}
            <section className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-slate-50 text-center mb-16">
              <Quote className="h-8 w-8 text-amber-400 mx-auto mb-6 opacity-50" />
              <h2 className="text-2xl md:text-4xl font-serif italic text-church-800 leading-relaxed">
                « Moi je suis avec vous tous les jours jusqu’à la fin des temps. »
              </h2>
              <p className="mt-4 font-bold text-church-600 tracking-widest uppercase text-sm">Matthieu 28, 20</p>
              
              <div className="mt-12 text-lg md:text-xl text-slate-600 leading-relaxed text-left space-y-6">
                <p>
                  Jésus nous promet d’être présent avec nous toujours. Sa présence se donne de bien des manières : 
                  dans le frère, dans chaque personne que nous rencontrons, dans sa Parole... 
                  Et le Seigneur se donne de manière singulière dans le <strong>sacrement de l’eucharistie</strong>.
                </p>
                <p>
                  S’exposer à la lumière de Jésus-Hostie et prendre le temps de regarder Dieu et se laisser regarder par Lui 
                  est l’un des trésors les plus précieux de la vie spirituelle.
                </p>
              </div>
            </section>

            {/* LES RENDEZ-VOUS - Design ergonomique */}
            <section className="mb-20">
              <div className="text-center mb-10">
                <h3 className="text-3xl font-serif font-bold text-church-800">Temps de prière proposés</h3>
                <p className="text-slate-400 mt-2 italic">Venez vous ressourcer au cœur de l'Unité</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Saint-Augustin */}
                <div className="bg-amber-50/50 p-8 rounded-[2.5rem] border border-amber-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <MapPin className="text-amber-600 h-6 w-6" />
                    <h4 className="text-2xl font-serif font-bold text-church-900">Saint-Augustin</h4>
                  </div>
                  <ul className="space-y-6">
                    <AdorationTime 
                      day="Tous les Mercredis" 
                      time="Après la messe de 18h" 
                    />
                    <AdorationTime
                      day="Chaque 1er Vendredi du mois"
                      time="De 16h à 18h"
                    />
                  </ul>
                </div>

                {/* Saint-Denis */}
                <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <MapPin className="text-church-600 h-6 w-6" />
                    <h4 className="text-2xl font-serif font-bold text-church-900">Saint-Denis</h4>
                  </div>
                  <ul className="space-y-6">
                    <AdorationTime 
                      day="Tous les Vendredis" 
                      time="Après la messe de 18h" 
                    />
                    <AdorationTime 
                      day="Tous les Samedis" 
                      time="À l’issue de la prière mariale"
                      note="(Sauf juillet et août)"
                    />
                  </ul>
                </div>

                {/* Saint-Pie X */}
                <div className="md:col-span-2 bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <MapPin className="text-church-600 h-6 w-6" />
                    <h4 className="text-2xl font-serif font-bold text-church-900">Saint-Pie X</h4>
                  </div>
                  <ul className="space-y-6">
                    <AdorationTime 
                      day="Tous les Mardis" 
                      time="Après la messe de 18h" 
                    />
                  </ul>
                </div>
              </div>
            </section>

            {/* LA PRIÈRE DE SAINT AUGUSTIN - Style Parchemin Moderne */}
            <section className="bg-church-900 text-white p-10 md:p-20 rounded-[4rem] relative overflow-hidden shadow-2xl">
              <Heart className="absolute -bottom-10 -right-10 h-60 w-60 text-white/5" />
              
              <div className="relative z-10 max-w-2xl mx-auto">
                <span className="text-amber-400 font-bold tracking-widest text-xs uppercase mb-6 block">Prière de louange</span>
                <h3 className="text-3xl font-serif font-bold mb-10 italic">« Tu mérites ma louange »</h3>
                
                <div className="text-xl md:text-2xl font-serif leading-relaxed italic space-y-6 text-church-100 opacity-90">
                  <p>« Les humbles de cœur, toute l’assemblée des bienheureux te chantent, et t’adorent sans fin. Ils proclament sans fin ta louange. »</p>
                  <p>« Moi, je ne suis qu’un pécheur, mais je n’éprouve pas moins le désir de te louer, de t’aimer, toi seul. Mon Dieu, ma vie, ma force, tu mérites ma louange. »</p>
                  <p>« Envahis de ta clarté mon cœur, et mets ta Parole sur mes lèvres, rends-moi digne de te chanter. Accueille le sacrifice de ma louange, comme une offrande de mon cœur, comme l’expression de mon amour. »</p>
                  <p>« Que je sache passer du visible à l’invisible, de la terre au ciel, du temps à l’éternité, pour te contempler un jour face à face. »</p>
                </div>
                
                <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-church-100">Saint Augustin (354-430)</p>
                    <p className="text-sm text-church-300">Tiré de "Les Soliloques"</p>
                  </div>
                  <ChevronRight className="h-8 w-8 text-amber-400 opacity-30" />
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

// Petit composant interne pour les lignes d'horaires
function AdorationTime({ day, time, note }) {
  return (
    <li className="group">
      <div className="flex justify-between items-start gap-4">
        <div>
          <p className="font-bold text-church-800 group-hover:text-amber-600 transition-colors">{day}</p>
          {note && <p className="text-sm text-slate-400 italic mt-1">{note}</p>}
        </div>
        <div className="bg-white px-3 py-1 rounded-lg shadow-sm border border-slate-100 flex items-center gap-2">
          <Clock className="h-3 w-3 text-amber-500" />
          <span className="font-bold text-church-700 text-sm whitespace-nowrap">{time}</span>
        </div>
      </div>
      <div className="h-px bg-slate-100 w-full mt-4"></div>
    </li>
  )
}
