"use client"
import { useState } from "react"
import { supabaseBrowser as supabase } from "@/lib/supabase-browser"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Lock } from "lucide-react"
import AccessibilityToggle from "@/components/AccessibilityToggle"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      toast.error("Erreur de connexion : " + error.message)
    } else {
      toast.success("Bienvenue !")
      router.push("/admin/dashboard")
    }
    setLoading(false)
  }

  const inputClass =
    "w-full h-11 border border-[#E2E8F0] rounded-lg px-4 bg-white text-[#1E293B] placeholder:text-[#94A3B8] outline-none focus:border-[#3B82F6] focus:ring-[3px] focus:ring-[#3B82F6]/20 transition-all"

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] border border-[#E2E8F0] animate-in fade-in duration-300">
        <div className="flex justify-end"><AccessibilityToggle /></div>
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#3B82F6] text-white mb-4">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-semibold text-[#1E293B]">Espace Secrétariat</h1>
          <p className="text-sm text-[#64748B] mt-1">Connectez-vous pour gérer le site</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#475569] mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="vous@example.com"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#475569] mb-1.5">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className={inputClass}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-60 text-white rounded-lg h-11 font-medium transition-colors mt-2"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  )
}
