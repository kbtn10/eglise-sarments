// La page est un Client Component (formulaire + state) et ne peut donc pas
// exporter de metadata. Ce layout, lui, reste côté serveur et s'en charge.
export const metadata = {
  title: "Demande de certificat",
  description:
    "Demander un certificat de baptême, de communion ou de confirmation à l'unité pastorale des Sarments Forestois à Forest.",
}

export default function DemandeCertificatLayout({ children }) {
  return children
}
