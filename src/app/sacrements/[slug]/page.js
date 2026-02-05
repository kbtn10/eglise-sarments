import React from 'react'
import { SACREMENTS_DATA } from "@/data/sacrements-data"
import { notFound } from "next/navigation"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Mail, Phone, BookOpen, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default async function SacrementPage({ params }) {
  const { slug } = await params
  const data = SACREMENTS_DATA[slug]

  if (!data) return notFound()

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fafafa]">
        {/* HERO SECTION */}
        <div className="relative h-[45vh] bg-church-900 overflow-hidden">
          <img src={data.image} alt={data.title} className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <span className="text-church-100 font-bold tracking-[0.2em] uppercase text-sm mb-4">Sacrement</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white drop-shadow-lg">
              {data.title}
            </h1>
            <p className="mt-4 text-xl text-white/80 max-w-2xl font-light italic">
              "{data.subtitle}"
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* CONTENU PRINCIPAL */}
            <div className="lg:col-span-8 space-y-12">
              <section className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
                <p className="text-xl text-slate-600 leading-relaxed font-medium mb-12">
                  {data.description}
                </p>

                <div className="space-y-12">
                  {data.sections.map((section, i) => (
                    <div key={i} className="border-l-4 border-church-600 pl-8 py-2">
                      <h3 className="text-2xl font-serif font-bold text-church-800 mb-4">{section.title}</h3>
                      <p className="text-lg text-slate-500 leading-relaxed whitespace-pre-line">
                        {section.content}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* BLOC INFO SENIOR - TRÈS LISIBLE */}
              <div className="bg-church-50 p-8 rounded-3xl flex items-center gap-6 border border-church-100">
                <div className="bg-church-800 text-white p-4 rounded-2xl shadow-lg">
                  <BookOpen className="h-8 w-8" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-church-800">Besoin d'un document ?</h4>
                  <p className="text-slate-600">Pour toute demande d'extrait de baptême ou certificat de confirmation.</p>
                </div>
                <Button className="ml-auto bg-church-800 text-white rounded-xl hidden md:flex">
                  Faire la demande
                </Button>
              </div>
            </div>

            {/* SIDEBAR CONTACT & ACTIONS */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 space-y-8">
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
                  <h3 className="text-xl font-bold text-church-800 mb-6">Personne de contact</h3>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-slate-50 p-3 rounded-full"><Phone className="h-5 w-5 text-church-600" /></div>
                      <div>
                        <p className="text-xs text-slate-400 font-bold uppercase">Téléphone</p>
                        <p className="font-bold text-church-800">{data.contact.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="bg-slate-50 p-3 rounded-full"><Mail className="h-5 w-5 text-church-600" /></div>
                      <div>
                        <p className="text-xs text-slate-400 font-bold uppercase">Email</p>
                        <p className="font-bold text-church-800 text-sm">{data.contact.email}</p>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full mt-8 bg-church-800 h-14 rounded-2xl">
                    Envoyer un message
                  </Button>
                </div>

                <div className="px-4">
                  <h4 className="font-bold text-church-800 mb-4">Autres sacrements</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2 text-slate-500 hover:text-church-600 cursor-pointer">
                      <CheckCircle2 className="h-4 w-4 text-church-400" /> Mariage
                    </li>
                    <li className="flex items-center gap-2 text-slate-500 hover:text-church-600 cursor-pointer">
                      <CheckCircle2 className="h-4 w-4 text-church-400" /> Confirmation
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}