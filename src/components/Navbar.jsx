"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from "@/components/ui/sheet"
import { 
  Menu, Flower2, ChevronDown, ChevronRight, Home, Church, Heart, 
  Calendar, Newspaper, Cross, HandHeart, MessageCircle,
  Sun, Mic2, Compass, Users, Info, Droplets, Sparkles, 
  Activity, Coins, FileText, Handshake, HeartHandshake, Mail
} from "lucide-react"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 lg:px-8">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center group" aria-label="Sarments Forestois — Accueil">
          <Image
            src="/logo.png"
            alt="Sarments Forestois"
            width={192}
            height={128}
            priority
            className="h-14 w-auto md:h-16 group-hover:scale-105 transition-transform"
          />
        </Link>

        {/* --- DESKTOP MENU --- */}
        <div className="hidden lg:flex items-center space-x-5">
          <Link href="/" className="text-sm font-bold text-slate-600 hover:text-church-800 transition-colors">Accueil</Link>
          
          {/* PAROISSES */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center text-sm font-bold text-slate-600 outline-none hover:text-church-800">
              Paroisses <ChevronDown className="ml-1 h-4 w-4 opacity-50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-white p-2 min-w-[220px] rounded-2xl shadow-2xl border-slate-100">
              <DropdownMenuItem asChild><Link href="/paroisses/saint-augustin">Saint-Augustin</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/paroisses/saint-denis">Saint-Denis</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/paroisses/saint-pie-x">Saint-Pie X</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/paroisses/sainte-marie-mere-de-dieu">Ste-Marie Mère de Dieu</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/paroisses/saint-cure-d-ars">Saint-Curé d'Ars</Link></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* VIE DE L'UNITÉ */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center text-sm font-bold text-slate-600 outline-none hover:text-church-800">
              Vie de l'Unité <ChevronDown className="ml-1 h-4 w-4 opacity-50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-white p-2 min-w-[240px] rounded-2xl shadow-2xl border-slate-100">
              <DropdownMenuItem asChild><Link href="/vie-unite/news"><Newspaper className="mr-2 h-4 w-4 text-church-600" /> Actualités</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/vie-unite/feuilles"><FileText className="mr-2 h-4 w-4 text-church-600" /> Feuilles de semaine</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/vie-unite/events"><Calendar className="mr-2 h-4 w-4 text-church-600" /> Agenda</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/vie-unite/adoration"><Sun className="mr-2 h-4 w-4 text-amber-500" /> Adoration</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/vie-unite/intentions"><Heart className="mr-2 h-4 w-4 text-red-400" /> Intentions de prière</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/vie-unite/funerailles"><Cross className="mr-2 h-4 w-4 text-slate-400" /> Carnet de Deuil</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/vie-unite/chorales"><Mic2 className="mr-2 h-4 w-4 text-blue-500" /> Chorales</Link></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* FORMATION */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center text-sm font-bold text-slate-600 outline-none hover:text-church-800">
              Formation <ChevronDown className="ml-1 h-4 w-4 opacity-50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-white p-2 min-w-[240px] rounded-2xl shadow-2xl border-slate-100">
              <DropdownMenuItem asChild><Link href="/catechese/approfondir-la-foi"><Compass className="mr-2 h-4 w-4 text-church-600" /> Approfondir la foi</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/catechese/catechese-enfants"><Users className="mr-2 h-4 w-4 text-purple-500" /> Catéchèse enfants</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/catechese/catechumenat-adultes"><Users className="mr-2 h-4 w-4 text-teal-600" /> Catéchuménat adultes</Link></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* SACREMENTS */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center text-sm font-bold text-slate-600 outline-none hover:text-church-800">
              Sacrements <ChevronDown className="ml-1 h-4 w-4 opacity-50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-white p-2 min-w-[240px] rounded-2xl shadow-2xl border-slate-100">
              <DropdownMenuItem asChild><Link href="/sacrements/bapteme"><Droplets className="mr-2 h-4 w-4 text-blue-500" /> Baptême</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/sacrements/confirmation-communion"><Sparkles className="mr-2 h-4 w-4 text-amber-500" /> Confirmation</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/sacrements/mariage"><Heart className="mr-2 h-4 w-4 text-rose-500" /> Mariage</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/sacrements/reconciliation"><Sun className="mr-2 h-4 w-4 text-amber-400" /> Réconciliation</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/vivre-la-maladie"><Activity className="mr-2 h-4 w-4 text-teal-500" /> Vivre la maladie</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/sacrements/funerailles"><Cross className="mr-2 h-4 w-4 text-slate-500" /> Funérailles</Link></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* DIVERS */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center text-sm font-bold text-slate-600 outline-none hover:text-church-800">
              Divers <ChevronDown className="ml-1 h-4 w-4 opacity-50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-white p-2 min-w-[220px] rounded-2xl shadow-2xl border-slate-100">
              <DropdownMenuItem asChild><Link href="/divers/demande-certificat"><FileText aria-hidden="true" className="mr-2 h-4 w-4 text-church-600" /> Demande de certificat</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/divers/location-salle"><Home className="mr-2 h-4 w-4 text-church-600" /> Location de salle</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/divers/equipe-pastorale"><Users className="mr-2 h-4 w-4 text-church-600" /> Équipe Pastorale</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/divers/equipe-relais-locale"><Handshake className="mr-2 h-4 w-4 text-[#84931a]" /> Équipes relais locales</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/divers/pole-solidarite"><HeartHandshake className="mr-2 h-4 w-4 text-rose-500" /> Pôle Solidarité</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/divers/legion-de-marie"><Flower2 className="mr-2 h-4 w-4 text-blue-500" /> Légion de Marie</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/divers/combien-ca-coute"><Coins className="mr-2 h-4 w-4 text-amber-600" /> Combien ça coûte ?</Link></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/don" className="text-sm font-bold text-amber-600 hover:text-amber-700 flex items-center">
            <HandHeart className="mr-1 h-4 w-4" /> Faire un don
          </Link>

          <Link href="/#contact">
            <Button className="bg-church-800 text-white! rounded-full px-6 font-bold shadow-lg hover:scale-105 transition-transform">
              Contact
            </Button>
          </Link>
        </div>

        {/* --- MOBILE MENU --- */}
        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Ouvrir le menu principal" className="h-12 w-12 rounded-2xl bg-slate-50 text-church-800">
                <Menu aria-hidden="true" className="h-7 w-7" />
              </Button>
            </SheetTrigger>
            
            <SheetContent side="right" className="bg-white border-none w-full sm:w-[400px] p-0 flex flex-col shadow-2xl">
              
              <div className="p-8 border-b bg-slate-50/50">
                <SheetHeader className="text-left">
                  <div className="flex items-center gap-3">
                    <div className="bg-church-800 p-2 rounded-lg">
                      <Cross className="h-5 w-5 text-white" />
                    </div>
                    <SheetTitle className="font-serif text-2xl text-church-800">Menu Principal</SheetTitle>
                  </div>
                </SheetHeader>
              </div>

              <div className="flex-grow overflow-y-auto px-6 py-8 space-y-8 custom-scrollbar">
                
                {/* NAVIGATION RAPIDE */}
                <div className="space-y-1">
                  <MobileNavLink icon={<Home />} href="/" onClick={closeMenu}>Accueil</MobileNavLink>
                  <MobileNavLink icon={<Newspaper className="text-church-600" />} href="/vie-unite/news" onClick={closeMenu}>Actualités</MobileNavLink>
                  <MobileNavLink icon={<FileText className="text-church-600" />} href="/vie-unite/feuilles" onClick={closeMenu}>Feuilles de semaine</MobileNavLink>
                  <MobileNavLink icon={<Calendar className="text-church-600" />} href="/vie-unite/events" onClick={closeMenu}>Agenda Complet</MobileNavLink>
                </div>

                {/* NOS PAROISSES */}
                <div className="space-y-3">
                  <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 italic">Nos Clochers</p>
                  <div className="grid grid-cols-1 gap-1">
                    <MobileSubLink href="/paroisses/saint-augustin" onClick={closeMenu}>Saint-Augustin</MobileSubLink>
                    <MobileSubLink href="/paroisses/saint-denis" onClick={closeMenu}>Saint-Denis</MobileSubLink>
                    <MobileSubLink href="/paroisses/saint-pie-x" onClick={closeMenu}>Saint-Pie X</MobileSubLink>
                    <MobileSubLink href="/paroisses/sainte-marie-mere-de-dieu" onClick={closeMenu}>Ste-Marie Mère de Dieu</MobileSubLink>
                    <MobileSubLink href="/paroisses/saint-cure-d-ars" onClick={closeMenu}>Saint-Curé d'Ars</MobileSubLink>
                  </div>
                </div>

                {/* VIE DE L'UNITÉ */}
                <div className="space-y-3">
                  <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 italic">Vie Spirituelle</p>
                  <div className="grid gap-1">
                    <MobileNavLink icon={<Sun className="text-amber-500" />} href="/vie-unite/adoration" onClick={closeMenu}>Adoration</MobileNavLink>
                    <MobileNavLink icon={<Mic2 className="text-blue-500" />} href="/vie-unite/chorales" onClick={closeMenu}>Chorales</MobileNavLink>
                    <MobileNavLink icon={<Heart className="text-red-400" />} href="/vie-unite/intentions" onClick={closeMenu}>Intentions de prière</MobileNavLink>
                    <MobileNavLink icon={<Cross className="text-slate-400" />} href="/vie-unite/funerailles" onClick={closeMenu}>Carnet de deuil</MobileNavLink>
                  </div>
                </div>

                {/* SACREMENTS */}
                <div className="space-y-3">
                  <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 italic">Sacrements</p>
                  <div className="grid gap-1">
                    <MobileNavLink icon={<Droplets className="text-blue-500" />} href="/sacrements/bapteme" onClick={closeMenu}>Baptême</MobileNavLink>
                    <MobileNavLink icon={<Sparkles className="text-amber-500" />} href="/sacrements/confirmation-communion" onClick={closeMenu}>Confirmation & Communion</MobileNavLink>
                    <MobileNavLink icon={<Heart className="text-rose-500" />} href="/sacrements/mariage" onClick={closeMenu}>Mariage</MobileNavLink>
                    <MobileNavLink icon={<Activity className="text-teal-500" />} href="/vivre-la-maladie" onClick={closeMenu}>Vivre la maladie</MobileNavLink>
                  </div>
                </div>

                {/* DIVERS & SOUTIEN */}
                <div className="space-y-3 pb-8">
                  <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 italic">Services & Soutien</p>
                  <div className="grid gap-1">
                    <MobileNavLink icon={<FileText aria-hidden="true" className="text-church-600" />} href="/divers/demande-certificat" onClick={closeMenu}>Demande de certificat</MobileNavLink>
                    <MobileNavLink icon={<Compass className="text-church-600" />} href="/catechese/approfondir-la-foi" onClick={closeMenu}>Approfondir la foi</MobileNavLink>
                    <MobileNavLink icon={<Home className="text-slate-500" />} href="/divers/location-salle" onClick={closeMenu}>Location de salle</MobileNavLink>
                    <MobileNavLink icon={<Handshake className="text-[#84931a]" />} href="/divers/equipe-relais-locale" onClick={closeMenu}>Équipes relais locales</MobileNavLink>
                    <MobileNavLink icon={<HeartHandshake className="text-rose-500" />} href="/divers/pole-solidarite" onClick={closeMenu}>Pôle Solidarité</MobileNavLink>
                    <MobileNavLink icon={<Flower2 className="text-blue-500" />} href="/divers/legion-de-marie" onClick={closeMenu}>Légion de Marie</MobileNavLink>
                    <MobileNavLink icon={<HandHeart className="text-amber-600" />} href="/don" onClick={closeMenu}>Faire un don</MobileNavLink>
                  </div>
                </div>
              </div>

              {/* FOOTER MOBILE */}
              <div className="p-8 bg-slate-50 border-t mt-auto">
                <Link href="/#contact" onClick={closeMenu}>
                  <Button className="w-full bg-church-800 text-white! rounded-2xl h-16 font-bold text-lg shadow-xl flex items-center justify-center gap-3">
                    <MessageCircle className="h-5 w-5" />
                    Nous Contacter
                  </Button>
                </Link>
              </div>

            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}

// COMPOSANTS HELPERS MOBILE
function MobileNavLink({ icon, href, onClick, children }) {
  return (
    <Link href={href} onClick={onClick} className="flex items-center justify-between p-4 rounded-2xl hover:bg-church-50 transition-all group">
      <div className="flex items-center gap-4 text-slate-700 group-hover:text-church-800">
        <span className="text-church-600/40 group-hover:text-church-600 transition-colors shrink-0">{icon}</span>
        <span className="text-lg font-bold tracking-tight">{children}</span>
      </div>
      <ChevronRight className="h-5 w-5 text-slate-200 group-hover:text-church-600 group-hover:translate-x-1 transition-all" />
    </Link>
  )
}

function MobileSubLink({ href, onClick, children }) {
  return (
    <Link href={href} onClick={onClick} className="flex items-center gap-3 px-12 py-3 text-slate-500 hover:text-church-800 font-bold text-base transition-colors">
      <div className="h-1.5 w-1.5 rounded-full bg-church-200"></div>
      {children}
    </Link>
  )
}

export default Navbar
