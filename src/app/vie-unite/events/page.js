import ArchiveNav from "@/components/ArchiveNav"
import { dateRange } from "@/lib/publications.mjs"
import { publicAgenda } from "@/lib/public-news"
import Link from "next/link"
import SectionNav from "@/components/SectionNav"
import Navbar from "@/components/Navbar";
import EditorialBanner from "@/components/EditorialBanner";
import { eventDateParts } from "@/lib/event-date.mjs";

export const dynamic = 'force-dynamic';

import Footer from "@/components/Footer";
import { CalendarDays, MapPin, ChevronRight } from "lucide-react";

export const metadata = {
  title: "Agenda",
  description: "L'agenda des événements de l'unité pastorale des Sarments Forestois à Forest.",
}

export default async function EventsPage({ searchParams }) {
  const archive = (await searchParams).archives === "1"
  const { upcoming, past, unavailable } = await publicAgenda()
  const events = archive ? past : upcoming

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <SectionNav section="community" current="events" />
        <EditorialBanner
          image="/bannieres/agenda.webp"
          title="Agenda de la Communauté"
          description="Ne manquez aucun rendez-vous, célébration ou moment de rencontre."
          icon={CalendarDays}
          focus="65% 56%"
        />

        <div className="container mx-auto px-4 py-16 max-w-4xl">
          <ArchiveNav archive={archive} path="/vie-unite/events" labels={["À venir", "Événements passés"]} />
          <div key={String(archive)} className="period-content space-y-8">
            {unavailable && <p className="text-center">Certaines dates sont temporairement indisponibles.</p>}
            {!unavailable && !events.length && (
              <p className="text-center text-church-600">
                {archive ? "Aucun événement passé." : "Aucun événement annoncé pour le moment."}
              </p>
            )}
            {events?.map((event) => (
              <div key={event.id} className="flex flex-col md:flex-row gap-8 p-8 rounded-[2rem] border border-slate-100 hover:bg-slate-50 transition-colors">
                {/* Bloc Date */}
                <div className="flex-shrink-0 w-24 h-24 bg-church-900 rounded-2xl flex flex-col items-center justify-center text-white shadow-lg">
                  <span className="text-3xl font-bold">{eventDateParts(event).day}</span>
                  <span className="text-xs font-bold tracking-tighter opacity-70 uppercase">{eventDateParts(event).month}</span>
                </div>

                <div className="min-w-0 flex-grow wrap-anywhere">
                  <span className="text-xs font-bold text-church-600 bg-church-50 px-3 py-1 rounded-full">{event.category}</span>
                  <h2 className="text-3xl font-serif font-bold text-church-800 mt-3">{event.title}</h2>
                  {event.event_date && <p className="mt-2 font-semibold">{dateRange(event)}</p>}
                  <p className="text-slate-500 mt-2 text-lg">{event.description}</p>
                  
                  <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t border-slate-100">
                    <div className="flex items-center text-slate-600 font-medium">
                      <MapPin className="mr-2 h-4 w-4 text-church-600" />
                      {event.location}
                    </div>
                    {event.href && <Link href={event.href} aria-label={"En savoir plus : " + event.title}
                      className="inline-flex items-center gap-1 font-bold text-church-800 hover:underline">
                      En savoir plus <ChevronRight className="size-4" aria-hidden="true" />
                    </Link>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
