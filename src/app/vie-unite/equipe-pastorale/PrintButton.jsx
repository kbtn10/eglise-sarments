"use client"

import { Printer } from "lucide-react"

export default function PrintButton() {
  return (
    <button onClick={() => window.print()} className="flex min-h-11 items-center gap-2 rounded-full border border-church-100 bg-white px-4 text-sm font-semibold text-church-700 hover:bg-church-50 print:hidden">
      <Printer aria-hidden="true" size={16} /> Imprimer
    </button>
  )
}
