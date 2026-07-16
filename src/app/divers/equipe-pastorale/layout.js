// La page est un Client Component et ne peut donc pas exporter de metadata.
// Ce layout, lui, reste côté serveur et s'en charge.
export const metadata = {
  title: "Équipe pastorale",
  description:
    "Les prêtres et les membres de l'équipe pastorale des Sarments Forestois à Forest : qui contacter et comment.",
}

export default function EquipePastoraleLayout({ children }) {
  return children
}
