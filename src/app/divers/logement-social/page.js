import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Building2, Heart, Users, Handshake, CheckCircle, Info, Home, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Logement social",
  description: "Informations et accompagnement sur le logement social à Forest.",
}

export default function LogementSocialPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fafafa] pb-24">
        
        {/* HERO SECTION */}
        <section className="relative h-[45vh] bg-church-900 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=2000')] bg-cover bg-center"></div>
          <div className="container relative z-10 px-4 text-center text-white">
            <Building2 className="h-12 w-12 text-blue-200 mx-auto mb-6 opacity-80" />
            <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tight">
              Logement Social
            </h1>
            <p className="mt-4 text-xl opacity-90 font-medium">Paroisse Saint-Augustin</p>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-[-40px] relative z-20">
          <div className="max-w-5xl mx-auto space-y-16">
            
            {/* SECTION 1 : L'HISTOIRE DU PROJET */}
            <section className="bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl border border-slate-50 overflow-hidden">
              <div className="flex flex-col lg:flex-row gap-12 items-center">
                <div className="lg:w-1/2 space-y-6">
                  <span className="text-church-600 font-black uppercase tracking-[0.3em] text-xs block">Patrimoine Solidaire</span>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-church-800 leading-tight">
                    De la cure aux logements de qualité
                  </h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    La cure de Saint-Augustin (Avenue Saint-Augustin, 12) est une belle et grande maison qui a rendu de nombreux services. 
                    En 2015, alors que le secrétariat déménageait à la Maison Saint-Denis, une question s'est posée : **quel avenir pour ce bâtiment ?**
                  </p>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    Face aux besoins pressants de logements à Bruxelles, notre unité pastorale a choisi la voie de la solidarité.
                  </p>
                </div>
                <div className="lg:w-1/2">
                   {/* Utilise l'image de la cure ici */}
                   <div className="rounded-[2.5rem] overflow-hidden shadow-xl border-8 border-slate-50 rotate-2 group hover:rotate-0 transition-transform duration-500">
                      <img 
                        src="/staugust.jpeg" 
                        alt="Bâtiment Saint-Augustin" 
                        className="w-full h-auto object-cover" 
                      />
                   </div>
                </div>
              </div>
            </section>

            {/* SECTION 2 : LES CHIFFRES & RÉALISATIONS */}
            <section className="grid md:grid-cols-3 gap-8">
                <StatCard 
                    icon={<Home className="text-church-600" />} 
                    number="4" 
                    label="Appartements créés" 
                    detail="Gérés par une Agence Immobilière Sociale (AIS)."
                />
                <StatCard 
                    icon={<Users className="text-church-600" />} 
                    number="1" 
                    label="Local de réunion" 
                    detail="Maintenu au rez-de-chaussée pour la paroisse."
                />
                <StatCard 
                    icon={<Heart className="text-red-500" />} 
                    number="20k" 
                    label="Euros investis" 
                    detail="Engagement financier de l'Unité pour le dossier."
                />
            </section>

            {/* SECTION 3 : LES PARTENAIRES & LA GESTION */}
            <section className="bg-church-900 text-white p-8 md:p-20 rounded-[4rem] shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-12 opacity-5">
                  <Handshake className="h-64 w-64" />
               </div>
               <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                  <div className="space-y-6">
                    <h3 className="text-3xl font-serif font-bold">Un effort collectif</h3>
                    <p className="text-xl text-church-100 opacity-90 leading-relaxed italic">
                      "Grâce au Fonds Bethléem et à un prêt du diocèse, nous avons pu donner un avenir à cette maison."
                    </p>
                    <p className="text-lg text-church-200">
                      Depuis août 2017, la gestion est confiée à une AIS qui garantit des loyers raisonnables pour les familles aux revenus modestes, tout en assurant la pérennité financière du projet.
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md p-10 rounded-[3rem] border border-white/20">
                     <h4 className="font-bold text-amber-400 mb-6 flex items-center gap-2">
                        <CheckCircle className="h-5 w-5" /> Nos Partenaires
                     </h4>
                     <ul className="space-y-6">
                        <li className="flex flex-col">
                            <span className="font-bold">Fonds Bethléem</span>
                            <span className="text-sm opacity-60">Promotion du logement social à Bruxelles</span>
                        </li>
                        <li className="flex flex-col">
                            <span className="font-bold">AIS (Agence Immobilière Sociale)</span>
                            <span className="text-sm opacity-60">Gestion locative sociale</span>
                        </li>
                        <li className="flex flex-col">
                            <span className="font-bold">AOP Bruxelles-Sud</span>
                            <span className="text-sm opacity-60">Support administratif et financier</span>
                        </li>
                     </ul>
                  </div>
               </div>
            </section>

            {/* SECTION 4 : MOT DE LA FIN */}
            <section className="text-center max-w-3xl mx-auto space-y-8">
                <Heart className="h-12 w-12 text-red-500 mx-auto" />
                <h3 className="text-3xl font-serif font-bold text-church-800">
                    Solidaires de ceux qui peinent à se loger
                </h3>
                <p className="text-lg text-slate-500 leading-relaxed italic">
                    « Nous pensons que notre responsabilité va dans ce sens : nous montrer solidaires de ceux et celles qui, dans Bruxelles, peinent à se loger. Merci à tous ceux qui nous ont soutenu ! »
                </p>
                <div className="pt-8">
                   <div className="bg-slate-100 p-6 rounded-2xl inline-flex items-center gap-3">
                      <MapPin className="text-church-600 h-5 w-5" />
                      <span className="font-bold text-church-800 uppercase tracking-widest text-xs">
                        Avenue Saint-Augustin 12, 1190 Forest
                      </span>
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

function StatCard({ icon, number, label, detail }) {
    return (
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm text-center group hover:shadow-xl transition-all">
            <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-church-800 group-hover:text-white transition-colors">
                {icon}
            </div>
            <div className="text-4xl font-serif font-black text-church-800 mb-2">{number}</div>
            <div className="font-bold text-slate-800 mb-4">{label}</div>
            <p className="text-sm text-slate-400 leading-relaxed">{detail}</p>
        </div>
    )
}