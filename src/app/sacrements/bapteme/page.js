import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Droplets, Baby, Users, Sparkles, Info, Mail, Phone, ChevronRight, FileText, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata = {
  title: "Baptême",
  description: "Préparer un baptême dans l'unité pastorale des Sarments Forestois à Forest : démarches, contacts et déroulement.",
}

export default function BaptemePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pb-24 text-slate-900">
        
        {/* HERO SECTION - Thème de l'eau et de la lumière */}
        <section className="relative h-[45vh] bg-blue-50 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2000')] bg-cover bg-center"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-white"></div>
          <div className="container relative z-10 px-4 text-center">
            <Droplets className="h-12 w-12 text-blue-500 mx-auto mb-6 animate-bounce" />
            <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-church-900">
              Le Baptême
            </h1>
            <p className="mt-4 text-xl md:text-2xl font-medium text-blue-800 opacity-90 italic">« Renaître à une vie nouvelle »</p>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-[-40px] relative z-20">
          <div className="max-w-4xl mx-auto space-y-16">
            
            {/* SECTION 1 : LE SENS DU BAPTÊME (UX : Citation & Définition) */}
            <section className="bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl border border-slate-100">
              <div className="text-center mb-12">
                <Quote className="h-10 w-10 text-blue-200 mx-auto mb-6" />
                <h2 className="text-2xl md:text-3xl font-serif italic text-church-800 leading-relaxed max-w-3xl mx-auto">
                  « Allez de toutes les nations faites des disciples, baptisez-les au nom du Père, et du Fils, et du Saint-Esprit »
                </h2>
                <p className="mt-4 font-bold text-slate-400 uppercase text-xs tracking-[0.2em]">Saint Jean 3, 5</p>
              </div>

              <div className="grid md:grid-cols-2 gap-10 text-lg text-slate-600 leading-relaxed">
                <p>
                  Baptême vient d’un verbe grec qui signifie **« plonger, immerger »**. Être baptisé, c’est être plongé dans la mort et la résurrection du Christ pour participer à sa vie de ressuscité.
                </p>
                <p>
                  C’est le sacrement de la naissance à la vie chrétienne. Marqué du signe de la croix et plongé dans l’eau, le baptisé devient fils d’un même Père et frère de Jésus-Christ.
                </p>
              </div>

              {/* BANDEAU CERTIFICAT (ALERTE UX) */}
              <div className="mt-12 p-6 bg-blue-50 rounded-2xl border border-blue-100 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <FileText className="text-blue-600 h-6 w-6" />
                    <p className="font-bold text-blue-900">Besoin d'un certificat de baptême ?</p>
                </div>
                <Button asChild variant="link" className="text-blue-700 font-bold underline decoration-blue-300">
                    <Link href="/#contact">Cliquez ici pour la demande</Link>
                </Button>
              </div>
            </section>

            {/* SECTION 2 : LES PARCOURS SELON L'ÂGE (CARTES ERGONOMIQUES) */}
            <section className="space-y-8">
                <div className="text-center">
                    <h3 className="text-3xl font-serif font-bold text-church-800">Comment se préparer ?</h3>
                    <p className="text-slate-400 mt-2 italic">Trois parcours adaptés à chaque étape de la vie</p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {/* Bébés */}
                    <AgeCard 
                        icon={<Baby className="text-blue-500" />}
                        title="Bébés & Petits"
                        delay="3 mois à l'avance"
                        text="Contactez-nous bien à temps. Nous vous proposerons un parcours de préparation individuel et en communauté."
                    />
                    {/* Enfants / Jeunes */}
                    <AgeCard 
                        icon={<Users className="text-purple-500" />}
                        title="Enfants & Jeunes"
                        delay="En Septembre"
                        text="La préparation est intégrée au parcours de catéchèse adapté à l'âge de l'enfant. Contact à la rentrée scolaire."
                    />
                    {/* Adultes */}
                    <AgeCard 
                        icon={<Sparkles className="text-amber-500" />}
                        title="Adultes"
                        delay="À tout moment"
                        text="Un parcours personnalisé et bienveillant vous attend pour découvrir la foi à votre rythme."
                    />
                </div>
            </section>

            {/* SECTION 3 : LE CONTACT (PHOTO DE CHRISTIAN) */}
            <section className="bg-church-900 text-white p-8 md:p-12 rounded-[4rem] shadow-2xl relative overflow-hidden">
               <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                  <div className="w-40 h-40 rounded-3xl overflow-hidden shadow-xl border-4 border-white/10 shrink-0">
                    <img src="/christian.jpg" alt="Christian Van Robaeys" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow space-y-4 text-center md:text-left">
                    <div>
                        <h4 className="text-2xl font-serif font-bold">Christian Van Robaeys</h4>
                        <p className="text-blue-300 font-bold uppercase text-xs tracking-widest mt-1">Diacre responsable</p>
                    </div>
                    <p className="text-slate-300 leading-relaxed italic">
                        « Je prendrai rendez-vous pour accueillir votre demande et vous indiquer les modalités pratiques pour le lieu et la date. »
                    </p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                        <a href="tel:0477690120" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-5 py-2 rounded-xl transition-all font-bold">
                            <Phone className="h-4 w-4" /> 0477 / 69.01.20
                        </a>
                        <a href="mailto:cvrdia@outlook.be" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-5 py-2 rounded-xl transition-all font-bold">
                            <Mail className="h-4 w-4" /> cvrdia@outlook.be
                        </a>
                    </div>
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

// COMPOSANT INTERNE POUR LES CARTES PAR ÂGE
function AgeCard({ icon, title, delay, text }) {
    return (
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group flex flex-col h-full">
            <div className="bg-slate-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {icon}
            </div>
            <h4 className="text-xl font-bold text-church-900 mb-2">{title}</h4>
            <div className="bg-amber-50 text-amber-700 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full w-fit mb-4">
                {delay}
            </div>
            <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                {text}
            </p>
        </div>
    )
}