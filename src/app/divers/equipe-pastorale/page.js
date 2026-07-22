"use client"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Users, Phone, Mail, Download, Printer } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function EquipePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pb-24">
        
        {/* HERO SECTION */}
        <section className="bg-church-900 py-20 text-center text-white">
          <div className="container mx-auto px-4">
            <Users className="h-12 w-12 text-blue-200 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">
              Contacts & Équipe Pastorale
            </h1>
            <p className="text-church-100 text-lg max-w-2xl mx-auto italic">
              "À votre service dans l'Unité Pastorale des Sarments Forestois"
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 -mt-10">
          <div className="max-w-5xl mx-auto">
            
            {/* ACTIONS RAPIDES (UX Senior : Imprimer/Télécharger) */}
            <div className="flex justify-end gap-3 mb-6">
                <Button variant="outline" className="rounded-full bg-white border-slate-200 text-slate-600 hover:text-church-800 shadow-sm font-bold text-xs uppercase tracking-widest px-6" onClick={() => window.print()}>
                    <Printer className="mr-2 h-4 w-4" /> Imprimer
                </Button>
            </div>

            {/* LE DOCUMENT / PHOTO PRINCIPALE */}
            <section className="bg-white p-4 md:p-8 rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden group">
              <div className="relative rounded-2xl overflow-hidden border-4 border-slate-50 transition-all duration-500 group-hover:border-church-100">
                {/* Remplace 'equipe_doc.jpg' par le nom de ton fichier dans /public */}
                <img 
                  src="/docpasto.jpg" 
                  alt="Document Contacts et Équipe Pastorale" 
                  className="w-full h-auto"
                />
              </div>
            </section>

            {/* INFOS COMPLÉMENTAIRES SOUS L'IMAGE */}
            <div className="mt-16 grid md:grid-cols-2 gap-8 px-4">
                <ContactInfo 
                    icon={<Phone />} 
                    title="Secrétariat" 
                    value="02 344 41 17" 
                    href="tel:023444117"
                />
                <ContactInfo 
                    icon={<Mail />} 
                    title="Email" 
                    value="secr.upsf@gmail.com" 
                    href="mailto:secr.upsf@gmail.com"
                />

            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

function ContactInfo({ icon, title, value, href }) {
    return (
        <a href={href} className="flex flex-col items-center text-center p-6 bg-white rounded-3xl border border-slate-100 hover:border-church-200 transition-all hover:shadow-lg group">
            <div className="bg-church-50 p-4 rounded-2xl text-church-600 mb-4 group-hover:bg-church-800 group-hover:text-white transition-colors">
                {icon}
            </div>
            <h4 className="font-bold text-slate-400 text-xs uppercase tracking-widest mb-1">{title}</h4>
            <p className="font-serif font-bold text-church-900 text-lg truncate w-full">{value}</p>
        </a>
    )
}
