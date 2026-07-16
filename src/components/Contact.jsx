"use client"
import React, { useState } from 'react'
import { supabase } from "@/lib/supabase"
import { toast } from "sonner" // On utilise sonner ici
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Clock, Phone, Send } from "lucide-react"

const Contact = () => {
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.target)
    const data = {
      nom: formData.get('nom'),
      email: formData.get('email'),
      message: formData.get('message'),
    }

    const { error } = await supabase.from('messages').insert([data])

    setLoading(false)

    if (error) {
      toast.error("Erreur : impossible d'envoyer le message.")
      console.error(error)
    } else {
      toast.success("Message envoyé ! Le secrétariat vous répondra bientôt.")
      e.target.reset() // Vide le formulaire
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
              Besoin Test d'un renseignement ? Notre équipe est là pour vous accompagner.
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