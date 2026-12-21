import Link from "next/link"

export default function ArchiveNav({ archive, path, labels }) {
  return (
    <nav aria-label="Période" className="mb-9 flex flex-wrap justify-center gap-2">
      {labels.map((label, index) => (
        <Link key={label} href={index ? path + "?archives=1" : path}
          aria-current={archive === Boolean(index) ? "page" : undefined}
          className="rounded-full border border-church-100 bg-white px-5 py-3 text-sm font-bold text-church-800 hover:bg-church-100 aria-[current=page]:bg-church-800 aria-[current=page]:text-white">
          {label}
        </Link>
      ))}
    </nav>
  )
}
