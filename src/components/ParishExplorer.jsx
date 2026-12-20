"use client"

import Link from "next/link"
import { ArrowUpRight, Clock, Navigation } from "lucide-react"
import { useRef, useState } from "react"
import ParishMap from "./ParishMap"
import { parishDirections } from "@/lib/parish-directions.mjs"

export default function ParishExplorer({ churches }) {
  const [selected, setSelected] = useState(0)
  const panel = useRef(null)
  const church = churches[selected]

  function select(index) {
    setSelected(index)
    panel.current.scrollIntoView({ block: "nearest" })
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
      <div ref={panel} className="flex min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-3xl bg-white shadow-sm">
        <ParishMap churches={churches} selected={selected} onSelect={select} />
        <div className="p-5" aria-live="polite" aria-atomic="true">
          <h3 className="font-serif text-2xl font-bold">{church.name}</h3>
          <p className="mt-1 text-sm text-church-600">{church.address}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-sm font-bold">
            <Link href={`/paroisses/${church.slug}#celebrations`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-church-800 px-4 text-white hover:bg-church-600">
              <Clock aria-hidden="true" size={16} /> Horaires
            </Link>
            <a href={parishDirections(church.coordinates)}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-church-100 px-4 hover:bg-church-50">
              <Navigation aria-hidden="true" size={16} /> Itinéraire
              <span className="sr-only">sur Google Maps (nouvel onglet)</span>
            </a>
          </div>
        </div>
      </div>
      <ol className="grid gap-2">
        {churches.map(({ slug, name, address }, index) => (
          <li key={slug} className={`flex items-center rounded-2xl border bg-white p-2 ${selected === index ? "border-church-700" : "border-church-100"}`}>
            <button type="button" onClick={() => select(index)} aria-pressed={selected === index}
              className="flex h-full flex-1 cursor-pointer items-center gap-3 rounded-xl p-2 text-left hover:bg-church-50">
              <span className={`grid size-9 shrink-0 place-items-center rounded-full font-bold ${selected === index ? "bg-amber-300 text-church-900" : "bg-church-800 text-white"}`}>
                {index + 1}
              </span>
              <span>
                <span className="block font-serif text-lg font-bold">{name}</span>
                <span className="mt-1 block text-sm text-church-600">{address}</span>
              </span>
            </button>
            <Link href={`/paroisses/${slug}`} aria-label={`Voir la paroisse : ${name}`}
              className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-church-50">
              <ArrowUpRight aria-hidden="true" size={20} />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
