"use client"
import React, { useState } from 'react'
import Link from 'next/link'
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
  Menu, 
  ChevronDown, 
  ChevronRight, 
  Home, 
  Church, 
  Heart, 
  Calendar, 
  Newspaper, 
  Cross, 
  HandHeart,
  MessageCircle,
  Sun,
  Mic2,
  Compass,
  Users,
  Info
} from "lucide-react"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 lg:px-8">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="bg-church-800 p-2 rounded-xl group-hover:rotate-6 transition-transform">
             <Cross className="h-5 w-5 text-white" />
          </div>
          <span className="font-serif text-xl md:text-2xl font-bold text-church-800 tracking-tight leading-tight">
            Sarments <br className="hidden xs:block" /> Forestois
          </span>
        </Link>

        {/* --- DESKTOP MENU --- */}
        <div className="hidden lg:flex items-center space-x-6">
          <Link href="/" className="text-sm font-bold text-slate-600 hover:text-church-800 transition-colors">Accueil</Link>
          
          {/* PAROISSES */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center text-sm font-bold text-slate-600 outline-none hover:text-church-800">
              Paroisses <ChevronDown className="ml-1 h-4 w-4 opacity-50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-white p-2 min-w-[220px] rounded-2xl shadow-2xl border-slate-100">
              <DropdownMenuItem asChild><Link href="/paroisses/saint-augustin" className="rounded-lg py-3">Saint-Augustin</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/paroisses/saint-denis" className="rounded-lg py-3">Saint-Denis</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/paroisses/saint-pie-x" className="rounded-lg py-3">Saint-Pie X</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/paroisses/sainte-marie-mere-de-dieu" className="rounded-lg py-3">Ste-Marie Mère de Dieu</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/paroisses/saint-cure-d-ars" className="rounded-lg py-3">Saint-Curé d'Ars</Link></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* VIE DE L'UNITÉ */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center text-sm font-bold text-slate-600 outline-none hover:text-church-800">
              Vie de l'Unité <ChevronDown className="ml-1 h-4 w-4 opacity-50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-white p-2 min-w-[240px] rounded-2xl shadow-2xl border-slate-100">
              <DropdownMenuItem asChild><Link href="/news"><Newspaper className="mr-2 h-4 w-4 text-church-600" /> Actualités</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/events"><Calendar className="mr-2 h-4 w-4 text-church-600" /> Agenda</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/adoration"><Sun className="mr-2 h-4 w-4 text-amber-500" /> Adoration</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/intentions"><Heart className="mr-2 h-4 w-4 text-red-400" /> Intentions de prière</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/funerailles"><Cross className="mr-2 h-4 w-4 text-slate-400" /> Carnet de Deuil</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/chorales"><Mic2 className="mr-2 h-4 w-4 text-blue-500" /> Chorales</Link></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* FORMATION */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center text-sm font-bold text-slate-600 outline-none hover:text-church-800">
              Formation / Catéchèse <ChevronDown className="ml-1 h-4 w-4 opacity-50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-white p-2 min-w-[220px] rounded-2xl shadow-2xl border-slate-100">
              <DropdownMenuItem asChild><Link href="/approfondir-la-foi"><Compass className="mr-2 h-4 w-4 text-church-600" /> Approfondir la foi</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/catechese-enfants">Catéchèse des enfants</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/catechumenat-adultes">Catéchuménat des adultes</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/soirees-jesus">Soirées Jésus</Link></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

        {/* SACREMENTS*/}
                  <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center text-sm font-bold text-slate-600 outline-none hover:text-church-800">
              Sacrements <ChevronDown className="ml-1 h-4 w-4 opacity-50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-white p-2 min-w-[220px] rounded-2xl shadow-2xl border-slate-100">
              <DropdownMenuItem asChild><Link href="/sacrements/bapteme">Baptême</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/sacrements/mariage">Mariage</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/sacrements/confirmation">Confirmation</Link></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/don" className="text-sm font-bold text-amber-600 hover:text-amber-700 flex items-center">
            <HandHeart className="mr-1 h-4 w-4" /> Faire un don
          </Link>

          <Link href="/#contact">
            <Button className="bg-church-800 text-white! rounded-full px-8 font-bold shadow-lg hover:scale-105 transition-transform">
              Contact
            </Button>
          </Link>
        </div>

        {/* --- MOBILE MENU TRIGGER --- */}
        <div className="lg:hidden flex items-center gap-4">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl bg-slate-50 text-church-800">
                <Menu className="h-7 w-7" />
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

              <div className="flex-grow overflow-y-auto px-6 py-8 space-y-8">
                
                {/* Section 1 : Navigation Rapide */}
                <div className="space-y-1">
                  <MobileNavLink icon={<Home />} href="/" onClick={closeMenu}>Accueil</MobileNavLink>
                  <MobileNavLink icon={<Newspaper />} href="/news" onClick={closeMenu}>Actualités</MobileNavLink>
                  <MobileNavLink icon={<Calendar />} href="/events" onClick={closeMenu}>Agenda Complet</MobileNavLink>
                </div>

                {/* Section 2 : Nos Paroisses */}
                <div className="space-y-3">
                  <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Clochers de l'Unité</p>
                  <div className="grid grid-cols-1 gap-1">
                    <MobileSubLink href="/paroisses/saint-augustin" onClick={closeMenu}>Saint-Augustin</MobileSubLink>
                    <MobileSubLink href="/paroisses/saint-denis" onClick={closeMenu}>Saint-Denis</MobileSubLink>
                    <MobileSubLink href="/paroisses/saint-pie-x" onClick={closeMenu}>Saint-Pie X</MobileSubLink>
                    <MobileSubLink href="/paroisses/sainte-marie-mere-de-dieu" onClick={closeMenu}>Ste-Marie Mère de Dieu</MobileSubLink>
                    <MobileSubLink href="/paroisses/saint-cure-d-ars" onClick={closeMenu}>Saint-Curé d'Ars</MobileSubLink>
                  </div>
                </div>

                {/* Section 3 : Vie de l'Unité */}
                <div className="space-y-3">
                  <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Vie Spirituelle</p>
                  <div className="grid gap-1">
                    <MobileNavLink icon={<Sun className="text-amber-500" />} href="/adoration" onClick={closeMenu}>Adoration</MobileNavLink>
                    <MobileNavLink icon={<Mic2 className="text-blue-500" />} href="/chorales" onClick={closeMenu}>Chorales</MobileNavLink>
                    <MobileNavLink icon={<Heart className="text-red-400" />} href="/intentions" onClick={closeMenu}>Intentions de prière</MobileNavLink>
                    <MobileNavLink icon={<Cross className="text-slate-400" />} href="/funerailles" onClick={closeMenu}>Carnet de deuil</MobileNavLink>
                  </div>
                </div>

                {/* Section 4 : Formation & Dons */}
                <div className="space-y-3">
                  <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Formation & Soutien</p>
                  <div className="grid gap-1">
                    <MobileNavLink icon={<Compass className="text-church-600" />} href="/approfondir-la-foi" onClick={closeMenu}>Approfondir la foi</MobileNavLink>
                    <MobileNavLink icon={<HandHeart className="text-amber-600" />} href="/don" onClick={closeMenu}>Faire un don</MobileNavLink>
                  </div>
                </div>
              </div>

              {/* Footer Mobile */}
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

// COMPOSANT HELPER : Lien Principal Mobile
function MobileNavLink({ icon, href, onClick, children }) {
  return (
    <Link href={href} onClick={onClick} className="flex items-center justify-between p-4 rounded-2xl hover:bg-church-50 transition-all group">
      <div className="flex items-center gap-4 text-slate-700 group-hover:text-church-800">
        <span className="text-church-600/40 group-hover:text-church-600 transition-colors">{icon}</span>
        <span className="text-lg font-bold tracking-tight">{children}</span>
      </div>
      <ChevronRight className="h-5 w-5 text-slate-200 group-hover:text-church-600 group-hover:translate-x-1 transition-all" />
    </Link>
  )
}

// COMPOSANT HELPER : Sous-Lien Mobile
function MobileSubLink({ href, onClick, children }) {
  return (
    <Link href={href} onClick={onClick} className="flex items-center gap-3 px-12 py-3 text-slate-500 hover:text-church-800 font-bold text-base transition-colors">
      <div className="h-1.5 w-1.5 rounded-full bg-church-200"></div>
      {children}
    </Link>
  )
}

export default Navbar