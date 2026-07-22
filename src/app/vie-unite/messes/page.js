import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Clock, Info, Calendar, AlertCircle, Cross } from "lucide-react"

export const metadata = {
  title: "Horaires des messes",
  description: "Tous les horaires des messes des cinq paroisses de l'unité pastorale des Sarments Forestois à Forest.",
}

export default function MessesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pb-20">
        {/* Header simple et solennel */}
        <section className="bg-church-900 py-20 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 px-4">
            Horaires des célébrations
          </h1>
          <p className="text-church-100 text-lg max-w-2xl mx-auto px-6">
            Retrouvez les temps de prière et d'ouverture de nos églises.
          </p>
        </section>

        <div className="container mx-auto px-4 -mt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* COLONNE GAUCHE : Messes Dominicales (Le plus important) */}
            <div className="lg:col-span-5">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 sticky top-28">
                <div className="flex items-center gap-3 mb-8">
                  <div className="bg-church-800 p-3 rounded-2xl text-white">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-serif font-bold text-church-800">Messes Dominicales</h2>
                </div>

                <div className="space-y-6">
                  <MesseRow day="Samedi" time="18h00" church="Saint-Pie X" />
                  <MesseRow day="Dimanche" time="10h00" church="Saint-Augustin" />
                  <MesseRow day="Dimanche" time="11h00" church="Saint-Pie X" note="Sauf juillet et août" />
                  <MesseRow day="Dimanche" time="11h30" church="Saint-Denis" />
                </div>

                <div className="mt-10 p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-3 italic text-sm text-amber-900">
                  <Info className="h-5 w-5 flex-shrink-0" />
                  <p>La messe du dimanche à 11h à Saint-Pie X n’a pas lieu en juillet et août.</p>
                </div>
              </div>
            </div>

            {/* COLONNE DROITE : Semaine et Infos spéciales */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Messes de semaine */}
              <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
                <h2 className="text-3xl font-serif font-bold text-church-800 mb-8 flex items-center gap-3">
                  <Clock className="text-church-600" /> Messes en semaine
                </h2>
                
                <div className="grid gap-6">
                  <SemaineCard day="Mardi" church="Saint-Pie X" time="18h00" note="À partir du 7 sept." />
                  <SemaineCard day="Mercredi" church="Saint-Augustin" time="18h00" />
                  <SemaineCard day="Vendredi" church="Saint-Denis" time="18h00" />
                </div>

                {/* Le bloc 17h - 19h (Flow spirituel) */}
                <div className="mt-10 p-8 bg-church-50 rounded-[2rem] border border-church-100">
                  <h3 className="text-xl font-bold text-church-800 mb-4">Temps de prière prolongé</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Ces trois messes du soir (Mardi, Mercredi, Vendredi) sont précédées et suivies de :
                  </p>
                  <div className="mt-6 space-y-4">
                    <div className="flex items-center gap-4">
                      <span className="bg-white px-3 py-1 rounded-lg font-bold text-church-800 shadow-sm text-sm">17h00</span>
                      <p className="text-slate-700 font-medium">Écoute et sacrement du Pardon</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="bg-white px-3 py-1 rounded-lg font-bold text-church-800 shadow-sm text-sm">18h30</span>
                      <p className="text-slate-700 font-medium">Adoration eucharistique jusqu'à 19h</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Dévotions et ouvertures spéciales */}
              <section className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-8 rounded-[2rem] border border-slate-100">
                  <h4 className="font-bold text-church-800 mb-2">Chaque Samedi</h4>
                  <p className="text-sm text-slate-500">9h — 10h à Saint-Denis</p>
                  <p className="mt-2 font-medium">Prière mariale et Adoration</p>
                </div>
                <div className="bg-white p-8 rounded-[2rem] border border-slate-100">
                  <h4 className="font-bold text-church-800 mb-2">Chaque 1er Vendredi</h4>
                  <p className="text-sm text-slate-500">16h — 18h à Saint-Augustin</p>
                  <p className="mt-2 font-medium">Adoration eucharistique</p>
                </div>
              </section>

              {/* Suppressions / Alertes */}
              <div className="bg-red-50 p-8 rounded-[2rem] border border-red-100 flex gap-4">
                <AlertCircle className="h-6 w-6 text-red-500 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-red-900 mb-2 uppercase text-xs tracking-widest">Suppressions définitives</h4>
                  <ul className="text-red-800 space-y-1 text-sm">
                    <li>• Mardi 12h15 à Saint-Augustin</li>
                    <li>• Samedi 9h00 à Saint-Denis</li>
                  </ul>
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

// Petits composants internes
function MesseRow({ day, time, church, note }) {
  return (
    <div className="flex justify-between items-center py-4 border-b border-slate-50 last:border-0 group">
      <div>
        <p className="font-bold text-church-800">{day}</p>
        <p className="text-sm text-slate-400 group-hover:text-church-600 transition-colors">{church}</p>
        {note && <p className="text-xs font-bold text-amber-700 mt-1">{note}</p>}
      </div>
      <span className="text-xl font-serif font-black text-church-800">{time}</span>
    </div>
  )
}

function SemaineCard({ day, church, time, note }) {
  return (
    <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-transparent hover:border-church-200 transition-all">
      <div className="flex items-center gap-4">
        <div className="w-1.5 h-10 bg-church-600 rounded-full"></div>
        <div>
          <p className="text-lg font-bold text-church-800">{day}</p>
          <p className="text-sm text-slate-500">{church} {note && <span className="text-church-600 italic"> — {note}</span>}</p>
        </div>
      </div>
      <span className="text-2xl font-serif font-bold text-church-800">{time}</span>
    </div>
  )
}
