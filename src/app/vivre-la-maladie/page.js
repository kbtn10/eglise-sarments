import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Heart, HandHelping, Phone, Mail, Home, Church, ChevronRight, UserPlus, Info } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Vivre la maladie",
  description: "Accompagnement des malades à Forest : visites, communion à domicile et sacrement des malades.",
}

export default function VivreLaMaladiePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fafafa] pb-24">
        
        {/* HERO SECTION - Tons apaisants */}
        <section className="relative h-[40vh] bg-teal-900 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1505022610485-0249ba5b3675?q=80&w=2000')] bg-cover bg-center"></div>
          <div className="container relative z-10 px-4 text-center text-white">
            <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tight">
              Vivre la maladie
            </h1>
            <p className="mt-4 text-xl opacity-90 font-medium italic text-teal-100">« Accompagner sur le chemin de la foi et du soutien »</p>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-[-40px] relative z-20">
          <div className="max-w-5xl mx-auto space-y-12">
            
            {/* INTRODUCTION - L'ESPRIT DE LA PASTORALE */}
            <section className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-slate-50">
              <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="md:w-1/3">
                    <img src="/pastorale_malades.png" alt="Illustration Accompagnement" className="w-full h-auto" />
                </div>
                <div className="md:w-2/3 space-y-6">
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-church-800">Une présence fraternelle</h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    La Pastorale de la Santé s'adresse à toutes les personnes malades ou âgées qui ne savent plus se déplacer pour des assemblées communautaires.
                  </p>
                  <p className="text-lg text-slate-600 leading-relaxed font-medium">
                    Vivre la maladie avec l'aide de Dieu transforme l'expérience de cette étape éprouvante de la vie.
                  </p>
                  <Button variant="outline" className="rounded-full border-teal-200 text-teal-700 hover:bg-teal-50" href="https://eglise.catholique.fr/approfondir-sa-foi/la-celebration-de-la-foi/les-sacrements/le-sacrement-des-malades/">
                    Plus d'infos sur le sacrement des malades <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </section>

            {/* SERVICES PROPOSÉS - CARTES CLAIRES */}
            <section className="grid md:grid-cols-3 gap-6">
                <ServiceCard
                    title="Visite amicale et fraternelle"
                    text="Recevoir une visite d'un membre des paroisses pour rompre la solitude."
                />
                <ServiceCard 
                    title="Communion" 
                    text="Recevoir la communion à domicile ou dans votre maison de repos." 
                />
                <ServiceCard 
                    title="Sacrement" 
                    text="Demander le sacrement des malades pour recevoir force et paix." 
                />
            </section>

            {/* LISTE DES HOMES / RÉSIDENCES */}
            <section className="bg-church-900 text-white p-8 md:p-16 rounded-[4rem] shadow-xl relative overflow-hidden">
               <div className="relative z-10">
                  <h3 className="text-3xl font-serif font-bold mb-10 flex items-center gap-4">
                    <Home className="text-teal-400" /> Messes dans les Homes de Forest
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <HomeItem name="AUGUSTIN" address="Avenue Saint-Augustin, 50" time="3e samedi du mois — 11h00" />
                    <HomeItem name="VAL DES ROSES" address="Rue Roosendael, 175" time="2e jeudi du mois — 10h30" />
                    <HomeItem name="VESPER" address="Avenue du Domaine, 13" time="3e jeudi du mois — 14h00" />
                    <HomeItem name="NUANCE" address="Rue du Patinage, 20" time="2e vendredi du mois — 10h30" />
                  </div>
               </div>
            </section>

            {/* VOLONTARIAT */}
            <section className="bg-teal-50 p-8 md:p-12 rounded-[3rem] border border-teal-100 flex flex-col md:flex-row items-center gap-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm text-teal-600">
                    <UserPlus className="h-10 w-10" />
                </div>
                <div className="flex-grow text-center md:text-left">
                    <h3 className="text-2xl font-serif font-bold text-teal-900 mb-2">Envie de donner un coup de main ?</h3>
                    <p className="text-teal-800/70">Rejoignez notre équipe de visiteurs pour apporter un peu de joie et de présence dans les homes ou à domicile.</p>
                </div>
            </section>

            {/* CONTACTS - L'HUMAIN AVANT TOUT */}
            <section className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-serif font-bold text-church-800">Contacter l'équipe des visiteurs</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                <ContactPerson
                    name="Abbé Anicet Placide Ngboyo"
                    role="Abbé-aumônier"
                    phone="0488 / 36.66.93"
                    email="placidanicetngboyo@gmail.com"
                />
                <ContactPerson
                    name="Mireille Linglin"
                    email="mireilleforets2017@gmail.com"
                />
                <ContactPerson
                    name="Roseline"
                    phone="0472 / 66.72.34"
                />
              </div>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

function ServiceCard({ title, text }) {
    return (
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="bg-teal-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-6 text-teal-600">
                <HandHelping className="h-6 w-6" />
            </div>
            <h4 className="font-bold text-church-800 mb-4">{title}</h4>
            <p className="text-sm text-slate-500 leading-relaxed">{text}</p>
        </div>
    )
}

function HomeItem({ name, address, time }) {
    return (
        <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 group hover:bg-white/10 transition-all">
            <div className="h-2 w-2 rounded-full bg-teal-400 group-hover:scale-150 transition-transform"></div>
            <div>
                <p className="font-bold tracking-wider">{name}</p>
                <p className="text-xs text-church-200">{address} — 1190 Bruxelles</p>
                {time && (
                    <p className="text-xs font-bold text-teal-400 mt-1">{time}</p>
                )}
            </div>
        </div>
    )
}

function ContactPerson({ name, role, phone, email }) {
    return (
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col items-center text-center">
            <div className="bg-slate-50 p-4 rounded-2xl mb-4 text-church-600">
                {phone ? <Phone className="h-6 w-6" /> : <Mail className="h-6 w-6" />}
            </div>
            <h4 className={`font-bold text-church-800 leading-tight ${role ? "mb-1" : "mb-4"}`}>{name}</h4>
            {role && (
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">{role}</p>
            )}
            {phone && (
                <a href={`tel:${phone.replace(/[^0-9+]/g, '')}`} className="text-lg font-serif font-bold text-church-900 hover:text-teal-600 transition-colors">{phone}</a>
            )}
            {email && (
                <a href={`mailto:${email}`} className="mt-2 text-sm text-slate-400 hover:text-church-800 transition-colors break-all">{email}</a>
            )}
        </div>
    )
}
