import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Sparkles, BookOpen, Users, Info, Phone, Mail, ChevronRight, GraduationCap, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata = {
  title: "Confirmation et communion",
  description: "Préparer la première communion et la confirmation à Forest : parcours, inscriptions et contacts.",
}

export default function ConfirmationCommunionPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fafafa] pb-24 text-slate-900">
        
        {/* HERO SECTION */}
        <section className="relative h-[45vh] bg-church-900 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?q=80&w=2000')] bg-cover bg-center"></div>
          <div className="container relative z-10 px-4 text-center text-white">
            <Flame className="h-12 w-12 text-amber-300 mx-auto mb-6 opacity-90" />
            <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tight">
              Confirmation & <br className="md:hidden" /> Première Communion
            </h1>
            <p className="mt-4 text-xl opacity-90 font-medium">
              La préparation aux sacrements de l'initiation chrétienne : baptême, confirmation, communion
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-[-40px] relative z-20">
          <div className="max-w-5xl mx-auto space-y-16">
            
            {/* SECTION 1 : POUR LES ENFANTS */}
            <section className="bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl border border-slate-100">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <span className="bg-church-50 text-church-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest inline-block">
                    Parcours Enfance
                  </span>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-church-800 leading-tight">
                    Une étape importante <br /> dès la 3ème primaire
                  </h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    La préparation à la Confirmation et à la Première Communion est proposée aux enfants au sein de notre Unité Pastorale. C'est un cheminement de découverte et de fête au cœur de la communauté.
                  </p>
                  
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
                    <p className="font-bold text-church-900 flex items-center gap-2">
                        <Info className="h-5 w-5 text-amber-500" /> Séances d'information
                    </p>
                    <p className="text-slate-600 text-sm">
                        Une réunion d'information pour les parents est organisée chaque année à la rentrée (septembre). Pour connaître les prochaines dates, n'hésitez pas à nous contacter.
                    </p>
                  </div>

                  <Button asChild className="bg-church-800 text-white rounded-2xl h-14 px-8 font-bold group">
                    <Link href="/catechese/catechese-enfants">
                      Voir la page Catéchèse <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
                <div className="bg-church-50 p-10 rounded-[3rem] border border-church-100 flex flex-col items-center justify-center text-center">
                    <div className="bg-white p-6 rounded-full shadow-lg mb-6">
                        <GraduationCap className="h-12 w-12 text-church-800" />
                    </div>
                    <h3 className="text-xl font-bold text-church-900 mb-2">Inscriptions</h3>
                    <p className="text-slate-500 text-sm mb-6">Les inscriptions se font généralement en début d'année scolaire via notre secrétariat.</p>
                    {/* <Button variant="outline" className="rounded-xl border-church-200 text-church-800 font-bold">
                        Demander le formulaire
                    </Button> */}
                </div>
              </div>
            </section>

            {/* SECTION 2 : POUR LES ADULTES (TRÈS ERGONOMIQUE) */}
            <section className="bg-church-900 text-white p-8 md:p-20 rounded-[4rem] shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-12 opacity-5">
                  <Sparkles className="h-64 w-64" />
               </div>
               <div className="relative z-10 grid lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-7 space-y-8">
                    <h3 className="text-3xl md:text-5xl font-serif font-bold text-amber-300 italic">
                        Et pour les adultes ?
                    </h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 text-church-100">
                            <div className="h-2 w-2 rounded-full bg-amber-400"></div>
                            <p>Parcours personnalisé et individuel possible</p>
                        </div>
                        <div className="flex items-center gap-4 text-church-100">
                            <div className="h-2 w-2 rounded-full bg-amber-400"></div>
                            <p>Accompagnement bienveillant en communauté</p>
                        </div>
                    </div>
                  </div>
                  <div className="lg:col-span-5 bg-white/10 backdrop-blur-md p-8 rounded-[3rem] border border-white/20 text-center">
                     <p className="text-lg font-serif italic mb-6">"Nous vous accueillons tel que vous êtes pour cheminer ensemble."</p>
                     <Button className="w-full bg-white text-church-900 hover:bg-amber-100 rounded-2xl h-14 font-bold">
                        <Link href="/catechese/catechumenat-adultes">
                                                En savoir plus sur le parcours adulte
                        </Link>
                     </Button>
                  </div>
               </div>
            </section>

            {/* SECTION 3 : LES CONTACTS */}
            <section className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-serif font-bold text-church-800">Vos interlocuteurs</h2>
                <p className="text-slate-400 mt-2">Pour toute question ou inscription</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="bg-white p-8 md:p-10 rounded-[3rem] shadow-xl border border-slate-100 text-center md:text-left space-y-4">
                    <div>
                        <h3 className="text-2xl font-serif font-bold text-church-900">Virginie Dusenge</h3>
                        <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Catéchèse</p>
                    </div>
                    <a href="mailto:dusvirg@gmail.com" className="flex items-center justify-center md:justify-start gap-3 text-church-800 font-bold hover:text-church-600 transition-colors">
                        <span className="bg-church-50 p-2 rounded-lg"><Mail className="h-4 w-4" /></span>
                        dusvirg@gmail.com
                    </a>
                </div>

                <div className="bg-white p-8 md:p-10 rounded-[3rem] shadow-xl border border-slate-100 text-center md:text-left space-y-4">
                    <div>
                        <h3 className="text-2xl font-serif font-bold text-church-900">Père Charles Claver</h3>
                        <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Catéchuménat</p>
                    </div>
                    <div className="flex flex-col gap-3">
                        <a href="tel:0492208143" className="flex items-center justify-center md:justify-start gap-3 text-church-800 font-bold hover:text-church-600 transition-colors">
                            <div className="bg-church-50 p-2 rounded-lg"><Phone className="h-4 w-4" /></div>
                            0492 / 20.81.43
                        </a>
                        <a href="mailto:claverndandu@yahoo.fr" className="flex items-center justify-center md:justify-start gap-3 text-church-800 font-bold hover:text-church-600 transition-colors">
                            <div className="bg-church-50 p-2 rounded-lg"><Mail className="h-4 w-4" /></div>
                            claverndandu@yahoo.fr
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
