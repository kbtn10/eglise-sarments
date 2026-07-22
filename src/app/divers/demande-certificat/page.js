"use client"
import { useState } from "react"
import { supabase } from "@/lib/supabase"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { FileText, User, MapPin, Church, Send, Phone, Mail } from "lucide-react"

export default function DemandeCertificatPage() {
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.target)
    
    const data = Object.fromEntries(formData.entries())

    const { error } = await supabase.from('demandes_certificat').insert([data])

    if (error) {
      toast.error("Erreur lors de l'envoi")
    } else {
      toast.success("Demande envoyée avec succès !")
      e.target.reset()
    }
    setLoading(false)
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pb-20">
        <section className="bg-church-900 py-20 text-center text-white">
          <FileText className="h-12 w-12 mx-auto mb-4 text-blue-200" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold">Demande de certificat de baptême</h1>
        </section>

        <div className="container mx-auto px-4 -mt-10">
          <section className="max-w-3xl mx-auto mb-8 bg-blue-50 p-7 md:p-8 rounded-[2.5rem] border border-blue-100 shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="bg-white p-4 rounded-2xl text-church-700 shadow-sm w-fit">
                <User className="h-7 w-7" />
              </div>
              <div className="flex-grow space-y-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-600">Responsable des certificats</p>
                  <h2 className="text-2xl font-serif font-bold text-church-900">Nadine Van Robaeys</h2>
                </div>
                <p className="text-sm text-slate-600">
                  Le formulaire ci-dessous permet de transmettre directement votre demande au secrétariat. Pour toute question, Nadine peut être contactée via les coordonnées générales de l’Unité pastorale.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <a href="tel:023444117" className="inline-flex items-center gap-2 text-church-800 font-bold hover:text-blue-700 transition-colors">
                    <Phone className="h-4 w-4" /> 02 344 41 17
                  </a>
                  <a href="mailto:secr.upsf@gmail.com" className="inline-flex items-center gap-2 text-church-800 font-bold hover:text-blue-700 transition-colors break-all">
                    <Mail className="h-4 w-4" /> secr.upsf@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </section>

          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-8">
            
            {/* BLOC 1 : IDENTITÉ */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
              <h2 className="text-xl font-bold text-church-800 mb-6 flex items-center gap-2">
                <User className="h-5 w-5" /> Renseignements personnels
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input name="nom" placeholder="Nom du demandeur *" required className="h-12 rounded-xl" />
                <Input name="prenom" placeholder="Prénom du demandeur *" required className="h-12 rounded-xl" />
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 ml-2">DATE DE NAISSANCE *</label>
                  <Input name="date_naissance" type="date" required className="h-12 rounded-xl" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 ml-2">TÉLÉPHONE / GSM *</label>
                  <Input name="telephone" type="tel" required className="h-12 rounded-xl" />
                </div>
                <Input name="email" type="email" placeholder="Email *" required className="h-12 rounded-xl md:col-span-2" />
                <Input name="nom_pere" placeholder="Nom et prénom du père *" required className="h-12 rounded-xl" />
                <Input name="nom_mere" placeholder="Nom et prénom de la mère *" required className="h-12 rounded-xl" />
              </div>
            </div>

            {/* BLOC 2 : ENVOI */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
              <h2 className="text-xl font-bold text-church-800 mb-6 flex items-center gap-2">
                <MapPin className="h-5 w-5" /> Adresse d'envoi du certificat
              </h2>
              <Textarea name="adresse_envoi" placeholder="Rue, n°, CP et localité *" required className="rounded-2xl min-h-[100px]" />
            </div>

            {/* BLOC 3 : INFOS BAPTÊME */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
              <h2 className="text-xl font-bold text-church-800 mb-6 flex items-center gap-2">
                <Church className="h-5 w-5" /> Renseignements sur le baptême
              </h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 ml-2">DATE DU BAPTÊME (Approximative)</label>
                    <Input name="date_bapteme" type="date" className="h-12 rounded-xl" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 ml-2">ÉGLISE DU BAPTÊME *</label>
                    <select name="eglise_bapteme" required className="w-full h-12 rounded-xl border border-slate-200 px-3 text-sm focus:ring-2 focus:ring-church-600 outline-none">
                        <option value="">Sélectionnez une église...</option>
                        <option>Eglise Saint-Denis (Forest)</option>
                        <option>Eglise Saint-Augustin (Forest)</option>
                        <option>Eglise Saint-Pie X (Forest)</option>
                        <option>Eglise Sainte-Marie, Mère de Dieu (Bruxelles)</option>
                        <option>Eglise Saint-Curé d'Ars (Bruxelles)</option>
                    </select>
                  </div>
                </div>
                <Input name="adresse_moment_bapteme" placeholder="Votre adresse AU MOMENT DU BAPTÊME *" required className="h-12 rounded-xl" />
                
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 ml-2">CERTIFICAT EN VUE DE... *</label>
                  <select name="motif" required className="w-full h-12 rounded-xl border border-slate-200 px-3 text-sm outline-none">
                      <option value="">Choisissez le motif...</option>
                      <option>Un mariage religieux</option>
                      <option>La confirmation</option>
                      <option>Devenir parrain/marraine de baptême</option>
                      <option>Devenir parrain/marraine de 1ère communion</option>
                      <option>Devenir parrain/marraine de confirmation</option>
                  </select>
                </div>

                <Textarea name="remarques" placeholder="Remarques éventuelles" className="rounded-2xl" />
              </div>
            </div>

            <Button type="submit" disabled={loading} className="w-full bg-church-800 text-white! h-16 rounded-[2rem] font-bold text-xl shadow-2xl hover:scale-[1.02] transition-all">
                {loading ? "Envoi en cours..." : "Envoyer ma demande de certificat"}
                <Send className="ml-2 h-6 w-6" />
            </Button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  )
}
