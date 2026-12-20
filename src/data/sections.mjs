// Les onglets sont des liens : chaque vue reste partageable et conserve son URL.
export const sections = {
  community: {
    title: "Vie de la communauté",
    pages: [
      { id: "news", label: "Actualités", href: "/vie-unite/news" },
      { id: "events", label: "Agenda", href: "/vie-unite/events" },
    ],
  },
  teams: {
    title: "Nos équipes",
    pages: [
      { id: "pastoral", label: "Équipe pastorale", href: "/vie-unite/equipe-pastorale" },
      { id: "local", label: "Équipes relais locales", href: "/divers/equipe-relais-locale" },
    ],
  },
  bereavement: {
    title: "Accompagnement du deuil",
    pages: [
      { id: "organize", label: "Organiser des funérailles", href: "/sacrements/funerailles" },
      { id: "notices", label: "Carnet de deuil", href: "/vie-unite/funerailles" },
    ],
  },
}
