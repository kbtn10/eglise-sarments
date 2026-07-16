// La page est un Client Component (formulaire + state) et ne peut donc pas
// exporter de metadata. Ce layout, lui, reste côté serveur et s'en charge.
export const metadata = {
  title: "Intentions de prière",
  description:
    "Confiez une intention de prière à l'unité pastorale des Sarments Forestois : votre demande sera portée par la communauté de Forest.",
}

export default function IntentionsLayout({ children }) {
  return children
}
