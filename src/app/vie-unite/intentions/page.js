"use client"
import { useState, useEffect, useRef } from "react"
import { supabase } from "@/lib/supabase"
import { submitIntention } from "@/lib/intention-request.mjs"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Heart, MessageSquareQuote } from "lucide-react"

export default function IntentionsPage() {
  const [intentions, setIntentions] = useState([])
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const submitting = useRef(false)

  useEffect(() => { fetchIntentions() }, [])

  const fetchIntentions = async () => {
    const { data } = await supabase
      .from('intentions')
      .select('*')
      .eq('is_approved', true) // Uniquement les validées par le secrétaire
      .order('created_at', { ascending: false })
    setIntentions(data || [])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submitting.current) return
    const form = e.currentTarget
    submitting.current = true
    setLoading(true)
    setFeedback(null)
    try {
      await submitIntention(supabase, new FormData(form))
      form.reset()
      setFeedback({ success: true, message: "Votre intention a été reçue. Elle sera visible après validation." })
    } catch (error) {
      setFeedback({
        success: false,
        message: error?.message === 'INTENTION_EMPTY'
          ? "Écrivez une intention avant de l’envoyer."
          : "L’envoi de votre intention n’a pas pu être confirmé. Votre texte est toujours dans le formulaire.",
      })
    } finally {
      submitting.current = false
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <Heart className="h-12 w-12 text-red-400 mx-auto mb-4" />
            <h1 className="text-5xl font-serif font-bold text-church-800">Mur des Intentions</h1>
            <p className="text-slate-500 mt-4 text-lg">Confiez vos intentions de prière à la communauté.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Formulaire de soumission */}
            <div className="lg:col-span-1">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm sticky top-28 border border-slate-100">
                <h2 className="text-xl font-bold text-church-800 mb-6">Déposer une intention</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input name="prenom" placeholder="Votre prénom (optionnel)" aria-label="Votre prénom (optionnel)" className="rounded-xl" />
                  <Textarea name="texte" placeholder="Votre intention..." aria-label="Votre intention" required className="rounded-2xl min-h-[120px]" />
                  {feedback && (
                    <p role={feedback.success ? "status" : "alert"} className={feedback.success ? "text-sm text-green-800" : "text-sm text-red-800"}>
                      {feedback.message}
                    </p>
                  )}
                  <Button type="submit" disabled={loading} className="w-full bg-church-800 text-white rounded-xl h-12">
                    {loading ? "Envoi..." : "Confier mon intention"}
                  </Button>
                </form>
              </div>
            </div>

            {/* Liste des intentions approuvées */}
            <div className="lg:col-span-2 space-y-6">
              {intentions.map(int => (
                <div key={int.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-50 relative overflow-hidden group">
                  <MessageSquareQuote className="absolute -right-4 -top-4 h-24 w-24 text-slate-50 opacity-10 group-hover:scale-110 transition-transform" />
                  <p className="text-xl text-church-800 font-serif leading-relaxed italic mb-4">
                    "{int.texte}"
                  </p>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                    Par {int.prenom} • {new Date(int.created_at).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
