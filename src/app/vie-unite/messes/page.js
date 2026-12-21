import Navbar from "@/components/Navbar"
import EditorialBanner from "@/components/EditorialBanner"
import Footer from "@/components/Footer"
import Announcement from "@/components/Announcement"
import { CHRISTMAS_SCHEDULE_ID } from "@/lib/christmas-schedule.mjs"
import { publicNews } from "@/lib/public-news"
import { Clock, Calendar, Cross, DoorOpen } from "lucide-react"
import Link from "next/link"
import CelebrationTime from "@/components/CelebrationTime"
import { PAROISSES_DATA } from "@/data/paroisses-data"

const parishes = Object.entries(PAROISSES_DATA)
const days = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"]
const masses = parishes.flatMap(([slug, parish]) =>
  parish.celebrations.filter(c => c.type).map(c => ({ ...c, slug, name: parish.name }))
).sort((a, b) => days.indexOf(a.day) - days.indexOf(b.day) || a.time.localeCompare(b.time, "fr"))

const card = "min-w-0 rounded-[2rem] border border-slate-100 bg-white p-5 shadow-sm sm:p-8"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Horaires des messes",
  description: "Tous les horaires des messes des cinq paroisses de l'unité pastorale des Sarments Forestois à Forest.",
}

export default async function MessesPage() {
  const { current } = await publicNews().catch(() => ({ current: [] }))
  const christmas = current.find(p => p.id === CHRISTMAS_SCHEDULE_ID && p.is_banner)
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pb-20">
        <EditorialBanner
          image="/bannieres/horaires-messes.webp"
          title="Horaires des célébrations"
          description="Retrouvez les temps de prière et d'ouverture de nos églises."
          icon={Clock}
          focus="60% 53%"
        />

        <div className="container relative mx-auto -mt-10 px-4">
          <Announcement post={christmas} className="relative mb-8" />
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
            <MassList title="Messes dominicales" type="sunday" icon={Calendar} />
            <MassList title="Messes en semaine" type="weekday" icon={Clock} />
            <section className={card}>
              <Heading icon={Cross}>Prière, adoration et pardon</Heading>
              {parishes.map(([slug, parish]) => {
                const times = parish.celebrations.filter(c => !c.type)
                if (!times.length) return null
                return (
                  <div key={slug} className="mt-6">
                    <h3 className="mb-2 font-bold text-church-800"><ChurchLink slug={slug} name={parish.name} /></h3>
                    <ul className="divide-y divide-slate-100">
                      {times.map(c => (
                        <li key={c.day + c.time} className="py-2">
                          <p className="font-semibold text-church-700">{c.day} · {c.time}</p>
                          <p className="text-sm text-slate-600">{c.info}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </section>
            <section className={card}>
              <Heading icon={DoorOpen}>Ouverture des églises</Heading>
              {parishes.map(([slug, parish]) => (
                <div key={slug} className="mt-6">
                  <h3 className="mb-2 font-bold text-church-800"><ChurchLink slug={slug} name={parish.name} /></h3>
                  {parish.ouvertures.map(o => (
                    <p key={o.day} className="py-1 text-slate-600">
                      {o.day !== "Célébrations" && o.day + " · "}{o.time}
                    </p>
                  ))}
                </div>
              ))}
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

function Heading({ icon: Icon, children }) {
  return (
    <h2 className="flex items-center gap-3 font-serif text-2xl font-bold text-church-800">
      <Icon aria-hidden="true" className="size-6 shrink-0" /> {children}
    </h2>
  )
}

function ChurchLink({ slug, name }) {
  return <Link href={"/paroisses/" + slug} className="underline decoration-church-100 underline-offset-4 hover:decoration-current">{name}</Link>
}

function MassList({ title, type, icon }) {
  return (
    <section className={card}>
      <Heading icon={icon}>{title}</Heading>
      <ul className="mt-4 divide-y divide-slate-100">
        {masses.filter(m => m.type === type).map(m => (
          <li key={m.day + m.slug} className="flex flex-wrap items-center justify-between gap-2 py-4">
            <div className="min-w-0 flex-1 basis-40">
              <p className="text-sm font-semibold text-church-600">{m.day}</p>
              <p className="font-bold text-church-800"><ChurchLink slug={m.slug} name={m.name} /></p>
              {m.info !== "Messe dominicale" && <p className="mt-1 text-sm text-amber-900">{m.info}</p>}
            </div>
            <div className="font-serif text-xl font-bold text-church-800">
              <CelebrationTime celebration={m} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
