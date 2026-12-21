import { readFile } from "node:fs/promises"
import { createClient } from "@supabase/supabase-js"
import { archiveChange, defaultAgenda, eventCategory, publicationPayload, publicationState, savePublication } from "../src/lib/publications.mjs"

async function run() {
  const [file, flag, ...rest] = process.argv.slice(2)
  if (!file || (flag && flag !== "--apply") || rest.length)
    throw Error("Usage : node scripts/publish.mjs fichier.json [--apply]")
  const input = JSON.parse((await readFile(file, "utf8")).replace(/^\uFEFF/, ""))
  const { kind, id, action = "save" } = input
  if (!["news", "event"].includes(kind) || !["save", "archive", "republish"].includes(action))
    throw Error("Type ou action inconnu.")
  const table = kind === "news" ? "news" : "events"
  if ((action !== "save" || "id" in input) && !String(id ?? "").trim()) throw Error("Identifiant requis.")
  const fields = ["kind", "id", "action"]
  if (action === "save") fields.push("title", "category", "publish_on", "is_draft",
    ...(kind === "news" ? ["excerpt", "content", "prominence", "image_url", "expires_on",
      "show_in_agenda", "agenda_date", "agenda_end", "agenda_start_time", "agenda_end_time", "agenda_location"]
      : ["event_date", "event_end", "location", "description"]))
  if (Object.keys(input).some(k => !fields.includes(k))) throw Error("Champ inconnu dans le fichier.")
  if ("is_draft" in input && typeof input.is_draft !== "boolean") throw Error("is_draft doit être true ou false.")

  let client, existing
  if (id != null || flag) {
    const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY
    if (!url || !key) throw Error("Accès serveur Supabase requis.")
    client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
  }
  if (id != null) {
    const { data, error } = await client.from(table).select("*").eq("id", id).single()
    if (error || !data || !("publish_on" in data)) throw Error("Publication introuvable ou migration absente.")
    existing = data
  }

  let payload
  if (action === "save") {
    const values = {
      is_draft: true, prominence: existing?.is_banner ? "banner" : existing?.is_featured ? "featured" : "normal",
      ...existing, ...input,
    }
    const form = new URLSearchParams()
    for (const field of fields) form.set(field, values[field] ?? "")
    form.set("is_draft", values.is_draft ? "on" : "")
    if (kind === "news") {
      if ("show_in_agenda" in input && typeof input.show_in_agenda !== "boolean")
        throw Error("show_in_agenda doit être true ou false.")
      const details = Object.keys(input).some(k => k.startsWith("agenda_") && input[k])
      const linked = input.show_in_agenda ?? (details || defaultAgenda(values.category, existing))
      if ((linked && !eventCategory(values.category)) || (!linked && details))
        throw Error("Pour remplir l’agenda, choisissez la catégorie Événement et activez show_in_agenda.")
      form.set("show_in_agenda", linked ? "on" : "")
    }
    payload = publicationPayload(kind, form, existing)
  } else {
    if (publicationState(existing) !== (action === "archive" ? "live" : "archived"))
      throw Error("Action incompatible avec le statut actuel.")
    payload = archiveChange(existing)
  }
  console.log({ table, id: id ?? "nouveau", état: publicationState({ ...existing, ...payload }), ...payload })
  if (!flag) return console.log("Simulation : aucune écriture.")
  const saved = await savePublication(client, table, payload, id)
  console.log("Enregistré. Identifiant à conserver pour les modifications :", saved)
}

run().catch(error => {
  console.error(error instanceof SyntaxError ? "JSON invalide." : error.message)
  process.exitCode = 1
})
