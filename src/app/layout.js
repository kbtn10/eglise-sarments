import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"
import AccessibilityToggle from "@/components/AccessibilityToggle"

// 1. On définit les polices ICI (en dehors du composant)
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair"
});

export const metadata = {
  // Rend absolues les URLs des images Open Graph. À changer le jour où le site
  // passe sur son domaine propre (voir aussi baseUrl dans sitemap.js).
  metadataBase: new URL("https://eglise-sarments.vercel.app"),
  title: {
    default: "Sarments Forestois - Unité Pastorale",
    template: "%s | Sarments Forestois",
  },
  description:
    "Site officiel de l'unité pastorale des Sarments Forestois : cinq paroisses de Forest unies par la foi. Horaires des messes, sacrements, catéchèse et vie de l'unité.",
  openGraph: {
    title: "Sarments Forestois - Unité Pastorale",
    description:
      "Les cinq clochers de Forest unis par la foi : horaires des messes, sacrements, catéchèse et actualités de l'unité pastorale.",
    locale: "fr_BE",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="text-base font-sans antialiased transition-all duration-300 bg-[#fafafa] text-slate-900">
        {children}

        {/* Le Toaster pour les notifications Sonner */}
        <Toaster position="top-center" richColors />

        {/* Bouton Flottant Accessibilité */}
        <AccessibilityToggle />
      </body>
    </html>
  );
}
