import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Music, Phone, Mail, Mic2, Users, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Chorales",
  description: "Les chorales de l'unité pastorale des Sarments Forestois : répétitions, répertoire et contacts.",
}

export default function ChoralesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pb-20">
        
        {/* HERO SECTION */}
        <section className="relative h-[40vh] bg-church-800 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1514320298574-255c503bd0a6?q=80&w=2000')] bg-cover bg-center"></div>
          <div className="container relative z-10 px-4 text-center text-white">
            <Music className="h-12 w-12 text-blue-200 mx-auto mb-6" />
            <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight">
              Les Chorales
            </h1>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-[-30px] md:-mt-12 relative z-20">

          <div className="max-w-5xl mx-auto">
            
            {/* INTRODUCTION */}
            <section className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-slate-50 text-center mb-16">
              <Mic2 className="h-10 w-10 text-church-600 mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-church-800 leading-tight mb-6">
                Vous aimez chanter ?
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
                Les chorales qui soutiennent le chant des messes dominicales vous attendent avec joie. 
                Aucun niveau requis, juste le plaisir de chanter ensemble pour la liturgie.
              </p>
            </section>

            {/* SECTION PHOTO DU GROUPE */}
            <section className="mb-20">
              <div className="relative group overflow-hidden rounded-[3rem] shadow-2xl border-8 border-white">
                <img 
                  src="https://www.sarmentsforestois.be/wp-content/uploads/chorale_choeur_sd1-1024x680.jpg" 
                  alt="Groupe Chorale" 
                  className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-8 left-8 text-white">
                  <p className="flex items-center gap-2 font-bold tracking-widest text-sm uppercase">
                    <Users className="h-4 w-4" /> La vie de l'unité
                  </p>
                  <h3 className="text-2xl font-serif italic mt-2">La chorale lors d'une célébration à Saint-Denis</h3>
                </div>
              </div>
            </section>

            {/* CONTACTS DES CHORALES */}
            <section className="grid md:grid-cols-2 gap-8">
              
              {/* Saint-Denis */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-2 px-4">
                  <div className="h-2 w-2 rounded-full bg-church-600"></div>
                  <h4 className="text-xl font-bold text-slate-400 uppercase tracking-widest">Saint-Denis</h4>
                </div>

                <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
                  <ContactCard 
                    name="Babette Pels" 
                    role="Responsable"
                    phone="02/332.38.03" 
                  />
                  <div className="h-px bg-slate-200 w-full"></div>
                  <ContactCard 
                    name="Raoul Tchomthe" 
                    role="Direction des Chœurs"
                    phone="0465/54.66.90" 
                  />
                </div>
              </div>

              {/* Saint-Pie X */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-2 px-4">
                  <div className="h-2 w-2 rounded-full bg-church-600"></div>
                  <h4 className="text-xl font-bold text-slate-400 uppercase tracking-widest">Saint-Pie X</h4>
                </div>

                <div className="bg-church-50/50 p-8 rounded-[2.5rem] border border-church-100 shadow-sm space-y-8">
                  <ContactCard 
                    name="Alain Douxchamps" 
                    role="Responsable"
                    phone="02/344.25.05" 
                    email="alain@douxchamps.net"
                  />
                  {/* <div className="pt-4">
                    <Button className="w-full bg-church-800 text-white rounded-2xl h-14 font-bold text-lg">
                      Rejoindre la chorale
                    </Button>
                  </div> */}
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

// Petit composant pour les cartes de contact
function ContactCard({ name, role, phone, email }) {
  return (
    <div className="group">
      <p className="text-xs font-bold text-church-600 uppercase tracking-widest mb-1">{role}</p>
      <h5 className="text-2xl font-serif font-bold text-church-900 mb-4">{name}</h5>
      
      <div className="space-y-3">
        <a href={`tel:${phone}`} className="flex items-center gap-3 text-slate-600 hover:text-church-800 transition-colors group/link">
          <div className="bg-white p-2 rounded-lg shadow-sm border border-slate-100 group-hover/link:bg-church-600 group-hover/link:text-white transition-colors">
            <Phone className="h-4 w-4" />
          </div>
          <span className="font-bold">{phone}</span>
        </a>
        
        {email && (
          <a href={`mailto:${email}`} className="flex items-center gap-3 text-slate-600 hover:text-church-800 transition-colors group/link">
            <div className="bg-white p-2 rounded-lg shadow-sm border border-slate-100 group-hover/link:bg-church-600 group-hover/link:text-white transition-colors">
              <Mail className="h-4 w-4" />
            </div>
            <span className="font-medium break-all">{email}</span>
          </a>
        )}
      </div>
    </div>
  )
}