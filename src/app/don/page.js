import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Heart, Landmark, QrCode } from "lucide-react"

export const metadata = {
  title: "Faire un don",
  description: "Soutenez l'unité pastorale des Sarments Forestois : dons en ligne, virement et informations pratiques.",
}

export default function DonPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <Heart className="h-16 w-16 text-red-500 mx-auto mb-6" />
          <h1 className="text-5xl font-serif font-bold text-church-800 mb-6">Soutenir notre Unité</h1>
          <p className="text-xl text-slate-600 mb-12">Votre générosité permet à nos 5 paroisses de vivre, d'entretenir nos églises et d'aider les plus démunis de Forest.</p>

          <div className="grid md:grid-cols-2 gap-8 text-left">
            {/* Virement */}
            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
              <Landmark className="h-10 w-10 text-church-600 mb-4" />
              <h2 className="text-2xl font-bold mb-4">Virement Bancaire</h2>
              <p className="text-slate-500 mb-6">Utilisez notre compte officiel pour vos dons ou denier de l'église :</p>
              <div className="bg-slate-50 p-4 rounded-xl font-mono text-church-800 font-bold break-all">
                BE12 3456 7890 1234
              </div>
              <p className="mt-4 text-sm text-slate-400">Communication : Don Paroisse [Nom]</p>
            </div>

            {/* QR Code */}
            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col items-center">
              <QrCode className="h-10 w-10 text-church-600 mb-4" />
              <h2 className="text-2xl font-bold mb-4">Don Rapide</h2>
              <div className="w-48 h-48 bg-slate-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-200">
                <span className="text-xs text-slate-400 text-center px-4">Insérez ici votre QR Code Payconiq / Bancaire</span>
              </div>
              <p className="mt-6 text-sm text-slate-500 text-center italic">Scannez ce code avec votre application bancaire.</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}