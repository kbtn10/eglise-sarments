import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Mail, Phone, MapPin, Facebook, Heart, ChevronRight } from "lucide-react"

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-church-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        
        {/* SECTION PRINCIPALE */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* 1. À propos & Logo */}
          <div className="space-y-6">
            <Link href="/" className="inline-block" aria-label="Sarments Forestois — Accueil">
              <Image
                src="/logo.png"
                alt="Sarments Forestois"
                width={240}
                height={160}
                className="h-20 w-auto brightness-0 invert opacity-90"
              />
            </Link>
            <p className="text-slate-400 leading-relaxed text-sm lg:text-base">
              L'Unité Pastorale de Forest regroupe cinq clochers unis par la foi. 
              Une communauté vivante, accueillante et tournée vers les autres.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-church-600 transition-colors text-white">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="mailto:contact@sarments.be" className="bg-white/5 p-3 rounded-full hover:bg-church-600 transition-colors text-white">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* 2. Liens Rapides */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-8 text-church-100 italic">Liens Rapides</h4>
            <ul className="space-y-4">
              <FooterLink href="/vie-unite/messes">Horaires des Messes</FooterLink>
              <FooterLink href="/vie-unite/news">Actualités</FooterLink>
              <FooterLink href="/vie-unite/events">Agenda</FooterLink>
              <FooterLink href="/vie-unite/intentions">Mur des Intentions</FooterLink>
              <FooterLink href="/don" className="text-amber-400 font-bold">
                <Heart className="h-4 w-4 inline mr-2 fill-amber-400" /> Soutenir l'Unité
              </FooterLink>
            </ul>
          </div>

          {/* 3. Paroisses */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-8 text-church-100 italic">Nos 5 Paroisses</h4>
            <ul className="space-y-4">
              <FooterLink href="/paroisses/saint-augustin">Saint-Augustin</FooterLink>
              <FooterLink href="/paroisses/saint-denis">Saint-Denis</FooterLink>
              <FooterLink href="/paroisses/saint-pie-x">Saint-Pie X</FooterLink>
              <FooterLink href="/paroisses/sainte-marie-mere-de-dieu">Sainte-Marie Mère de Dieu</FooterLink>
              <FooterLink href="/paroisses/saint-cure-d-ars">Saint-Curé d'Ars</FooterLink>
            </ul>
          </div>

          {/* 4. Contact Urgent / Secrétariat */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-8 text-church-100 italic">Secrétariat de l'Unité Pastorale</h4>
            <div className="space-y-6 text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-church-600 shrink-0 mt-1" />
                <p className="text-sm">Avenue Victor Rousseau 157,<br />1190 Bruxelles</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-church-600 shrink-0" />
                <a href="tel:023444117" className="text-sm hover:text-white transition-colors">02 344 41 17</a>
              </div>
              <Link href="/#contact" className="inline-block pt-4">
                <span className="text-xs font-bold uppercase tracking-widest text-white border-b-2 border-church-600 pb-1 hover:border-white transition-all">
                  Formulaire de contact
                </span>
              </Link>
            </div>
          </div>

        </div>

        {/* BARRE DE COPYRIGHT */}
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-500 font-medium">
            © {currentYear} Unité Pastorale des Sarments Forestois. Tous droits réservés.
          </p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-xs font-bold text-slate-400 uppercase tracking-tighter sm:gap-8">
            <Link href="#" className="hover:text-white transition-colors">Mentions Légales</Link>
            <Link href="#" className="hover:text-white transition-colors">Confidentialité</Link>
            <Link href="/admin/login" className="text-slate-600 hover:text-church-600 italic">Espace Secrétariat</Link>
          </div>
        </div>

      </div>
    </footer>
  )
}

// Petit composant helper pour les liens du footer
function FooterLink({ href, children, className = "" }) {
  return (
    <li>
      <Link 
        href={href} 
        className={`text-slate-400 hover:text-white flex items-center group transition-all duration-300 text-sm lg:text-base ${className}`}
      >
        <ChevronRight className="h-3 w-3 mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-church-600" />
        {children}
      </Link>
    </li>
  )
}

export default Footer
