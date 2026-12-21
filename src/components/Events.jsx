import { dateRange } from "@/lib/publications.mjs"
import React from 'react'
import { Bell, MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { eventDateParts } from '@/lib/event-date.mjs'

const Events = ({ data }) => {
  // Sécurité : si pas de données, on n'affiche rien
  if (!data || data.length === 0) return null;

  // On limite à 3 événements pour la page d'accueil
  const displayEvents = data.slice(0, 3);

  return (
    <section id="events" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        
        {/* EN-TÊTE DE SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-serif font-bold text-church-800">Événements à venir</h2>
            <div className="h-1 w-20 bg-church-600 mt-4 rounded-full"></div>
          </div>
          <Link href="/vie-unite/events">
            <Button variant="ghost" className="text-church-800 font-bold hover:bg-church-100 mt-4 md:mt-0 group">
              Voir tout l'agenda <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        {/* LISTE DES ÉVÉNEMENTS */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {displayEvents.map((event) => (
            <Link 
              href={event.href || "/vie-unite/events"}
              key={event.id}
              className="block group"
            >
              <div className="bg-white rounded-[2.5rem] p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 shadow-sm transition-all duration-300 border border-transparent hover:border-church-200 hover:shadow-xl hover:bg-white">
                
                {/* BLOC DATE */}
                <div className="flex-shrink-0 w-24 h-24 bg-church-800 rounded-2xl flex flex-col items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:scale-105">
                  <span className="text-3xl font-bold leading-none">{eventDateParts(event).day}</span>
                  <span className="text-xs font-black tracking-widest mt-1 opacity-80 uppercase">{eventDateParts(event).month}</span>
                </div>

                {/* CONTENU */}
                <div className="min-w-0 w-full flex-1 wrap-anywhere text-center md:text-left">
                  <span className="text-[10px] font-black tracking-[0.2em] text-church-600 bg-church-50 px-3 py-1 rounded-full uppercase">
                    {event.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-church-800 mt-3 group-hover:text-church-600 transition-colors">
                    {event.title}
                  </h3>
                  {event.event_end && <p className="font-semibold">{dateRange(event)}</p>}
                  <p className="text-slate-500 mt-2 line-clamp-1 text-lg">
                    {event.description}
                  </p>
                  
                  <div className="flex items-center justify-center md:justify-start mt-5 text-sm font-bold text-slate-400">
                    <MapPin className="mr-2 h-4 w-4 text-church-600" />
                    {event.location}
                  </div>
                </div>

                {/* PETITE FLÈCHE INDICATIVE (UX) */}
                <div className="hidden md:block opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
                  <div className="bg-church-50 p-3 rounded-full">
                    <ArrowRight className="h-6 w-6 text-church-800" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Events
