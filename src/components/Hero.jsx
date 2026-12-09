import React from 'react'
import { Button } from "@/components/ui/button"
import { ArrowRight, Clock, FileText, MapPin } from "lucide-react"
import Link from 'next/link'

const Hero = () => {
  return (
    <section className="relative min-h-[85svh] w-full flex items-center justify-center overflow-hidden bg-church-900">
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
      <div className="container relative z-10 mx-auto px-4 py-12 md:py-16 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold leading-tight tracking-tight text-white drop-shadow-md">
          Bienvenue dans notre <br /> 
          <span className="text-church-100">Communauté</span>
        </h1>
        
        <p className="mt-6 md:mt-8 text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-medium drop-shadow-sm">
          Un lieu de foi, d'espoir et d'amour pour tous au sein de l'Unité Pastorale des Sarments Forestois.
        </p>
        
        <div className="mt-8 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
          <Button asChild size="lg" className="bg-white text-church-900 hover:bg-church-50 rounded-full px-7 sm:px-10 text-base sm:text-lg font-bold h-14 sm:h-16 shadow-xl transition-all">
            <Link href="/vie-unite/messes">
              <Clock aria-hidden="true" className="mr-2 size-6" />
              Horaires des Messes
            </Link>
          </Button>

          <Button asChild size="lg" variant="outline" className="bg-black/20 border-2 border-white text-white hover:bg-white hover:text-church-900 rounded-full px-7 sm:px-10 text-base sm:text-lg font-semibold h-14 sm:h-16 backdrop-blur-md">
            <Link href="/#paroisses">
              <MapPin aria-hidden="true" className="mr-2 size-6" />
              Nos 5 Paroisses
            </Link>
          </Button>
        </div>

        <Link
          href="/divers/demande-certificat"
          className="mt-5 sm:mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/60 bg-black/30 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-church-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <FileText aria-hidden="true" className="size-4 shrink-0" />
          Demander un certificat
          <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
        </Link>
      </div>
    </section>
  )
}

export default Hero
