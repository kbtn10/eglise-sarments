"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import AccessibilityToggle from "@/components/AccessibilityToggle"
import { ArrowUp, ChevronDown, ChevronRight, HandHeart, Home, Menu, MessageCircle, X } from "lucide-react"
import { contact, donation, home, navigation } from "@/data/navigation.mjs"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger,
} from "@/components/ui/sheet"

// N’animer que les éléments qui arrivent à l’écran, une seule fois.
// La page reste entièrement lisible sans JS ni IntersectionObserver.
function observeSections() {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  const observer = new IntersectionObserver(entries => {
    let order = 0
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      if (target.matches(":focus-within, :target")) continue
      if (target.hasAttribute("data-news-card")) {
        target.style.setProperty("--entry-delay", Math.min(order++, 2) * 75 + "ms")
      }
      target.classList.add("entered-view")
    }
  })
  document.querySelectorAll("main section:not(#news), main [data-news-card]").forEach(node => {
    if (node.tagName === "SECTION" && (node.parentElement.closest("section") || node.querySelector("h1"))) return
    if (node.getBoundingClientRect().top >= window.innerHeight) observer.observe(node)
  })
  return () => observer.disconnect()
}

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.65)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  function returnToTop(e) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    e.currentTarget.closest("nav").querySelector("a")?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" })
  }

  return (
    <button className="back-top grid size-11 shrink-0 place-items-center rounded-full bg-church-800 text-white hover:bg-church-700 print:hidden"
      type="button" aria-label="Retour en haut" title="Retour en haut"
      disabled={!visible} aria-hidden={!visible} onClick={returnToTop}>
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  )
}

export default function Navbar() {
  useEffect(observeSections, [])

  return (
    <nav aria-label="Navigation principale" className="site-nav sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 lg:px-8">
        <Link href={home.href} className="group flex items-center" aria-label="Sarments Forestois — Accueil">
          <Image
            src="/logo.png"
            alt="Sarments Forestois"
            width={192}
            height={128}
            priority
            className="h-14 w-auto transition-transform group-hover:scale-105 md:h-16"
          />
        </Link>
        <DesktopMenu />
        <div className="flex items-center gap-2">
          <BackToTop />
          <AccessibilityToggle />
          <MobileMenu />
        </div>
      </div>
    </nav>
  )
}

function DesktopMenu() {
  return (
    <div className="hidden items-center space-x-2 xl:flex 2xl:space-x-5">
      <Link href={home.href} className="text-sm font-bold text-slate-600 transition-colors hover:text-church-800">
        {home.label}
      </Link>
      {navigation.map(({ label, links }, index) => {
        const last = index === navigation.length - 1
        return (
          <DropdownMenu key={label}>
            <DropdownMenuTrigger className="flex items-center text-sm font-bold text-slate-600 hover:text-church-800">
              {label} <ChevronDown aria-hidden="true" className="ml-1 size-4 opacity-50" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align={last ? "end" : "start"}
              className={`site-dropdown rounded-2xl border-slate-100 bg-white p-2 shadow-2xl ${index === 0 || last ? "min-w-[220px]" : "min-w-[240px]"}`}
            >
              {links.map(({ label, href, icon: Icon, color }) => (
                <DropdownMenuItem key={href} asChild>
                  <Link href={href}>
                    {Icon && <Icon aria-hidden="true" className={`mr-2 size-4 ${color}`} />}
                    {label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )
      })}
      <Link href={donation.href} className="flex items-center text-sm font-bold text-amber-600 hover:text-amber-700">
        <HandHeart aria-hidden="true" className="mr-1 size-4" /> {donation.label}
      </Link>
      <Button asChild className="rounded-full bg-church-800 px-6 font-bold text-white! shadow-lg">
        <Link href={contact.href}>{contact.label}</Link>
      </Button>
    </div>
  )
}

function MobileMenu() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  // Le panneau est rendu hors de la barre : xl:hidden seul ne le ferme pas.
  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia("(min-width: 80rem)")
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false)
    }
    desktop.addEventListener("change", closeOnDesktop)
    closeOnDesktop()
    return () => desktop.removeEventListener("change", closeOnDesktop)
  }, [open])

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Ouvrir le menu principal" className="size-12 rounded-2xl bg-slate-50 text-church-800 xl:hidden">
          <Menu aria-hidden="true" className="size-7" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        aria-describedby={undefined}
        className="mobile-menu h-dvh w-[calc(100%-1rem)] gap-0 border-none bg-white p-0 shadow-2xl sm:max-w-sm"
      >
        <SheetHeader className="shrink-0 flex-row items-center justify-between border-b border-church-100 px-5 py-3 [@media(max-height:480px)]:py-1">
          <SheetTitle className="font-serif text-2xl font-bold text-church-800">Menu principal</SheetTitle>
          <SheetClose aria-label="Fermer le menu" className="grid size-11 shrink-0 place-items-center rounded-full bg-church-50 text-church-800 hover:bg-church-100">
            <X aria-hidden="true" className="size-5" />
          </SheetClose>
        </SheetHeader>
        <nav aria-label="Navigation mobile" className="custom-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-2 text-church-800">
          <Link href={home.href} onClick={closeMenu} className="flex min-h-14 items-center gap-3 rounded-xl px-3 font-bold hover:bg-church-50">
            <Home aria-hidden="true" className="size-5" /> {home.label}
          </Link>
          <Accordion type="single" collapsible className="border-y border-slate-100">
            {navigation.map(({ label, icon: SectionIcon, links }) => (
              <AccordionItem key={label} value={label} className="border-slate-100">
                <AccordionTrigger className="min-h-14 items-center rounded-xl px-3 py-3 text-[1em] font-bold hover:bg-church-50 hover:no-underline focus-visible:ring-church-600 data-[state=open]:bg-church-50">
                  <span className="flex items-center gap-3">
                    <SectionIcon aria-hidden="true" className="size-5 shrink-0" />
                    {label}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="space-y-0.5 py-1 pl-4">
                  {links.map(({ href, label, icon: Icon, color }) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={closeMenu}
                      className="flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 text-base font-medium text-slate-700 hover:bg-church-50 focus-visible:outline-offset-[-2px]"
                    >
                      {Icon ? <Icon aria-hidden="true" className={`size-5 shrink-0 ${color}`} /> : <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-church-600" />}
                      {label}
                    </Link>
                  ))}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <Link href={donation.href} onClick={closeMenu} className="mt-2 flex min-h-14 items-center gap-3 rounded-xl bg-amber-50 px-3 font-bold text-amber-800 hover:bg-amber-100">
            <HandHeart aria-hidden="true" className="size-5" /> {donation.label}
          </Link>
        </nav>
        <div className="shrink-0 border-t border-church-100 bg-white px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] [@media(max-height:480px)]:py-1">
          <Button asChild className="min-h-12 w-full rounded-2xl bg-church-800 text-lg font-bold text-white!">
            <Link href={contact.href} onClick={closeMenu}>
              <MessageCircle aria-hidden="true" className="size-5" /> {contact.label}
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
