"use client"
import React, { useRef, useState } from 'react'
import { supabase } from "@/lib/supabase"
import { submitContact } from "@/lib/contact-request.mjs"
import { toast } from "sonner" // On utilise sonner ici
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Clock, Phone, Send } from "lucide-react"

const Contact = () => {
  const [loading, setLoading] = useState(false)
  const submitting = useRef(false)
  const [feedback, setFeedback] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    if (submitting.current) return
    submitting.current = true
    const form = e.currentTarget
    setLoading(true)
    setFeedback(null)

    const formData = new FormData(e.target)
    const data = {
      nom: formData.get('nom'),
      email: formData.get('email'),
      message: formData.get('message'),
    }

    try {
      await submitContact(supabase, data)
      const message = "Votre message a bien été enregistré pour le secrétariat."
      setFeedback({success:true,message})
      toast.success(message)
      form.reset()
    } catch {
      const message = "L’enregistrement n’a pas pu être confirmé. Vos réponses sont conservées. En cas d’interruption, vérifiez auprès du secrétariat avant de renvoyer le message."
      setFeedback({success:false,message})
      toast.error("L’enregistrement du message n’est pas confirmé.")
    } finally {
      submitting.current = false
      setLoading(false)
    }
  }

  return (
    <section className="py-24 bg-white" id="contact">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Infos de contact (à gauche) */}
          <div className="space-y-8">
            <h2 className="text-4xl font-serif font-bold text-church-800">Nous Contacter</h2>
            <p className="text-lg text-slate-600">
              Besoin d'un renseignement ? Notre équipe est là pour vous accompagner.
            </p>
            {/* ... tes icônes MapPin, Phone, etc ... */}
          </div>

          {/* Formulaire (à droite) */}
          <div className="bg-slate-50 p-8 md:p-10 rounded-[2rem] border border-slate-100 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-church-800">Nom Complet</label>
                  <Input name="nom" required placeholder="Jean Dupont" className="bg-white rounded-xl h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-church-800">Email</label>
                  <Input name="email" type="email" required placeholder="jean@exemple.com" className="bg-white rounded-xl h-12" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-church-800">Votre Message</label>
                <Textarea name="message" required placeholder="Comment pouvons-nous vous aider ?" className="bg-white rounded-2xl min-h-[150px]" />
              </div>
              {feedback && <p role={feedback.success ? 'status' : 'alert'} className={`rounded-xl border p-4 ${feedback.success ? 'border-green-200 bg-green-50 text-green-900' : 'border-red-200 bg-red-50 text-red-900'}`}>{feedback.message}</p>}
              <Button 
                type="submit" 
                disabled={loading}
                className="w-full bg-church-800 hover:bg-church-700 text-white font-bold h-14 rounded-xl text-lg transition-all"
              >
                {loading ? "Envoi en cours..." : "Envoyer le message"}
                <Send className="ml-2 h-5 w-5" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
