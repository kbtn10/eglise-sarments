// // "use client" // On doit passer en client component pour le state de lecture
// // import { useState, useEffect } from "react"
// import { Inter, Playfair_Display } from "next/font/google";
// import "./globals.css";
// import { Toaster } from "@/components/ui/sonner"


// const inter = Inter({ 
//   subsets: ["latin"], 
//   variable: "--font-inter" 
// });

// const playfair = Playfair_Display({ 
//   subsets: ["latin"], 
//   variable: "--font-playfair" 
// });

// export const metadata = {
//   title: "Sarments Forestois - Unité Pastorale",
//   description: "Site officiel de l'unité pastorale des Sarments Forestois",
// };

// export default function RootLayout({ children }) {

//   return (
//     <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
//       <body className="font-sans antialiased text-slate-900 bg-[#fafafa]">
//         {children}
//         <Toaster position="top-center" richColors />
//       </body>
//     </html>
//   );
// }

// src/app/layout.js (Modifie le body)
"use client"
import { useState, useEffect } from "react"
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"

// 1. On définit les polices ICI (en dehors du composant)
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter" 
});

const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair" 
});

export default function RootLayout({ children }) {
  const [isLargeText, setIsLargeText] = useState(false)

  // On vérifie si l'utilisateur avait déjà activé le mode au chargement
  useEffect(() => {
    const saved = localStorage.getItem("large-text") === "true"
    setIsLargeText(saved)
  }, [])

  const toggleLargeText = () => {
    const newValue = !isLargeText
    setIsLargeText(newValue)
    localStorage.setItem("large-text", newValue)
  }

  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className={`
        ${isLargeText ? 'text-xl' : 'text-base'} 
        font-sans antialiased transition-all duration-300 bg-[#fafafa] text-slate-900
      `}>
        {children}
        
        {/* Le Toaster pour les notifications Sonner */}
        <Toaster position="top-center" richColors />
        
        {/* Bouton Flottant Accessibilité (Sauf sur les pages admin si tu veux) */}
        <button 
          onClick={toggleLargeText}
          className="fixed bottom-8 left-8 z-[100] bg-white border-2 border-church-800 text-church-800 w-14 h-14 rounded-full shadow-2xl hover:scale-110 transition-transform font-bold flex items-center justify-center gap-1 group"
          title="Agrandir le texte"
        >
          <span className="text-sm group-hover:scale-90 transition-transform">A</span>
          <span className="text-xl font-black">A</span>
        </button>
      </body>
    </html>
  )
}