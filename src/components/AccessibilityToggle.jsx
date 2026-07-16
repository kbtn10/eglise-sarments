"use client"
import { useState, useEffect } from "react"

// Isolé du layout racine pour que celui-ci reste un Server Component
// (condition nécessaire à l'export des metadata).
export default function AccessibilityToggle() {
  const [isLargeText, setIsLargeText] = useState(false)

  // On vérifie si l'utilisateur avait déjà activé le mode au chargement
  useEffect(() => {
    const saved = localStorage.getItem("large-text") === "true"
    setIsLargeText(saved)
  }, [])

  // La taille vit sur <body>, que le layout ne peut plus piloter par state
  useEffect(() => {
    document.body.classList.toggle("text-xl", isLargeText)
    document.body.classList.toggle("text-base", !isLargeText)
  }, [isLargeText])

  const toggleLargeText = () => {
    const newValue = !isLargeText
    setIsLargeText(newValue)
    localStorage.setItem("large-text", newValue)
  }

  return (
    <button
      onClick={toggleLargeText}
      className="fixed bottom-8 left-8 z-[100] bg-white border-2 border-church-800 text-church-800 w-14 h-14 rounded-full shadow-2xl hover:scale-110 transition-transform font-bold flex items-center justify-center gap-1 group"
      title="Agrandir le texte"
    >
      <span className="text-sm group-hover:scale-90 transition-transform">A</span>
      <span className="text-xl font-black">A</span>
    </button>
  )
}
