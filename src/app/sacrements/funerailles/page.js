import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Cross, Phone, Heart, Users, ChevronRight, Info } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Funérailles",
  description: "Accompagnement dans le deuil à Forest : organiser des funérailles religieuses, démarches et soutien.",
}

export default function FuneraillesInfoPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fafafa] pb-24">
        
        {/* HERO SECTION - Très sobre et apaisante */}
        <section className="relative h-[40vh] bg-slate-900 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1544591918-af9c1e4c752c?q=80&w=2000')] bg-cover bg-center"></div>
          <div className="container relative z-10 px-4 text-center text-white">
            <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tight">
              Accompagnement <br className="md:hidden" /> dans le deuil
            </h1>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-[-40px] relative z-20">
          <div className="max-w-4xl mx-auto space-y-12">
            
            {/* MESSAGE D'ACCUEIL ET DE SOUTIEN */}
            <section className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-slate-50 text-center">
              <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-8">
                <Heart className="h-8 w-8 text-rose-400" />
              </div>
              <h2 className="text-2xl md:text-3xl font-serif italic text-church-800 leading-relaxed mb-8">
                « Lors de la mort d’un proche, nous souhaitons l’entourer de notre affection et apporter le plus grand soin à la célébration. »
              </h2>
              <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
                L'équipe pastorale vous accompagne dans cette épreuve. Le prêtre ou le diacre qui préside la célébration rencontre toujours les familles pour préparer ce dernier hommage dans la dignité et la foi.
              </p>
            </section>

            {/* ÉTAPE PRATIQUE - LA PRIORITÉ (UX) */}
            <section className="bg-church-900 text-white p-8 md:p-16 rounded-[4rem] shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="bg-white/10 p-4 rounded-2xl">
                    <Info className="h-8 w-8 text-church-100" />
                  </div>
                  <h3 className="text-3xl font-serif font-bold">La démarche à suivre</h3>
                </div>

                <div className="grid md:grid-cols-1 gap-8">
                  <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
                    <p className="text-xl leading-relaxed mb-6 font-medium">
                      Pratiquement, <span className="text-amber-300 font-bold underline decoration-amber-300/30 underline-offset-8">adressez-vous d’abord à l’entreprise des pompes funèbres.</span>
                    </p>
                    <p className="text-church-100/80 leading-relaxed">
                      Leur mission est de coordonner tous les aspects pratiques des obsèques (pompes funèbres, église, cimetière ou crématorium...). 
                    </p>
                    <div className="mt-8 flex items-start gap-4 bg-white/10 p-6 rounded-2xl">
                        <Users className="h-6 w-6 text-amber-300 shrink-0 mt-1" />
                        <p className="text-sm font-medium">
                            L’entreprise de pompes funèbres nous communiquera vos coordonnées, et nous prendrons contact avec vous immédiatement pour organiser la rencontre.
                        </p>
                    </div>

                    <div className="mt-4 flex items-start gap-4 bg-white/10 p-6 rounded-2xl">
                        <Info className="h-6 w-6 text-amber-300 shrink-0 mt-1" />
                        <p className="text-sm font-medium">
                            Les funérailles sont célébrées tous les jours, sauf le lundi et le samedi — sauf cas pastoral particulier.
                        </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* CONTACTS RAPIDES SI BESOIN */}
            <section className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col items-center text-center group hover:shadow-md transition-all">
                    <div className="bg-slate-50 p-4 rounded-2xl mb-6 group-hover:bg-church-800 group-hover:text-white transition-colors">
                        <Phone className="h-6 w-6" />
                    </div>
                    <h4 className="text-xl font-bold text-church-800 mb-2">Un doute ? Un besoin ?</h4>
                    <p className="text-slate-400 text-sm mb-6">Contactez notre secrétariat central pour toute question urgente.</p>
                    <a href="tel:023444117" className="font-serif font-bold text-2xl text-church-900 hover:text-church-600 transition-colors">
                        02 / 344 41 17
                    </a>
                </div>

                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col items-center text-center group hover:shadow-md transition-all">
                    <div className="bg-slate-50 p-4 rounded-2xl mb-6 group-hover:bg-church-800 group-hover:text-white transition-colors">
                        <Cross className="h-6 w-6" />
                    </div>
                    <h4 className="text-xl font-bold text-church-800 mb-2">Le Carnet de Deuil</h4>
                    <p className="text-slate-400 text-sm mb-6">Consulter les dates et lieux des funérailles à venir dans l'Unité.</p>
                    <Button variant="outline" asChild className="rounded-xl px-8 border-church-200 text-church-800 font-bold">
                        <a href="/vie-unite/funerailles">Voir les annonces</a>
                    </Button>
                </div>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}