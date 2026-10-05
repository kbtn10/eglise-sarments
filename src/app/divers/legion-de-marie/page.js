import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Flower2, Clock, MapPin, Phone, Globe, HeartHandshake, Users } from "lucide-react"

export const metadata = {
  title: "Légion de Marie",
  description: "La Légion de Marie à Saint-Denis (Forest) : mouvement catholique de laïcs au service de l'Église. Réunion tous les mercredis de 15h30 à 17h.",
}

const missions = [
  "Évangélisation",
  "Visites aux personnes seules ou malades à domicile",
  "Présence dans les homes et les hôpitaux",
]

const contacts = [
  { name: "M. l'Abbé Anicet", phone: "0488 36 66 93", tel: "0488366693" },
  { name: "Mme Marie-Thérèse MISI", phone: "0465 71 07 65", tel: "0465710765" },
  { name: "M. Henri KAITE", phone: "0499 25 77 34", tel: "0499257734" },
]

export default function LegionDeMariePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pb-24">

        {/* HERO */}
        <section className="bg-church-900 py-20 text-center text-white">
          <div className="container mx-auto px-4">
            <Flower2 className="h-12 w-12 text-blue-200 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">
              La Légion de Marie
            </h1>
            <p className="text-church-100 text-lg max-w-2xl mx-auto italic">
              Des laïcs au service de l'Église, sous la conduite de Marie
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 -mt-10">
          <div className="max-w-5xl mx-auto space-y-10">

            {/* PRÉSENTATION */}
            <section className="bg-white p-8 md:p-14 rounded-[2.5rem] shadow-xl border border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <Globe className="h-6 w-6 text-church-600" />
                <p className="text-xs font-black uppercase tracking-[0.2em] text-church-600">
                  Fondée en 1921 à Dublin
                </p>
              </div>
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
                La Légion de Marie est un <strong className="text-church-800">mouvement international catholique des laïcs</strong> qui
                se mettent au service de l’Église pour collaborer à ses différentes missions.
              </p>

              <ul className="mt-8 grid gap-3 md:grid-cols-3">
                {missions.map((mission) => (
                  <li
                    key={mission}
                    className="flex items-start gap-3 rounded-2xl bg-church-50 border border-church-100 px-5 py-4 font-medium text-church-800"
                  >
                    <HeartHandshake className="h-5 w-5 text-church-600 shrink-0 mt-0.5" />
                    {mission}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-center gap-3 rounded-2xl bg-amber-50 border border-amber-100 px-5 py-4 text-amber-900">
                <Users className="h-5 w-5 shrink-0" />
                <p className="font-medium">Tout catholique baptisé peut en devenir membre.</p>
              </div>
            </section>

            {/* RÉUNION */}
            <section className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                <div className="bg-church-50 p-3 rounded-2xl text-church-600 inline-flex mb-4">
                  <MapPin className="h-6 w-6" />
                </div>
                <h2 className="font-bold text-slate-400 text-xs uppercase tracking-widest mb-1">Lieu</h2>
                <p className="font-serif font-bold text-church-900 text-2xl">Église Saint-Denis</p>
                <p className="text-slate-500 mt-1">Chaussée de Bruxelles, 26 – 1190 Forest</p>
              </div>
              <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                <div className="bg-church-50 p-3 rounded-2xl text-church-600 inline-flex mb-4">
                  <Clock className="h-6 w-6" />
                </div>
                <h2 className="font-bold text-slate-400 text-xs uppercase tracking-widest mb-1">Réunion</h2>
                <p className="font-serif font-bold text-church-900 text-2xl">Tous les mercredis</p>
                <p className="text-slate-500 mt-1">De 15h30 à 17h00</p>
              </div>
            </section>

            {/* CONTACTS */}
            <section className="bg-church-900 text-white p-8 md:p-14 rounded-[2.5rem] shadow-2xl">
              <h2 className="text-3xl font-serif font-bold mb-2">Renseignements</h2>
              <p className="text-church-100 mb-8">Pour tous renseignements, contactez l’une de ces personnes :</p>
              <div className="grid gap-4 md:grid-cols-3">
                {contacts.map((c) => (
                  <a
                    key={c.tel}
                    href={`tel:${c.tel}`}
                    className="flex flex-col gap-3 p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all"
                  >
                    <p className="font-bold text-lg">{c.name}</p>
                    <span className="inline-flex items-center gap-2 text-church-100">
                      <Phone className="h-4 w-4" /> {c.phone}
                    </span>
                  </a>
                ))}
              </div>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
