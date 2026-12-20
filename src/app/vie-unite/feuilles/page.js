import { supabase } from "@/lib/supabase";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EditorialBanner from "@/components/EditorialBanner";
import { Calendar, Download, FileText, Image as ImageIcon } from "lucide-react";

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Feuilles de semaine",
  description:
    "Les feuilles de semaine de l'unité pastorale des Sarments Forestois à Forest : à consulter et à télécharger.",
}

// Le secrétariat dépose indifféremment une photo ou un PDF : on adapte
// l'affichage au type de fichier plutôt que d'imposer un format.
function estPdf(url) {
  return (url || "").split("?")[0].toLowerCase().endsWith(".pdf")
}

function formatSemaine(date) {
  if (!date) return ""
  return new Intl.DateTimeFormat("fr-BE", {
    timeZone: "Europe/Brussels",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date))
}

export default async function FeuillesPage() {
  const { data: feuilles } = await supabase
    .from('feuilles')
    .select('*')
    .order('date_semaine', { ascending: false });

  const [derniere, ...archives] = feuilles || []

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <EditorialBanner
          image="/bannieres/feuilles-de-semaine.webp"
          title="Feuilles de semaine"
          description="Retrouvez chaque semaine la feuille de notre Unité Pastorale, à consulter en ligne ou à télécharger."
          icon={FileText}
          focus="28% 44%"
        />

        <div className="container mx-auto px-4 py-16">

          {!derniere && (
            <div className="max-w-2xl mx-auto bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-12 text-center">
              <FileText className="h-12 w-12 text-slate-300 mx-auto mb-6" />
              <h2 className="text-2xl font-serif font-bold text-church-800 mb-3">
                Aucune feuille pour le moment
              </h2>
              <p className="text-slate-500">
                La feuille de la semaine sera publiée ici dès qu'elle sera disponible.
              </p>
            </div>
          )}

          {derniere && (
            <section className="max-w-4xl mx-auto mb-20">
              <div className="flex items-center gap-2 text-xs font-bold text-church-600 uppercase tracking-widest mb-4 justify-center">
                <Calendar className="h-3 w-3" /> Semaine du {formatSemaine(derniere.date_semaine)}
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-church-800 text-center mb-10">
                {derniere.titre}
              </h2>

              <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
                {estPdf(derniere.file_url) ? (
                  <object
                    data={derniere.file_url}
                    type="application/pdf"
                    className="w-full h-[70vh] min-h-[500px]"
                    aria-label={derniere.titre}
                  >
                    {/* Les navigateurs mobiles n'affichent pas les PDF en ligne : on
                        garantit toujours un accès par le lien ci-dessous. */}
                    <div className="p-12 text-center">
                      <FileText className="h-10 w-10 text-slate-300 mx-auto mb-4" />
                      <p className="text-slate-500">
                        L'aperçu n'est pas disponible sur cet appareil.
                      </p>
                    </div>
                  </object>
                ) : (
                  <img
                    src={derniere.file_url}
                    alt={derniere.titre}
                    className="w-full h-auto"
                  />
                )}
              </div>

              <div className="mt-8 text-center">
                <a
                  href={derniere.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-church-800 text-white px-8 py-4 rounded-2xl font-bold hover:bg-church-700 transition-colors shadow-lg"
                >
                  <Download className="h-5 w-5" /> Ouvrir la feuille
                </a>
              </div>
            </section>
          )}

          {archives.length > 0 && (
            <section className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-serif font-bold text-church-800 mb-8 text-center">
                Les semaines précédentes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {archives.map((f) => (
                  <a
                    key={f.id}
                    href={f.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all p-6 flex items-center gap-5"
                  >
                    <div className="bg-church-50 p-4 rounded-2xl text-church-800 shrink-0">
                      {estPdf(f.file_url) ? <FileText className="h-6 w-6" /> : <ImageIcon className="h-6 w-6" />}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-church-800 truncate group-hover:text-church-600 transition-colors">
                        {f.titre}
                      </p>
                      <p className="text-sm text-slate-400">
                        Semaine du {formatSemaine(f.date_semaine)}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

        </div>
      </main>
      <Footer />
    </>
  );
}
