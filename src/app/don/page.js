import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import EditorialBanner from "@/components/EditorialBanner"
import { Heart, Landmark } from "lucide-react"

export const metadata = {
  title: "Faire un don",
  description: "Soutenez l'unité pastorale des Sarments Forestois par virement bancaire.",
}

export default function DonPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <EditorialBanner
          image="/bannieres/don.webp"
          title="Soutenir notre Unité"
          description="Votre générosité permet à nos 5 paroisses de vivre, d'entretenir nos églises et de soutenir les personnes qui en ont besoin."
          icon={Heart}
          focus="65% 54%"
        />
        <div className="container mx-auto max-w-4xl px-4 py-16 text-center">
          <div className="max-w-2xl mx-auto text-left">
            {/* Virement */}
            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
              <Landmark className="h-10 w-10 text-church-600 mb-4" />
              <h2 className="text-2xl font-bold mb-4">Virement Bancaire</h2>
              <p className="text-slate-500 mb-6">Utilisez notre compte officiel pour vos dons ou denier de l'église :</p>
              <p className="text-sm font-bold text-church-700 mb-3">AOP Bruxelles-Sud asbl — Sarments Forestois</p>
              <div className="bg-slate-50 p-4 rounded-xl font-mono text-church-800 font-bold break-all">
                BE58 3631 4268 1279
              </div>
              <p className="mt-4 text-sm text-slate-400">Communication : Don Paroisse [Nom]</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
