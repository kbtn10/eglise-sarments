import SectionNav from "@/components/SectionNav"
import { supabase } from "@/lib/supabase"
import Navbar from "@/components/Navbar"
import EditorialBanner from "@/components/EditorialBanner"

export const dynamic = 'force-dynamic'

import Footer from "@/components/Footer"
import { Cross } from "lucide-react"

export const metadata = {
  title: "Carnet de deuil",
  description: "Les annonces de funérailles de l'unité pastorale des Sarments Forestois à Forest.",
}

export default async function FuneraillesPage() {
  const { data: funs } = await supabase
    .from('funerailles')
    .select('*')
    .order('date_funerailles', { ascending: true })

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <SectionNav section="bereavement" current="notices" />
        <EditorialBanner
          image="/bannieres/carnet-deuil.webp"
          title="Carnet de Deuil"
          icon={Cross}
          focus="65% 55%"
        />
        <div className="container mx-auto max-w-3xl px-4 py-16 text-center">
          <div className="space-y-12">
            {funs?.map(f => (
              <div key={f.id} className="border-b border-slate-100 pb-12 last:border-0">
                <Cross className="h-6 w-6 text-slate-300 mx-auto mb-6" />
                <h2 className="text-3xl font-serif font-bold text-church-900 mb-2">{f.nom_defunt}</h2>
                <div className="text-lg text-slate-500 space-y-1">
                  <p>Les funérailles seront célébrées le {new Date(f.date_funerailles).toLocaleDateString('fr-BE', { timeZone: 'Europe/Brussels', weekday: 'long', day: 'numeric', month: 'long' })}</p>
                  <p className="font-bold text-church-800">à {f.heure} — Église {f.lieu}</p>
                </div>
              </div>
            ))}

            {(!funs || funs.length === 0) && (
              <p className="text-slate-400 italic">Aucune célébration prévue pour le moment.</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
