"use client"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Sparkles, Clock, MapPin, Quote, Phone, Heart, ChevronRight, PlayCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ReconciliationPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fafafa] pb-24 text-slate-900">
        
        {/* HERO SECTION - Une ambiance de renouveau */}
        <section className="relative h-[45vh] bg-church-900 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1515162305285-0293e4767cc2?q=80&w=2000')] bg-cover bg-center"></div>
          <div className="container relative z-10 px-4 text-center text-white">
            <Sparkles className="h-12 w-12 text-amber-300 mx-auto mb-6" />
            <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tight">
              Sacrement de Réconciliation
            </h1>
            <p className="mt-4 text-xl md:text-2xl font-medium opacity-90">Recevoir le pardon et la paix</p>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-[-40px] relative z-20">
          <div className="max-w-4xl mx-auto space-y-16">
            
            {/* SECTION 1 : QU'EST-CE QUE C'EST ? */}
            <section className="bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl border border-slate-100">
              <h2 className="text-3xl font-serif font-bold text-church-800 mb-8">
                Un signe de l'amour infini
              </h2>
              <div className="prose prose-slate lg:prose-xl text-slate-600 space-y-6">
                <p className="text-xl leading-relaxed">
                  Ce sacrement est le signe de l’amour infini de Dieu. Le pardon est toujours possible si nous faisons une démarche sincère. 
                  En nous reconnaissant pécheurs, nous croyons que l’Amour est toujours le plus fort.
                </p>
                <div className="bg-slate-50 p-8 rounded-3xl border-l-4 border-amber-400 italic font-serif text-lg text-church-900">
                  « Que Dieu notre Père vous montre sa miséricorde ; par la mort et la résurrection de son Fils, il a réconcilié le monde avec lui... par le ministère de l’Eglise, qu’il vous donne le pardon et la paix. »
                </div>
              </div>
            </section>

            {/* SECTION 2 : VIDÉO ALFRED (INTÉGRATION YOUTUBE) */}
            <section className="space-y-6">
                <div className="text-center">
                    <h3 className="text-2xl font-serif font-bold text-church-800 flex items-center justify-center gap-2">
                        <PlayCircle className="text-red-500" /> Comprendre en images
                    </h3>
                </div>
                <div className="aspect-video w-full rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white bg-slate-200">
                    {/* URL d'intégration (/embed/) et non le lien de partage youtu.be :
                        ce dernier renvoie X-Frame-Options: SAMEORIGIN, que le navigateur
                        refuse d'afficher dans un iframe — le cadre restait vide. */}
                    <iframe
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/eKfPCas5Pzc"
                        title="Alfred et la confession"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
            </section>

            {/* SECTION 3 : LE PARDON EST UN CADEAU */}
            <section className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                    <h3 className="text-3xl font-serif font-bold text-church-900 leading-tight">
                        Le pardon ne se donne pas à soi-même
                    </h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                        Le pardon se demande à quelqu'un d'autre. Dans la confession, nous demandons à Jésus son pardon. 
                        Ce n'est pas le fruit de nos efforts, mais un <strong>cadeau</strong>, un don de l'Esprit-Saint.
                    </p>
                </div>
                <div className="bg-church-800 text-white p-10 rounded-[3rem] shadow-xl relative overflow-hidden">
                    <Heart className="absolute -right-6 -top-6 h-32 w-32 opacity-10" />
                    <Quote className="text-amber-400 mb-4 h-8 w-8 opacity-50" />
                    <p className="text-xl font-serif italic leading-relaxed mb-6">
                        « Celui qui dépose les armes de l’orgueil et se laisse continuellement renouveler par le pardon de Dieu devient un artisan de réconciliation dans la vie de tous les jours. »
                    </p>
                    <p className="text-sm font-bold text-church-200 uppercase tracking-widest">— Pape Léon XIV</p>
                </div>
            </section>

            {/* SECTION 4 : PRATIQUEMENT (HORAIRES ET CONTACTS) */}
            <section className="bg-slate-100 p-8 md:p-16 rounded-[4rem]">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-serif font-bold text-church-800">Possibilités de recevoir le Pardon</h3>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Lieux fixes */}
                <div className="space-y-4">
                    <LocationCard
                        church="Saint-Augustin"
                        time="Tous les mercredis"
                        hours="17h00 — 19h00"
                    />
                    <LocationCard
                        church="Saint-Denis"
                        time="Tous les vendredis"
                        hours="17h00 — 18h00"
                    />
                    <LocationCard
                        church="Saint-Denis"
                        time="Tous les samedis"
                        hours="10h00 — 11h30"
                    />
                </div>

                {/* Contacts direct (Prêtres) */}
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200 flex flex-col justify-center">
                    <h4 className="font-bold text-church-800 mb-6 flex items-center gap-2">
                        <Phone className="h-4 w-4" /> Prendre rendez-vous
                    </h4>
                    <div className="space-y-6">
                        <PriestContact name="P. Anicet Placide" phone="0488 366 693" />
                        <PriestContact name="P. Charles Claver" phone="0492 208 143" />
                    </div>
                    <p className="mt-8 text-xs text-slate-400 italic">
                        Des journées spéciales du Pardon sont organisées pendant le Carême et l'Avent.
                    </p>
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
function LocationCard({ church, time, hours }) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 flex items-center gap-4 group hover:border-church-400 transition-colors">
      <div className="bg-church-50 p-3 rounded-2xl text-church-800"><MapPin /></div>
      <div>
        <p className="font-bold text-church-900">{church}</p>
        <p className="text-sm text-slate-500">{time} : <span className="font-bold text-church-700">{hours}</span></p>
      </div>
    </div>
  )
}

function PriestContact({ name, phone }) {
  return (
    <div className="flex justify-between items-center group">
      <span className="font-medium text-slate-700">{name}</span>
      <a href={`tel:${phone.replace(/\s/g, '')}`} className="bg-slate-50 px-4 py-2 rounded-xl text-church-800 font-bold text-sm hover:bg-church-800 hover:text-white transition-all">
        {phone}
      </a>
    </div>
  )
}