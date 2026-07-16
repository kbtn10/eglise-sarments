import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { MapPin, Mail, Phone, Clock, AlertTriangle, Users, Info, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Location de salle",
  description: "Louer une salle paroissiale à Forest : capacité, tarifs, disponibilités et contacts.",
}

export default function LocationSallePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fafafa] pb-24">
        
        {/* HERO SECTION */}
        <section className="relative h-[40vh] bg-church-900 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1517457373958-b7bdd458ad20?q=80&w=2000')] bg-cover bg-center"></div>
          <div className="container relative z-10 px-4 text-center text-white">
            <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tight">
              Location de salle
            </h1>
            <p className="mt-4 text-xl opacity-90 font-medium">Paroisse Saint-Pie X</p>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-[-40px] relative z-20">
          <div className="max-w-5xl mx-auto space-y-12">
            
            {/* BLOC ALERTE CRITIQUE (UX) */}
            <section className="bg-amber-50 border-2 border-amber-200 p-6 md:p-10 rounded-[2.5rem] shadow-xl flex flex-col md:flex-row items-center gap-6">
              <div className="bg-amber-500 p-4 rounded-2xl text-white">
                <AlertTriangle className="h-8 w-8" />
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-xl font-bold text-amber-900 uppercase tracking-wider mb-2">Usage de la salle</h2>
                <p className="text-amber-800 text-lg leading-relaxed font-medium">
                  Attention : Nous n'acceptons <strong>aucune réservation pour des activités festives</strong> (fêtes, anniversaires, banquets).
                </p>
              </div>
            </section>

            <div className="grid lg:grid-cols-12 gap-12">
              
              {/* COLONNE GAUCHE : INFOS & PHOTOS */}
              <div className="lg:col-span-7 space-y-10">
                <section className="bg-white p-8 md:p-12 rounded-[3rem] shadow-sm border border-slate-100">
                  <h3 className="text-2xl font-serif font-bold text-church-800 mb-6">Description & Activités autorisées</h3>
                  <div className="prose prose-slate lg:prose-xl text-slate-600 space-y-6">
                    <p>La salle de la paroisse Saint-Pie X est un espace calme et fonctionnel, idéal pour des moments de réflexion ou de travail.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                      <AllowedActivity text="Réunions de co-propriété" />
                      <AllowedActivity text="Conférences & Formations" />
                      <AllowedActivity text="Répétitions de chorale" />
                      <AllowedActivity text="Stages musicaux & artistiques" />
                    </div>
                  </div>
                </section>

                {/* IMAGE DE LA SALLE */}
                <div className="rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                   <img 
                    src="/salle.jpg" 
                    alt="Vue intérieure de la salle" 
                    className="w-full h-auto object-cover"
                   />
                </div>
              </div>

              {/* COLONNE DROITE : SIDEBAR CONTACT (SENIOR FRIENDLY) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="sticky top-28 space-y-6">
                  
                  {/* CARTE CONTACT PHILIPPE */}
                  <div className="bg-church-800 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
                    <Users className="absolute -right-6 -top-6 h-32 w-32 opacity-10" />
                    <span className="text-amber-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-4 block">Responsable des locations</span>
                    <h3 className="text-3xl font-serif font-bold mb-8">Philippe Decoster</h3>
                    
                    <div className="space-y-6">
                      <a href="mailto:sallestpiex@gmail.com" className="flex items-center gap-4 group p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10">
                        <div className="bg-white/10 p-3 rounded-xl group-hover:scale-110 transition-transform"><Mail className="h-5 w-5" /></div>
                        <div className="overflow-hidden">
                          <p className="text-[10px] uppercase font-bold opacity-50">Par Email</p>
                          <p className="font-bold truncate text-sm">sallestpiex@gmail.com</p>
                        </div>
                      </a>

                      <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                        <div className="flex items-center gap-4 mb-4 group/link cursor-pointer">
                          <div className="bg-white/10 p-3 rounded-xl"><Phone className="h-5 w-5" /></div>
                          <div>
                            <p className="text-[10px] uppercase font-bold opacity-50">Par Téléphone</p>
                            <a href="tel:0494279262" className="font-bold text-lg hover:text-amber-400 transition-colors">0494 / 279 262</a>
                          </div>
                        </div>
                        <div className="flex items-start gap-2 text-xs text-church-200 italic mt-2 bg-black/20 p-3 rounded-lg">
                          <Clock className="h-3 w-3 shrink-0 mt-0.5" />
                          <p>Disponible uniquement de 14h à 17h00, du lundi au jeudi.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ADRESSE DE LA SALLE */}
                  <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                    <div className="flex items-start gap-4">
                      <div className="bg-slate-100 p-3 rounded-xl"><MapPin className="text-church-600" /></div>
                      <div>
                        <h4 className="font-bold text-church-800 mb-1">Adresse de la salle</h4>
                        <p className="text-slate-500 text-sm">Rue Roosendael, 123<br />1190 Forest</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full mt-6 rounded-xl border-slate-200">Voir sur Google Maps</Button>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

function AllowedActivity({ text }) {
  return (
    <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
      <ChevronRight className="h-4 w-4 text-church-600" />
      <span className="font-medium text-slate-700">{text}</span>
    </div>
  )
}