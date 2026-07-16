// La page est un Client Component et ne peut donc pas exporter de metadata.
// Ce layout, lui, reste côté serveur et s'en charge.
export const metadata = {
  title: "Réconciliation",
  description:
    "Le sacrement de réconciliation à Forest : horaires des confessions, déroulement et prêtres à contacter.",
}

export default function ReconciliationLayout({ children }) {
  return children
}
