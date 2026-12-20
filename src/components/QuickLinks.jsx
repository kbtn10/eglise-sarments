import Link from "next/link"
import { ArrowUpRight, BookOpen, Cross, Droplets, FileText, Heart, Mail, HandHeart, MessagesSquare } from "lucide-react"

const shortcuts = [
  [FileText, "Demander un certificat", "/divers/demande-certificat"],
  [MessagesSquare, "Rencontrer un prêtre", "/vie-unite/equipe-pastorale#coordonnees"],
  [Droplets, "Préparer un baptême", "/sacrements/bapteme"],
  [Heart, "Préparer mon mariage", "/sacrements/mariage"],
  [BookOpen, "Inscrire mon enfant à la catéchèse", "/catechese/catechese-enfants"],
  [HandHeart, "Confier une intention de prière", "/vie-unite/intentions"],
  [Cross, "Organiser des funérailles", "/sacrements/funerailles"],
  [Mail, "Contacter le secrétariat", "/#contact"],
]

export default function QuickLinks() {
  return (
    <section id="je-souhaite" aria-labelledby="quick-title" className="container mx-auto scroll-mt-20 px-4 py-12 md:py-16">
      <h2 id="quick-title" className="mb-7 text-center font-serif text-4xl font-bold text-church-800">
        Je souhaite…
      </h2>
      <ul className="grid gap-2 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {shortcuts.map(([Icon, label, href]) => (
          <li key={href}>
            <Link href={href} className="group flex h-full items-center gap-3 rounded-2xl border border-church-100 bg-white p-3 font-semibold text-church-800 transition-colors hover:border-church-600 focus-visible:outline-offset-2 sm:p-4">
              <span className="rounded-xl bg-church-50 p-2.5 transition-colors group-hover:bg-church-800 group-hover:text-white">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              {label}
              <ArrowUpRight aria-hidden="true" className="ml-auto size-4 shrink-0 text-church-600" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
