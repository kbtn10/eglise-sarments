"use client"
import { useState, useEffect } from "react"

export default function AccessibilityToggle() {
  const [large, setLarge] = useState(false)

  useEffect(() => {
    let enabled = document.documentElement.classList.contains("large-text")
    try {
      enabled = localStorage.getItem("large-text") === "true"
    } catch { /* La préférence reste utilisable sans stockage local. */ }
    document.documentElement.classList.toggle("large-text", enabled)
    setLarge(enabled)
  }, [])

  function toggle() {
    const enabled = document.documentElement.classList.toggle("large-text")
    setLarge(enabled)
    try {
      localStorage.setItem("large-text", String(enabled))
    } catch { /* Le réglage reste actif sur la page courante. */ }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex min-h-11 min-w-11 shrink-0 items-baseline justify-center gap-0.5 self-center rounded-full border border-church-100 bg-white px-2 py-2 font-bold text-church-800 hover:border-church-600 aria-pressed:bg-church-800 aria-pressed:text-white print:hidden"
      title={large ? "Rétablir la taille du texte" : "Agrandir le texte"}
      aria-label="Agrandir le texte"
      aria-pressed={large}
    >
      <span className="text-sm">A</span>
      <span className="text-xl">A</span>
    </button>
  )
}
