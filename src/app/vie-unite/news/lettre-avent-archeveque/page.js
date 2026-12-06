import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import Link from "next/link"
import { ChevronLeft, Tag, FileText, ExternalLink } from "lucide-react"

export const metadata = {
  title: "Lettre de l'Avent de l'archevêque Luc Terlinden",
  description:
    "« La paix, une mission enracinée dans la grâce » : la lettre de l'Avent 2026 de Mgr Luc Terlinden, archevêque de Malines-Bruxelles.",
  openGraph: { images: ["/actualites/lettre-avent-2026-archeveque.jpg"] },
}

const PDF = "/actualites/lettre-avent-2026-archeveque.pdf"

export default function LettreAventArchevequePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 pb-24">

        <section className="bg-church-900 py-20 text-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <Link href="/vie-unite/news" className="inline-flex items-center text-church-100 hover:text-white text-sm font-bold mb-8">
              <ChevronLeft className="h-4 w-4 mr-1" /> Toutes les actualités
            </Link>
            <div className="flex items-center gap-2 text-xs font-bold text-church-100 uppercase tracking-widest mb-4">
              <Tag className="h-3 w-3" /> Diocèse • Avent 2026
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold mb-6 leading-tight">
              La lettre de l'Avent de l'archevêque Luc Terlinden : « La paix, une mission enracinée dans la grâce »
            </h1>
          </div>
        </section>

        <div className="container mx-auto px-4 max-w-4xl -mt-10 space-y-10">

          <article className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
            <img
              src="/actualites/lettre-avent-2026-archeveque.jpg"
              alt="Mgr Luc Terlinden, archevêque de Malines-Bruxelles"
              className="w-full h-auto"
            />
            <div className="p-8 md:p-14 space-y-6 text-lg text-slate-600 leading-relaxed">
              <p className="font-semibold text-church-800 text-xl">
                « <em>La paix est le premier pas vers l'hospitalité et la rencontre</em> », écrit l'archevêque de
                Malines-Bruxelles. « <em>Mais elle exige aussi un engagement concret.</em> »
              </p>

              <p>
                En ces temps de tensions croissantes, rien ne semble plus éloigné de la dureté du monde qu'un enfant.
                Alors que les journaux sont remplis de récits de luttes de pouvoir et de violences, un enfant repose dans
                la crèche, les mains ouvertes. Cette image révèle non seulement sa vulnérabilité, mais surtout l'amour sans
                limites de Dieu (<em>agapè</em>), depuis la crèche jusqu'à la croix, et au-delà de la croix.
              </p>

              <h2 className="text-2xl md:text-3xl font-serif font-bold text-church-800 pt-4">Le Prince de la Paix</h2>
              <p>
                Jésus est appelé le Prince de la paix (Is 9, 5). Le Royaume qu'il annonce n'est pas de ce monde (Jn 18, 36).
                Ses critères sont différents de ceux qui régissent notre monde. Pour les chrétiens, Jésus lui-même constitue
                la première et la plus haute référence. Son amour, qui se donne entièrement, nous montre le chemin. En
                prenant exemple sur sa manière d'agir, nous contribuons à construire le Royaume de Dieu, un Royaume d'amour.
              </p>
              <p>
                Le Prince de la paix que nous célébrons à Noël est le même qui, après sa résurrection, donne la paix à ses
                disciples (Jn 20, 19.26). Lorsqu'il les envoie en mission, il leur demande de commencer par souhaiter la
                paix à chaque maison où ils entrent (Lc 10, 5). La paix est donc à la fois un don que nous recevons et une
                mission que nous assumons chaque jour.
              </p>
              <p>
                La paix signifie davantage que l'absence de guerre ou de conflit. Comme l'affirme le Catéchisme de l'Église
                catholique : « <em>La paix terrestre est l'image et le fruit de la paix du Christ</em> » (n° 2305). Nous
                sommes invités à accueillir cette paix et à nous engager pour qu'elle devienne visible dans notre monde.
                À Noël, les anges proclament : « <em>Gloire à Dieu au plus haut des cieux, et paix sur la terre aux hommes
                qu'il aime</em> » (Lc 2, 14). Les bergers se mettent aussitôt en route pour rencontrer Jésus. Leur annonce
                les pousse à agir.
              </p>
              <p>
                Pour Jésus, la paix ouvre la voie à l'annonce de l'Évangile. Lorsque ses disciples ne sont pas accueillis,
                ils poursuivent leur chemin (Lc 10, 6). La paix est le premier pas vers l'hospitalité et la rencontre. Elle
                ouvre un espace pour l'écoute, le dialogue et les liens entre les personnes.
              </p>

              <h2 className="text-2xl md:text-3xl font-serif font-bold text-church-800 pt-4">Paix et amour</h2>
              <p>
                La paix exige aussi un engagement concret. Elle suppose le respect de la dignité des personnes et des
                peuples, la justice, la liberté de communication et la fraternité (Catéchisme de l'Église catholique,
                n° 2304). Comme le dit Isaïe : « <em>Le fruit de la justice sera la paix</em> » (Is 32, 17). Paix, justice
                et amour sont indissociables.
              </p>
              <p>
                La paix ne dépend donc pas uniquement de nos efforts pour éviter les conflits. Pour les chrétiens, elle
                commence par notre ouverture au Christ et à sa grâce. En accueillant sa paix, nous pouvons à notre tour en
                devenir les témoins et contribuer à la construire.
              </p>
              <p>
                En Jésus, Dieu se fait proche de nous, précisément dans notre vulnérabilité. Il nous montre ainsi que son
                Royaume se construit sur la paix et l'amour. Rassemblons-nous avec les bergers autour de la crèche,
                accueillons cette paix et portons-la dans le monde.
              </p>

              <p className="pt-4 font-serif font-bold text-church-900 text-xl">
                + Luc Terlinden
                <span className="block text-base font-sans font-medium text-slate-500">Archevêque de Malines-Bruxelles</span>
              </p>
            </div>
          </article>

          {/* PDF ORIGINAL */}
          <section className="bg-white p-4 md:p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 px-2">
              <h2 className="flex items-center gap-3 text-xl md:text-2xl font-serif font-bold text-church-800">
                <FileText className="h-6 w-6 text-church-600 shrink-0" /> La lettre en PDF
              </h2>
              <a href={PDF} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-church-700 hover:text-church-900">
                Ouvrir en plein écran <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <iframe
              src={`${PDF}#view=FitH`}
              title="Lettre de l'Avent de l'archevêque Luc Terlinden (PDF)"
              className="w-full h-[75vh] min-h-[500px] rounded-2xl border border-slate-100 bg-slate-100"
            />
          </section>

        </div>
      </main>
      <Footer />
    </>
  )
}
