import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { MessageCircle, Phone, Mail, BookOpen, Sparkles, Heart, ChevronRight, UserCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Catéchuménat des adultes",
  description: "Devenir chrétien adulte à Forest : baptême, communion et confirmation des adultes.",
}

export default function CatechumenatAdultesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#fafafa] pb-24">
        
        {/* HERO SECTION - Ambiance de sérénité */}
        <section className="relative h-[45vh] bg-church-800 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=2000')] bg-cover bg-center"></div>
          <div className="container relative z-10 px-4 text-center text-white">
            <Sparkles className="h-12 w-12 text-amber-300 mx-auto mb-6 opacity-80" />
            <h1 className="text-4xl md:text-7xl font-serif font-bold tracking-tight">
              Devenir Chrétien
            </h1>
            <p className="mt-4 text-xl md:text-2xl font-medium opacity-90 italic">« Le catéchuménat des adultes »</p>
          </div>
        </section>

        <div className="container mx-auto px-4 mt-[-40px] relative z-20">
          <div className="max-w-5xl mx-auto space-y-16">
            
            {/* SECTION 1 : VOUS RECONNAISSEZ-VOUS ? */}
            <section className="bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl border border-slate-50">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-church-800 mb-10 text-center italic">
                Peut-être vous posez-vous ces questions...
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <QuestionCard text="Vous avez entendu parler de Jésus-Christ et voudriez en savoir plus ?" />
                <QuestionCard text="Vous n’êtes pas baptisé et vous vous posez la question du Baptême ?" />
                <QuestionCard text="Vous êtes baptisé mais n'avez pas reçu la Confirmation ou l'Eucharistie ?" />
                <QuestionCard text="Vous vous posez simplement la question de Dieu dans votre vie ?" />
              </div>
            </section>

            {/* SECTION 2 : EXPLICATION DU PARCOURS */}
            <section className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-church-900 leading-tight">
                  Recevoir les sacrements à l'âge adulte
                </h2>
                <div className="h-1 w-20 bg-amber-500 rounded-full"></div>
                <p className="text-xl text-slate-600 leading-relaxed italic">
                  "Pour nos communautés, c’est une joie d’accueillir des adultes qui demandent de devenir chrétien."
                </p>
                <p className="text-lg text-slate-500 leading-relaxed">
                  Qu'il s'agisse d'un cheminement personnel ou d'une question qui se pose à l'occasion de la catéchèse de votre enfant, nous vous accompagnons. 
                  Ce parcours, appelé <strong>catéchuménat</strong>, dure généralement deux ans pour vous permettre de cheminer à votre rythme.
                </p>
              </div>
              <div className="bg-church-50 p-8 rounded-[3rem] border border-church-100 flex flex-col justify-center text-center">
                 <BookOpen className="h-16 w-16 text-church-800 mx-auto mb-6" />
                 <h3 className="text-2xl font-serif font-bold text-church-800 mb-4">Un cheminement sur-mesure</h3>
                 <p className="text-slate-500">Un accompagnement spécifique adapté à votre histoire et vos attentes.</p>
              </div>
            </section>

            {/* SECTION 3 : LES CONTACTS (VOS PHOTOS ICI) */}
            <section className="space-y-10">
              <div className="text-center">
                <h2 className="text-3xl font-serif font-bold text-church-800">L'équipe d'accompagnement</h2>
                <p className="text-slate-400 mt-2">N'hésitez pas à nous contacter pour en savoir plus</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* Christian */}
                <ProfileCard 
                  img="/christian.jpg" // Place ton image dans public/christian.jpg
                  name="Christian Van Robaeys"
                  role="Diacre"
                  phone="0477 / 69.01.20"
                  email="cvrdia@outlook.be"
                />
                {/* Marie */}
                <ProfileCard 
                  img="/marie.jpg" // Place ton image dans public/marie.jpg
                  name="Marie de Wilde"
                  role="Animatrice pastorale"
                  phone="0476 / 81.39.62"
                  email="mariedewilde@sarmentsforestois.be"
                  bgColor="bg-church-50"
                />
              </div>
            </section>

            {/* SECTION 4 : NOURRIR LA FOI */}
            <section className="bg-church-900 text-white p-8 md:p-20 rounded-[4rem] shadow-2xl relative overflow-hidden">
               <div className="relative z-10">
                  <h2 className="text-3xl md:text-5xl font-serif font-bold mb-10">Nourrir et approfondir la foi</h2>
                  <div className="grid md:grid-cols-3 gap-8">
                    <Activity icon={<Heart />} title="Messes dominicales" text="Le premier lieu pour nourrir sa foi et rencontrer la communauté." />
                    <Activity icon={<BookOpen />} title="Groupe biblique" text="Partager et découvrir les textes de la Bible ensemble." />
                    <Activity icon={<MessageCircle />} title="Soirées 'Vous avez dit Jésus ?'" text="Des temps d'échange et de réflexion réguliers." />
                  </div>
               </div>
               <div className="absolute top-0 right-0 opacity-5 -mr-16 -mt-16">
                  <UserCircle className="h-64 w-64" />
               </div>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

// COMPOSANTS INTERNES
function QuestionCard({ text }) {
  return (
    <div className="flex items-start gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100 group hover:bg-church-800 hover:text-white transition-all duration-300">
      <ChevronRight className="h-6 w-6 text-amber-500 mt-1 shrink-0 group-hover:translate-x-1 transition-transform" />
      <p className="text-lg font-medium leading-relaxed">{text}</p>
    </div>
  )
}

function ProfileCard({ img, name, role, phone, email, bgColor = "bg-white" }) {
  return (
    <div className={`${bgColor} p-8 rounded-[3rem] shadow-xl border border-slate-100 flex flex-col md:flex-row items-center gap-8 group transition-all hover:shadow-2xl`}>
      <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg shrink-0">
        <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      </div>
      <div className="text-center md:text-left space-y-4">
        <div>
          <h3 className="text-2xl font-serif font-bold text-church-800">{name}</h3>
          <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">{role}</p>
        </div>
        <div className="space-y-2">
          <a href={`tel:${phone}`} className="flex items-center justify-center md:justify-start gap-2 text-church-600 font-bold hover:text-church-900 transition-colors">
            <Phone className="h-4 w-4" /> {phone}
          </a>
          <a href={`mailto:${email}`} className="flex items-center justify-center md:justify-start gap-2 text-slate-500 hover:text-church-900 transition-colors text-sm truncate">
            <Mail className="h-4 w-4" /> {email}
          </a>
        </div>
      </div>
    </div>
  )
}

function Activity({ icon, title, text }) {
  return (
    <div className="space-y-4 p-6 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
      <div className="text-amber-400 h-8 w-8">{icon}</div>
      <h4 className="text-xl font-bold text-white">{title}</h4>
      <p className="text-church-100/70 text-sm leading-relaxed">{text}</p>
    </div>
  )
}