import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { HelpCircle, Landmark, HeartHandshake, CircleDollarSign, Lightbulb, Info, ChevronRight, Coins } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Combien ça coûte ?",
  description: "Offrandes et participations aux frais pour les sacrements et célébrations à Forest : la transparence sur les montants.",
}



export default function CombienCaCoutePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fafafa] pb-24">
        
        {/* HERO SECTION */}
        <section className="relative h-[40vh] bg-church-800 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"></div>
          <div className="container relative z-10 px-4 text-center text-white">
            <HelpCircle className="h-12 w-12 text-amber-300 mx-auto mb-6" />
            <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tight">
              Alors l'Église, <br /> c'est pas gratuit ?
            </h1>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-[-40px] relative z-20">
          <div className="max-w-4xl mx-auto space-y-12">
            
            {/* RÉPONSE BRUXELLOISE (Style Citation) */}
            <section className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-slate-50 text-center">
              <p className="text-2xl md:text-3xl font-serif italic text-church-800 leading-relaxed mb-6">
                « En bon bruxellois, on aurait envie de répondre : <br /> 
                <span className="text-amber-600 font-bold">Oui peut-être ! Non, sans doute ?</span> »
              </p>
              <div className="h-1 w-20 bg-church-100 mx-auto"></div>
            </section>

            {/* LE OUI ET LE NON (Contraste visuel) */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-emerald-50 p-10 rounded-[3rem] border border-emerald-100">
                <h2 className="text-3xl font-serif font-bold text-emerald-800 mb-6">Oui, c'est gratuit.</h2>
                <p className="text-emerald-900/70 leading-relaxed text-lg">
                  Comme l’amour de Dieu se donne gratuitement. Jamais on ne vous refusera l’entrée ou un service pour des raisons financières : la foi est là pour être partagée, gratuitement, à tous.
                </p>
              </div>
              <div className="bg-rose-50 p-10 rounded-[3rem] border border-rose-100">
                <h2 className="text-3xl font-serif font-bold text-rose-800 mb-6">Et non...</h2>
                <p className="text-rose-900/70 leading-relaxed text-lg">
                  L’intervention des pouvoirs publics est limitée : elle couvre le salaire des prêtres et certains entretiens de bâtiments. Tout le reste est à charge de la communauté.
                </p>
              </div>
            </div>

            {/* OÙ VA VOTRE ARGENT ? */}
            <section className="bg-white p-10 md:p-16 rounded-[4rem] shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-8">
                <Lightbulb className="h-8 w-8 text-amber-500" />
                <h2 className="text-3xl font-serif font-bold text-church-800">Les frais sont nombreux</h2>
              </div>
              <p className="text-slate-600 text-lg mb-8">
                Entretien des bâtiments paroissiaux, secrétariat, assurances, frais d’animation de la catéchèse, actions de solidarité, mensuel de l’unité...
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ExpenseItem text="Assurances des biens et personnes" />
                <ExpenseItem text="Chauffage et électricité des salles" />
                <ExpenseItem text="Matériel pédagogique (Caté)" />
                <ExpenseItem text="Actions caritatives locales" />
              </div>
            </section>

            {/* COMMENT NOUS AIDER ? */}
            <section className="space-y-8">
              <div className="text-center">
                <h2 className="text-4xl font-serif font-bold text-church-800">Comment nous aider ?</h2>
              </div>
              
              <div className="grid gap-6">
                <HelpMethod 
                  icon={<HeartHandshake className="text-red-500" />}
                  title="Par votre présence et votre temps"
                  description="C’est notre bien le plus précieux ! Vos coups de mains occasionnels ou réguliers font vivre l'unité."
                />
                <HelpMethod 
                  icon={<CircleDollarSign className="text-emerald-600" />}
                  title="Par votre participation aux frais"
                  description="Mariages et funérailles (250€ fixés par le diocèse), inscriptions catéchèse... (Gratuité toujours possible pour les situations difficiles)."
                />
                <HelpMethod 
                  icon={<Coins className="text-amber-500" />}
                  title="Par vos contributions hebdomadaires"
                  description="En songeant que quelques pièces représentent peu au regard des coûts réels de fonctionnement."
                />
              </div>
            </section>

            {/* BLOC IBAN FINAL */}
            <section className="bg-church-900 text-white p-10 md:p-16 rounded-[4rem] shadow-2xl relative overflow-hidden">
               <div className="relative z-10 text-center max-w-2xl mx-auto">
                  <Landmark className="h-12 w-12 text-amber-400 mx-auto mb-6" />
                  <h3 className="text-3xl font-serif font-bold mb-6">Soutenir la vie de l'Unité</h3>
                  <p className="text-church-100 mb-10 opacity-80">
                    Vous pouvez verser une contribution de soutien sur le compte officiel de notre ASBL :
                  </p>
                  
                  <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20">
                    <p className="text-amber-400 font-black uppercase tracking-widest text-xs mb-2">AOP Bruxelles-Sud asbl</p>
                    <p className="text-sm mb-4 font-medium italic text-church-200">Sarments Forestois</p>
                    <p className="text-2xl md:text-3xl font-mono font-bold tracking-tighter break-all">
                      BE58 3631 4268 1279
                    </p>
                  </div>
                  
                  <p className="mt-8 text-sm text-church-300 italic">Merci déjà pour votre générosité !</p>
               </div>
               <div className="absolute -bottom-10 -right-10 opacity-5">
                  <CircleDollarSign className="h-64 w-64" />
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
function ExpenseItem({ text }) {
  return (
    <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
      <ChevronRight className="h-4 w-4 text-church-400" />
      <span className="font-medium text-slate-700">{text}</span>
    </div>
  )
}

function HelpMethod({ icon, title, description }) {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col md:flex-row gap-6 items-center md:items-start group hover:shadow-md transition-shadow">
      <div className="bg-slate-50 p-4 rounded-2xl group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <h4 className="text-xl font-bold text-church-800 mb-2">{title}</h4>
        <p className="text-slate-500 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}