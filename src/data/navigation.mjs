import {
  Activity, BookOpen, Calendar, Church, Coins, Compass, Cross, Droplets, FileText, Flower2,
  Handshake, Heart, HeartHandshake, Home, LayoutGrid, Mic2, Newspaper, Sparkles, Sun, Users,
} from "lucide-react"

export const home = { label: "Accueil", href: "/" }
export const donation = { label: "Faire un don", href: "/don" }
export const contact = { label: "Contact", href: "/#contact" }

// Même ordre, mêmes destinations et libellés sur ordinateur et mobile.
export const navigation = [
  {
    label: "Paroisses",
    icon: Church,
    links: [
      { label: "Saint-Augustin", href: "/paroisses/saint-augustin" },
      { label: "Saint-Denis", href: "/paroisses/saint-denis" },
      { label: "Saint-Pie X", href: "/paroisses/saint-pie-x" },
      { label: "Ste-Marie Mère de Dieu", href: "/paroisses/sainte-marie-mere-de-dieu" },
      { label: "Saint-Curé d'Ars", href: "/paroisses/saint-cure-d-ars" },
    ],
  },
  {
    label: "Vie de l'Unité",
    icon: Users,
    links: [
      { label: "Actualités", href: "/vie-unite/news", icon: Newspaper, color: "text-church-600" },
      { label: "Feuilles de semaine", href: "/vie-unite/feuilles", icon: FileText, color: "text-church-600" },
      { label: "Agenda", href: "/vie-unite/events", icon: Calendar, color: "text-church-600" },
      { label: "Adoration", href: "/vie-unite/adoration", icon: Sun, color: "text-amber-500" },
      { label: "Intentions de prière", href: "/vie-unite/intentions", icon: Heart, color: "text-red-400" },
      { label: "Carnet de Deuil", href: "/vie-unite/funerailles", icon: Cross, color: "text-slate-400" },
      { label: "Chorales", href: "/vie-unite/chorales", icon: Mic2, color: "text-blue-500" },
      { label: "Notre équipe pastorale", href: "/vie-unite/equipe-pastorale", icon: Users, color: "text-church-600" },
    ],
  },
  {
    label: "Formation",
    icon: BookOpen,
    links: [
      { label: "Approfondir la foi", href: "/catechese/approfondir-la-foi", icon: Compass, color: "text-church-600" },
      { label: "Catéchèse enfants", href: "/catechese/catechese-enfants", icon: Users, color: "text-purple-500" },
      { label: "Catéchuménat adultes", href: "/catechese/catechumenat-adultes", icon: Users, color: "text-teal-600" },
    ],
  },
  {
    label: "Sacrements",
    icon: Cross,
    links: [
      { label: "Baptême", href: "/sacrements/bapteme", icon: Droplets, color: "text-blue-500" },
      { label: "Confirmation", href: "/sacrements/confirmation-communion", icon: Sparkles, color: "text-amber-500" },
      { label: "Mariage", href: "/sacrements/mariage", icon: Heart, color: "text-rose-500" },
      { label: "Réconciliation", href: "/sacrements/reconciliation", icon: Sun, color: "text-amber-400" },
      { label: "Vivre la maladie", href: "/vivre-la-maladie", icon: Activity, color: "text-teal-500" },
      { label: "Funérailles", href: "/sacrements/funerailles", icon: Cross, color: "text-slate-500" },
    ],
  },
  {
    label: "Divers",
    icon: LayoutGrid,
    links: [
      { label: "Demande de certificat", href: "/divers/demande-certificat", icon: FileText, color: "text-church-600" },
      { label: "Équipes relais locales", href: "/divers/equipe-relais-locale", icon: Handshake, color: "text-[#84931a]" },
      { label: "Pôle Solidarité", href: "/divers/pole-solidarite", icon: HeartHandshake, color: "text-rose-500" },
      { label: "Légion de Marie", href: "/divers/legion-de-marie", icon: Flower2, color: "text-blue-500" },
      { label: "Combien ça coûte ?", href: "/divers/combien-ca-coute", icon: Coins, color: "text-amber-600" },
      { label: "Location de salle", href: "/divers/location-salle", icon: Home, color: "text-church-600" },
    ],
  },
]
