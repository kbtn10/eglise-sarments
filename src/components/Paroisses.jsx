import { PAROISSES_DATA } from "@/data/paroisses-data"
import ParishExplorer from "./ParishExplorer"

export default function Paroisses() {
  const churches = Object.entries(PAROISSES_DATA).map(([slug, { name, address, coordinates }]) => ({
    slug, name, address, coordinates,
  }))

  return (
    <section id="paroisses" aria-labelledby="parish-title" className="scroll-mt-20 bg-church-50 py-12 md:py-16">
      <div className="container mx-auto max-w-6xl px-4">
        <h2 id="parish-title" className="text-center font-serif text-4xl font-bold text-church-800">
          Nos 5 paroisses
        </h2>
        <p className="mb-7 mt-3 text-center text-church-600">
          Choisissez une église sur la carte ou dans la liste.
        </p>
        <ParishExplorer churches={churches} />
      </div>
    </section>
  )
}
