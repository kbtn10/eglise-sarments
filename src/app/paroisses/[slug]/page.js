import Link from "next/link"
import Image from "next/image"
import CelebrationTime from "@/components/CelebrationTime"
import { PAROISSES_DATA } from "@/data/paroisses-data"
import { parishDirections } from "@/lib/parish-directions.mjs"
import { notFound } from "next/navigation"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { MapPin, Clock, Info, ExternalLink, Mail, Camera, Music, Users, Home, ChevronRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export async function generateMetadata({ params }) {
  const { slug } = await params
  const data = PAROISSES_DATA[slug]
  if (!data) return {}

  return {
    title: `Paroisse ${data.name}`,
    description: `Paroisse ${data.name} à Forest — ${data.address}. Horaires des célébrations, heures d'ouverture et accès.`,
  }
}

export default async function ParoissePage({ params }) {
  const { slug } = await params
  const data = PAROISSES_DATA[slug]
  if (!data) return notFound()
  const mapsUrl = parishDirections(data.coordinates)

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <header className="parish-banner relative isolate overflow-hidden flex min-h-72 items-center justify-center bg-church-900 px-4 py-20 md:min-h-96">
          <Image src={data.image} alt="" fill priority sizes="100vw"
            className="banner-image -z-20 object-cover" style={{ objectPosition: data.photo.focus }} />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-church-900/80 via-church-900/50 to-church-900/15" />
          <h1 className="text-center font-serif text-4xl font-bold text-balance text-white drop-shadow-lg md:text-6xl">
            {data.name}
          </h1>
          <p className="absolute right-4 bottom-3 left-4 text-right text-xs text-white">
            Photo : <a className="underline underline-offset-2" href={data.photo.source}>{data.photo.credit}</a>
            {data.photo.licence && <> · <a className="underline underline-offset-2" href={data.photo.licenceUrl}>{data.photo.licence}</a></>}
          </p>
        </header>

        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* COLONNE GAUCHE */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* HORAIRES & OUVERTURES */}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <section id="celebrations" className="scroll-mt-24 bg-church-50 p-5 sm:p-8 rounded-[2.5rem] border border-church-100 shadow-sm">
                  <h2 className="text-2xl font-serif font-bold text-church-800 mb-6 flex items-center gap-2">
                    <Clock className="text-church-600 h-5 w-5" /> Célébrations
                  </h2>
                  <div className="space-y-4">
                    {data.celebrations.map((c, i) => (
                      <div key={i} className="flex flex-wrap justify-between gap-2 items-start border-b border-church-200/30 pb-3 last:border-0">
                        <div>
                          <p className="font-bold text-church-900">{c.day}</p>
                          <p className="text-sm text-slate-600">{c.info}</p>
                        </div>
                        <span className="font-serif font-bold text-church-700"><CelebrationTime celebration={c} /></span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="bg-slate-50 p-5 sm:p-8 rounded-[2.5rem] border border-slate-100">
                  <h2 className="text-2xl font-serif font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Info className="text-slate-400 h-5 w-5" /> Ouvertures
                  </h2>
                  <div className="space-y-4">
                    {data.ouvertures.map((o, i) => (
                      <div key={i} className="flex flex-wrap justify-between gap-2 items-center border-b border-slate-200 pb-3 last:border-0">
                        <p className="font-medium text-slate-700">{o.day}</p>
                        <span className="font-bold text-slate-600">{o.time}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

{/* FEATURE CARD (Panorama, Musique, ou Communauté) */}
{/* FEATURE CARD (Panorama, Musique, Communauté ou Lien Externe) */}
{(data.panorama || data.feature_card) && (
  <section className="relative overflow-hidden bg-church-800 text-white p-10 rounded-[3rem] shadow-2xl group">
    
    {/* LOGIQUE DES ICÔNES DE FOND */}
    {data.panorama && (
      <Camera className="absolute -right-4 -bottom-4 h-40 w-40 opacity-5 group-hover:scale-110 transition-transform duration-500" />
    )}
    {data.feature_card?.icon === "music" && (
      <Music className="absolute -right-4 -bottom-4 h-40 w-40 opacity-5 group-hover:scale-110 transition-transform duration-500" />
    )}
    {data.feature_card?.icon === "users" && (
      <Users className="absolute -right-4 -bottom-4 h-40 w-40 opacity-5 group-hover:scale-110 transition-transform duration-500" />
    )}
    {data.feature_card?.icon === "home" && (
      <Home className="absolute -right-4 -bottom-4 h-40 w-40 opacity-5 group-hover:scale-110 transition-transform duration-500" />
    )}
    {data.feature_card?.icon === "external" && (
      <ExternalLink className="absolute -right-4 -bottom-4 h-40 w-40 opacity-5 group-hover:scale-110 transition-transform duration-500" />
    )}
    
    <h2 className="text-3xl font-serif font-bold mb-6 italic">
      {data.panorama?.title || data.feature_card?.title}
    </h2>
    
    <p className="text-xl text-church-100 mb-8 leading-relaxed max-w-2xl">
      {data.panorama?.description || data.feature_card?.description}
    </p>
    
    {data.feature_card?.linkUrl?.startsWith("/") && (
      <Link href={data.feature_card.linkUrl}
        className="relative inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-church-800 hover:bg-church-50">
        {data.feature_card.linkText} <ChevronRight aria-hidden="true" size={18} />
      </Link>
    )}
  </section>
)}

              {/* VISITES GUIDÉES */}
              {data.visites && (
                <section className="bg-white border-2 border-slate-50 rounded-[2.5rem] p-10 flex flex-col md:flex-row gap-8 items-center shadow-sm">
                  {data.visites.poster ? (
                    <div className="w-full md:w-2/5 shrink-0 overflow-hidden rounded-3xl border border-slate-100 shadow-md bg-white">
                      <img
                        src={data.visites.poster}
                        alt={data.visites.posterAlt || `Affiche - ${data.visites.title}`}
                        className="w-full h-auto"
                      />
                    </div>
                  ) : (
                    <div className="bg-church-50 p-6 rounded-full">
                      <Users className="h-10 w-10 text-church-600" />
                    </div>
                  )}
                  <div className="flex-grow text-center md:text-left">
                    <h2 className="text-2xl font-serif font-bold text-church-800 mb-2">{data.visites.title}</h2>
                    <p className="text-slate-500 mb-4">{data.visites.description}</p>
                    {data.visites.contact_name && (
                      <p className="text-sm font-bold text-church-900 mb-3">Contact : {data.visites.contact_name}</p>
                    )}
                    <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm font-bold">
                      {data.visites.phone && (
                        <a href={`tel:${data.visites.phone.replace(/[^0-9+]/g, '')}`} className="flex items-center gap-1 text-church-800 hover:text-church-600 transition-colors">
                          <Phone className="h-4 w-4"/> {data.visites.phone}
                        </a>
                      )}
                      {data.visites.email && (
                        <a href={`mailto:${data.visites.email}`} className="flex items-center gap-1 text-church-800 hover:text-church-600 transition-colors break-all">
                          <Mail className="h-4 w-4"/> {data.visites.email}
                        </a>
                      )}
                    </div>
                    {data.visites.pdf && (
                      <Button asChild className="mt-6 bg-church-800 text-white rounded-2xl h-12 px-6 font-bold">
                        <a href={data.visites.pdf} target="_blank" rel="noopener noreferrer">
                          Ouvrir l’affiche en PDF <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </section>
              )}

              {/* HISTOIRE */}
              <section className="prose prose-slate lg:prose-xl max-w-none">
                <h2 className="text-3xl font-serif font-bold text-church-800 mb-6 border-b pb-4">{data.history.title}</h2>
                <div className="text-slate-600 leading-relaxed text-lg whitespace-pre-line">
                  {data.history.content}
                </div>
                {data.history.sourceUrl && (
                  <p className="mt-6 text-sm text-slate-500 not-prose">
                    Source :{" "}
                    <a
                      href={data.history.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-church-700 font-semibold hover:text-church-900 hover:underline"
                    >
                      {data.history.sourceLabel || data.history.sourceUrl}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </p>
                )}
              </section>
            </div>

            {/* SIDEBAR DROITE */}
            <div className="lg:col-span-4 space-y-8">
              <div className="sticky top-28 space-y-6">
                
                {/* ACCÈS */}
                <div className="bg-slate-50 p-5 sm:p-8 rounded-[2.5rem] border border-slate-100">
                  <h3 className="text-xl font-bold text-church-800 mb-6">Localisation</h3>
                  <p className="text-slate-600 mb-6 font-medium">{data.address}</p>
                  
<div className="grid grid-cols-2 gap-3 mb-8">
  {data.transports.map((t, i) => (
    <div key={i} className="flex items-center gap-2 bg-white p-2 rounded-xl border border-slate-100 shadow-sm">
      <span className={`flex items-center justify-center min-w-[32px] h-8 rounded-lg font-bold text-white text-[10px] 
        ${t.type === 'T' ? 'bg-red-500' : 
          t.type === 'B' ? 'bg-blue-600' : 
          'bg-emerald-600'}`}> {/* Couleur émeraude pour le Parking */}
        {t.type === 'P' ? 'P' : t.type + t.line}
      </span>
      <div className="flex flex-col overflow-hidden">
        <span className="text-[10px] font-bold text-slate-700 leading-none">{t.line === 'Parking' ? 'Parking' : t.line}</span>
        <span className="text-[9px] text-slate-400 truncate uppercase tracking-tighter">
          {t.type === 'P' ? 'Gratuit' : `Arrêt ${t.stop}`}
        </span>
      </div>
    </div>
  ))}
</div>

                  <Button asChild className="w-full bg-church-800 text-white rounded-2xl h-14 font-bold">
                    <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                      Itinéraire Google Maps <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>

                {/* LIENS */}
                {data.presentation_links.length > 0 && <div className="space-y-3">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest px-4">Ressources</p>
                  {data.presentation_links.map((link, i) => (
                    <a
                      key={i}
                      href={link.url}
                      target={link.url.startsWith("/") ? undefined : "_blank"}
                      rel={link.url.startsWith("/") ? undefined : "noopener noreferrer"}
                      className="flex items-center justify-between p-4 bg-white hover:bg-church-50 rounded-2xl border border-slate-100 transition-all group shadow-sm"
                    >
                      <span className="font-bold text-slate-600 group-hover:text-church-800">{link.label}</span>
                      <ChevronRight className="h-4 w-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                    </a>
                  ))}
                </div>}
              </div>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
