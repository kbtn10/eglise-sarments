import React from 'react'
import { Button } from "@/components/ui/button"
import { Clock, MapPin } from "lucide-react"
import Link from 'next/link'

const Hero = () => {
  return (
    <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden bg-church-900">
      {/* Image de fond */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1438032005730-c779502df39b?q=80&w=2000')", 
        }}
      >
        {/* Overlay plus sombre pour faire ressortir le texte blanc (Crucial pour les seniors) */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"></div>
      </div>

      {/* Contenu */}
      <div className="container relative z-10 mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight tracking-tight text-white drop-shadow-md">
          Bienvenue dans notre <br /> 
          <span className="text-church-100">Communauté</span>
        </h1>
        
        <p className="mt-8 text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-medium drop-shadow-sm">
          Un lieu de foi, d'espoir et d'amour pour tous au sein de l'Unité Pastorale des Sarments Forestois.
        </p>
        
        <div className="mt-12 flex flex-col sm:flex-row gap-5 justify-center">
  <Link href="/vie-unite/messes">
    <Button size="lg" className="bg-white text-church-900 hover:bg-church-50 rounded-full px-10 text-lg font-bold h-16 shadow-xl transition-all">
      <Clock className="mr-2 h-6 w-6" />
      Horaires des Messes
    </Button>
  </Link>
  
  <Link href="/#paroisses">
    <Button size="lg" variant="outline" className="bg-black/20 border-2 border-white text-white hover:bg-white hover:text-church-900 rounded-full px-10 text-lg font-semibold h-16 backdrop-blur-md">
      <MapPin className="mr-2 h-6 w-6" />
      Nos 5 Paroisses
    </Button>
  </Link>
</div>
      </div>
    </section>
  )
}

export default Hero