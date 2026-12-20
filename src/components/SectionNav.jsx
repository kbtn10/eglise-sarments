import Link from "next/link"
import { sections } from "@/data/sections.mjs"

export default function SectionNav({ section, current }) {
  const { title, pages } = sections[section]
  return (
    <nav aria-label={title} className="border-b border-church-100 bg-church-50 print:hidden">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-2 px-3 py-3 sm:flex-row sm:gap-6">
        <span className="font-serif text-lg font-bold text-church-800">{title}</span>
        <div className="grid w-full grid-cols-2 rounded-2xl border border-church-100 bg-white p-1 sm:w-auto">
          {pages.map(({ label, href, id }) => (
            <Link key={id} href={href} aria-current={current === id ? "page" : undefined}
              className="flex min-h-11 items-center justify-center rounded-xl px-2 py-2 text-center text-sm font-bold text-church-700 hover:bg-church-50 aria-[current=page]:bg-church-800 aria-[current=page]:text-white sm:px-5">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
