import React from 'react'
import Link from 'next/link' // Import indispensable
import { MapPin, ArrowRight } from "lucide-react"

const PAROISSES_DATA = [
  { name: "Saint-Augustin", slug: "saint-augustin", address: "Place de l'Altitude Cent – 1190 Forest" },
  { name: "Saint-Denis", slug: "saint-denis", address: "Chaussée de Bruxelles, 26 – 1190 Forest" },
  { name: "Saint-Pie X", slug: "saint-pie-x", address: "Rue Roosendael, 121 – 1190 Forest" },
  { name: "Ste-Marie Mère de Dieu", slug: "sainte-marie-mere-de-dieu", address: "Rue du Melon, 37 – 1190 Forest" },
  { name: "Saint-Curé d'Ars", slug: "saint-cure-d-ars", address: "Avenue de Haveskercke, 25 – 1190 Forest" },
]

const Paroisses = () => {
  return (
    <section id="paroisses" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-church-800">Nos 5 Paroisses</h2>
          <div className="h-1 w-20 bg-church-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PAROISSES_DATA.map((paroisse, index) => (
            /* 1. On enveloppe TOUT dans un Link */
            <Link 
              href={`/paroisses/${paroisse.slug}`} 
              key={index}
              className="group block" // group permet d'animer les enfants au survol
            >
              <div className="h-full p-8 rounded-3xl border border-slate-100 bg-slate-50 transition-all duration-300 shadow-sm hover:shadow-xl hover:bg-white hover:border-church-200">
                <div className="bg-church-100 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-church-800 transition-colors">
                  <MapPin className="text-church-800 h-6 w-6 group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-2xl font-serif font-bold text-church-800 mb-3">
                  {paroisse.name}
                </h3>
                
                <p className="text-slate-500 mb-6 leading-relaxed">
                  {paroisse.address}
                </p>
                
                <div className="flex items-center font-bold text-church-800 text-sm">
                  Voir les infos 
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-2" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Paroisses