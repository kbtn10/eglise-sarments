"use client"
import { secretariat, phoneHref } from "@/data/contacts.mjs"
import { useRef, useState } from "react"
import { supabase } from "@/lib/supabase"
import { submitCertificate } from "@/lib/certificate-request.mjs"
import Navbar from "@/components/Navbar"
import EditorialBanner from "@/components/EditorialBanner"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { FileText, User, MapPin, Church, Send, Phone, Mail } from "lucide-react"

export default function DemandeCertificatPage() {
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const submitting = useRef(false)
  const feedbackRef = useRef(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submitting.current) return
    const form = e.currentTarget
    submitting.current = true
    setLoading(true)
    setFeedback(null)

    try {
      await submitCertificate(supabase, new FormData(form))
      const message = "Votre demande de certificat a bien été enregistrée pour le secrétariat."
      setFeedback({ success: true, message })
      toast.success(message)
      form.reset()
    } catch (error) {
      // Do not log the form or the database's error details: they may contain
      // the applicant's personal information.
      console.error("Envoi du certificat non confirmé", {
        code: error?.code || "NETWORK_ERROR",
        status: error?.status,
      })
      const message = "Nous n’avons pas pu confirmer l’enregistrement de votre demande. Vos informations sont conservées ci-dessous. Contactez le secrétariat avant de réessayer si l’envoi a été interrompu."
      setFeedback({ success: false, message })
      toast.error("L’envoi de votre demande n’a pas été confirmé.")
    } finally {
      submitting.current = false
      setLoading(false)
      requestAnimationFrame(() => feedbackRef.current?.focus())
    }
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pb-20">
        <EditorialBanner
          image="/bannieres/demande-certificat.webp"
          title="Demande de certificat de baptême"
          icon={FileText}
          focus="66% 55%"
        />

        <div className="container relative mx-auto -mt-10 px-4">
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
                  <a href={phoneHref(secretariat.phone)} className="inline-flex items-center gap-2 text-church-800 font-bold hover:text-blue-700 transition-colors">
                    <Phone className="h-4 w-4" /> {secretariat.phone}
                  </a>
                  <a href={"mailto:" + secretariat.email} className="inline-flex items-center gap-2 text-church-800 font-bold hover:text-blue-700 transition-colors break-all">
                    <Mail className="h-4 w-4" /> {secretariat.email}
                  </a>
                </div>
              </div>
            </div>
          </section>

          <form onSubmit={handleSubmit} aria-busy={loading} className="max-w-3xl mx-auto space-y-8">
            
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
                    <label htmlFor="date-bapteme" className="text-[10px] font-bold text-slate-400 ml-2">DATE DU BAPTÊME (facultative, approximative)</label>
                    <Input id="date-bapteme" name="date_bapteme" type="date" aria-describedby="date-bapteme-help" className="h-12 rounded-xl" />
                    <p id="date-bapteme-help" className="text-sm text-slate-600">Laissez ce champ vide si vous ne connaissez pas la date.</p>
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

            {feedback && (
              <div
                ref={feedbackRef}
                tabIndex={-1}
                role={feedback.success ? "status" : "alert"}
                className={`rounded-2xl border p-6 focus:outline-2 focus:outline-church-600 ${feedback.success ? "border-green-200 bg-green-50 text-green-900" : "border-red-200 bg-red-50 text-red-900"}`}
              >
                <p className="font-semibold">{feedback.message}</p>
                {!feedback.success && (
                  <p className="mt-3">
                    <a href={"mailto:" + secretariat.email} className="underline">{secretariat.email}</a>
                    {" — "}<a href={phoneHref(secretariat.phone)} className="underline">{secretariat.phone}</a>
                  </p>
                )}
              </div>
            )}

            <Button type="submit" disabled={loading} className="w-full bg-church-800 text-white! h-auto min-h-16 whitespace-normal py-3 rounded-[2rem] font-bold text-base sm:text-xl shadow-2xl hover:scale-[1.02] transition-all">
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
