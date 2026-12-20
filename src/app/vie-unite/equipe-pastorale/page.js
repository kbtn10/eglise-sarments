import Link from "next/link"
import { ArrowRight, BookOpen, Mail, MapPin, Phone, Users } from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import EditorialBanner from "@/components/EditorialBanner"
import PrintButton from "./PrintButton"

export const metadata = {
  title: "Notre équipe pastorale",
  description: "Coordonnées du secrétariat, des prêtres et de l’animatrice pastorale des Sarments Forestois à Forest.",
}

const members = [
  {
    name: "Père Charles Claver Ndandu Kwangi", initials: "CN",
    role: "Curé et responsable de l’Unité pastorale",
    phone: "0492 20 81 43", email: "claverndandu@yahoo.fr",
  },
  {
    name: "Père Anicet Placide Ngboyo Mopale", initials: "AN",
    role: "Coresponsable de l’Unité pastorale",
    phone: "0488 36 66 93", email: "placidanicet.ngboyo@gmail.com",
  },
  {
    name: "Virginie Dusenge", initials: "VD",
    role: "Animatrice pastorale",
    phone: "0495 54 02 43", email: "dusvirg@gmail.com",
  },
  {
    name: "Père Carmelo Horlador, MSP", initials: "CH",
    role: "Aumônier de la communauté philippine à Sainte-Marie Mère de Dieu",
    phone: "0472 54 33 93", email: "carmelo_horlador@yahoo.com",
  },
]

function Contacts({ phone, email }) {
  const linkStyle = "flex min-h-11 items-center gap-3 font-medium text-church-700 underline-offset-4 hover:underline print:min-h-6"
  return (
    <div className="min-w-0">
      {phone && (
        <a className={linkStyle} href={"tel:+32" + phone.replaceAll(" ", "").slice(1)}>
          <Phone aria-hidden="true" size={17} className="shrink-0" /> {phone}
        </a>
      )}
      <a className={linkStyle} href={"mailto:" + email}>
        <Mail aria-hidden="true" size={17} className="shrink-0" />
        <span className="wrap-anywhere">{email}</span>
      </a>
    </div>
  )
}

export default function EquipePastorale() {
  return (
    <>
      <div className="contents print:hidden"><Navbar /></div>
      <main className="bg-slate-50 text-church-800 print:bg-white">
        <div className="print:hidden">
          <EditorialBanner image="/bannieres/equipe-pastorale.webp" focus="62% 55%"
            title="Notre équipe pastorale" icon={Users}
            description="Une question ? Le secrétariat vous répond et vous oriente vers la bonne personne." />
        </div>
        <div className="relative mx-auto -mt-10 max-w-6xl px-4 pb-20 sm:px-8 print:mt-0 print:p-0">
          <h1 className="hidden font-serif text-2xl print:block">Notre équipe pastorale · Sarments Forestois</h1>
          <section className="grid items-center gap-4 rounded-3xl border border-church-100 bg-white p-6 shadow-md md:grid-cols-2 md:p-9 print:p-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-amber-800">Secrétariat de l’Unité pastorale</p>
              <h2 className="my-2 font-serif text-3xl font-bold">Nadine Van Robaeys</h2>
              <p className="flex items-start gap-2 text-church-600">
                <MapPin aria-hidden="true" size={18} className="mt-1 shrink-0" />
                Maison paroissiale Saint-Denis<br />Avenue Victor Rousseau 157, 1190 Forest
              </p>
            </div>
            <div className="border-t border-church-100 pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-10">
              <Contacts phone="02 344 41 17" email="secr.upsf@gmail.com" />
            </div>
          </section>
          <div id="coordonnees" className="mt-10 mb-5 scroll-mt-24 flex flex-wrap items-center justify-between gap-2 print:my-2">
            <h2 className="font-serif text-2xl font-bold md:text-3xl">L’équipe pastorale</h2>
            <PrintButton />
          </div>
          <div className="grid gap-5 md:grid-cols-2 print:grid-cols-2 print:gap-2">
            {members.map(member => (
              <article key={member.email} className="flex min-w-0 flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 print:break-inside-avoid print:p-3">
                <div className="mb-5 flex flex-1 items-start gap-4 print:mb-1">
                  <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-church-50 font-serif text-lg font-bold text-church-700 print:hidden">{member.initials}</span>
                  <div>
                    <h3 className="font-serif text-xl font-bold sm:text-2xl print:text-lg">{member.name}</h3>
                    <p className="mt-1 text-church-600">{member.role}</p>
                  </div>
                </div>
                <div className="border-t border-slate-100 pt-3 print:pt-1">
                  <Contacts phone={member.phone} email={member.email} />
                </div>
              </article>
            ))}
          </div>
          <section className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-church-50 px-6 py-4 print:mt-2 print:p-1">
            <Link href="/catechese/catechese-enfants" className="flex min-h-11 items-center gap-3 font-bold hover:underline">
              <BookOpen aria-hidden="true" size={20} /> Catéchèse des enfants <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <Contacts email="kt.upsf@gmail.com" />
          </section>
        </div>
      </main>
      <div className="print:hidden"><Footer /></div>
    </>
  )
}
