import { ArrowRight, CalendarDays } from "lucide-react"
import Link from "next/link"
import { CHRISTMAS_SCHEDULE_ID } from "@/lib/christmas-schedule.mjs"

const scheduleHref = `/vie-unite/news/${CHRISTMAS_SCHEDULE_ID}`
const visibleUntil = Date.parse("2027-01-02T00:00:00+01:00")

export default function ChristmasScheduleLink({ className }) {
  if (Date.now() >= visibleUntil) return null

  return (
    <div className={className}>
      <Link
        href={scheduleHref}
        className="group flex items-center gap-3 rounded-2xl border border-church-100 bg-church-50 px-4 py-4 text-church-900 shadow-sm transition-colors hover:bg-church-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-church-700 sm:gap-4 sm:px-6"
      >
        <span className="shrink-0 rounded-xl bg-white p-2.5 text-church-700">
          <CalendarDays aria-hidden="true" className="size-5" />
        </span>
        <span className="flex-1">
          <span className="block font-serif text-lg font-bold sm:text-xl">Célébrations de Noël 2026</span>
          <span className="block text-sm text-church-700">Horaires du 24 décembre au 1er janvier</span>
        </span>
        <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
      </Link>
    </div>
  )
}
