import React from 'react'
import { Button } from "@/components/ui/button"
import { Clock, MapPin } from "lucide-react"
import Link from 'next/link'
import { EditorialBannerBackdrop } from "@/components/EditorialBanner"

const Hero = () => {
  return (
    <section className="relative isolate flex min-h-[67svh] w-full items-center justify-center overflow-hidden bg-church-900">
      <EditorialBannerBackdrop image="/bannieres/accueil.webp" focus="59% 50%" />

      {/* Contenu */}
      <div className="container relative z-10 mx-auto px-4 py-8 md:py-10 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold leading-tight tracking-tight text-white drop-shadow-md">
          Bienvenue dans notre <br /> 
          <span className="text-church-100">Communauté</span>
        </h1>
        
        <p className="mt-6 md:mt-8 text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-medium drop-shadow-sm">
          Un lieu de foi, d'espoir et d'amour pour tous au sein de l'Unité Pastorale des Sarments Forestois.
        </p>
        
        <div className="hero-actions mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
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
      </div>
    </section>
  )
}

export default Hero
