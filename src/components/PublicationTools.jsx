"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"
import { publicationPayload, publicationState, dateRange, today, eventCategory, defaultAgenda, linkedEvent } from "@/lib/publications.mjs"
import { displayDate } from "@/lib/display-date.mjs"
import { newsCover } from "@/lib/news-cover.mjs"

const field = "mt-1 block w-full min-w-0 rounded-lg border border-slate-300 bg-white p-2.5 text-sm"
const button = "rounded-lg border border-church-100 px-3 py-2 text-sm font-semibold text-church-800 hover:bg-church-50"
const states = {
  draft: "Brouillon", scheduled: "Programmé", archived: "Archivé", live: "En ligne",
}

function status(item) {
  const state = publicationState(item)
  if (state === "scheduled") return "Prévu le " + displayDate(item.publish_on)
  if (state === "live" && item.is_banner) return "Bandeau"
  if (state === "live" && item.is_featured) return "À la une"
  return states[state]
}

export function PublicationList({ rows, event, onEdit, onArchive, onDelete, busy }) {
  const [filter, setFilter] = useState("")
  const items = rows.filter(item => !filter || publicationState(item) === filter)
  return (
    <div className="space-y-3">
      <label className="block max-w-xs text-sm font-medium">Filtrer les publications
        <select className={field} value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">Tous les statuts</option>
          {Object.entries(states).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </label>
      {!items.length && <p className="py-8 text-slate-600">Aucun contenu à afficher.</p>}
      {items.map(item => {
        const state = publicationState(item)
        const past = event ? (!item.event_date || (item.event_end || item.event_date) < today())
          : item.agenda_date && (item.agenda_end || item.agenda_date) < today()
        return (
          <article key={item.id} className="flex flex-wrap items-center gap-3 rounded-xl border bg-white p-4">
            {!event && item.image_url && <img alt="" className="size-14 rounded-lg object-cover" src={item.image_url} />}
            <div className="min-w-0 flex-auto basis-52 wrap-anywhere">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-600">
                {item.category} · {event ? dateRange(item) : displayDate(item.publish_on || item.created_at)}
                {item.location && " · " + item.location}
                {item.expires_on && " · Fin : " + displayDate(item.expires_on)}
              </p>
              <span className="mt-2 inline-block rounded-full bg-church-50 px-3 py-1 text-xs font-bold">{status(item)}</span>
              {item.template_slug && <span className="ml-2 text-xs">Mise en page spéciale</span>}
              {item.agenda_date && <span className="ml-2 text-xs">Agenda · {dateRange(linkedEvent(item))}</span>}
              {item.sourceId && <span className="ml-2 text-xs">Lié à une actualité</span>}
            </div>
            <div className="flex flex-wrap gap-2">
              <button className={button} onClick={() => onEdit(item)}>{item.sourceId ? "Modifier l’actualité" : "Modifier"}</button>
              {!item.sourceId && (state === "live" || state === "archived") && (
                <button className={button} disabled={busy} onClick={() => past ? onEdit(item) : onArchive(item)}>
                  {state === "live" ? "Archiver" : past ? "Changer les dates" : "Republier"}
                </button>
              )}
              {!item.sourceId && !item.template_slug && <button className="p-2 text-sm text-red-700" onClick={() => onDelete(item)}>Supprimer</button>}
            </div>
          </article>
        )
      })}
    </div>
  )
}

export function NewsCategory({ item }) {
  const [category, setCategory] = useState(item?.category || "")
  const [linked, setLinked] = useState(() => defaultAgenda(category, item))
  const event = eventCategory(category)
  return <>
    <label className="block text-sm font-medium">Catégorie
      <input className={field} name="category" list="news-categories" required value={category}
        placeholder="Ex. Événement, Solidarité, Liturgie"
        onChange={e => {
          const value = e.target.value
          if (!event && eventCategory(value)) setLinked(defaultAgenda(value, item))
          setCategory(value)
        }} />
    </label>
    <datalist id="news-categories">
      <option value="Événement" /><option value="Solidarité" /><option value="Liturgie" />
    </datalist>
    {event && <fieldset className="min-w-0 space-y-3 rounded-2xl border border-church-100 bg-church-50 p-4 text-sm text-church-900">
      <label className="flex items-center gap-2 font-semibold">
        <input type="checkbox" className="size-4" name="show_in_agenda" checked={linked}
          onChange={e => setLinked(e.target.checked)} />
        Afficher dans l’agenda
      </label>
      <div hidden={!linked} className={linked ? "grid min-w-0 gap-3 sm:grid-cols-2" : ""}>
        <label className="min-w-0">Date de l’événement *
          <input className={field} type="date" name="agenda_date" required={linked} defaultValue={item?.agenda_date || ""} />
        </label>
        <label className="min-w-0">Dernier jour (facultatif)
          <input className={field} type="date" name="agenda_end" defaultValue={item?.agenda_end || ""} />
        </label>
        <label className="min-w-0">Heure de début
          <input className={field} type="time" name="agenda_start_time" defaultValue={item?.agenda_start_time?.slice(0,5) || ""} />
        </label>
        <label className="min-w-0">Heure de fin
          <input className={field} type="time" name="agenda_end_time" defaultValue={item?.agenda_end_time?.slice(0,5) || ""} />
        </label>
        <label className="min-w-0 sm:col-span-2">Lieu *
          <input className={field} name="agenda_location" required={linked} defaultValue={item?.agenda_location || ""} />
        </label>
      </div>
      {linked && <p>L’agenda reprend le titre et le résumé de l’actualité. Pas besoin de créer un second événement.</p>}
    </fieldset>}
    {item?.agenda_date && (!event || !linked) && <p className="text-sm text-amber-800">En enregistrant, vous retirerez cette fiche de l’agenda et effacerez ses dates, horaires et lieu.</p>}
  </>
}

export function PublicationOptions({ kind, item }) {
  const [preview, setPreview] = useState(null)
  const appointment = preview && linkedEvent(preview)
  const event = kind === "event"
  useEffect(() => {
    const hide = () => setPreview(null)
    const form = document.getElementById("content-form")
    form?.addEventListener("input", hide)
    return () => {
      form?.removeEventListener("input", hide)
      if (preview?.blob) URL.revokeObjectURL(preview.blob)
    }
  }, [preview])

  function showPreview(e) {
    const form = new FormData(e.currentTarget.form)
    try {
      const row = publicationPayload(kind, form, item)
      const file = form.get("image_file")
      const blob = file?.size ? URL.createObjectURL(file) : null
      setPreview({ ...row, blob })
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <fieldset className="space-y-4 rounded-2xl bg-church-50 p-4 text-sm text-church-800">
      <legend className="font-bold">Publication · heure de Bruxelles</legend>
      {!event && <label className="block">Visibilité
        <select className={field} name="prominence" defaultValue={item?.is_banner ? "banner" : item?.is_featured ? "featured" : "normal"}>
          <option value="normal">Normale</option>
          <option value="featured">À la une</option>
          <option value="banner">Bandeau exceptionnel (fin obligatoire)</option>
        </select>
      </label>}
      <label className="block">Publier à partir du
        <input type="date" name="publish_on" className={field} defaultValue={item?.publish_on || ""} />
      </label>
      <label className="block">{event ? "Dernier jour de l’événement" : "Afficher jusqu’au (inclus)"}
        <input type="date" name={event ? "event_end" : "expires_on"} className={field}
          defaultValue={(event ? item?.event_end : item?.expires_on) || ""} />
      </label>
      <p>Sans début : publication immédiate. Sans fin : {event ? "événement d’un jour." : "archivage après le dernier jour si lié à l’agenda, sinon pas d’expiration."}</p>
      <label className="flex items-center gap-2 font-semibold">
        <input className="size-4" type="checkbox" name="is_draft" defaultChecked={item?.is_draft} />
        Garder en brouillon (masqué du site)
      </label>
      {item?.is_archived && <p>Archivage manuel actif. Utilisez « Republier » dans la liste pour le lever.</p>}
      {!event && <p className="text-xs">Les fichiers envoyés sont publics, même en brouillon. Utilisez uniquement des images publiables.</p>}
      <button type="button" className={button + " bg-white"} onClick={showPreview}>Prévisualiser</button>
      {preview && <article aria-live="polite" className="space-y-3 rounded-xl bg-white p-4 wrap-anywhere">
        <p className="text-xs font-bold uppercase">{status(preview)} · {preview.category}</p>
        <h3 className="font-serif text-2xl font-bold">{preview.title}</h3>
        {appointment && <p>Agenda · {dateRange(appointment)} · {appointment.location}</p>}
        {!event && <img alt="" className="max-h-60 rounded-lg object-contain" src={preview.blob || newsCover(preview.image_url)} />}
        <p className="font-semibold">{event ? dateRange(preview) + " · " + preview.location : preview.excerpt}</p>
        <p className="whitespace-pre-line leading-relaxed">{preview.content || preview.description}</p>
        {item?.template_slug && <p>Les documents et blocs intégrés de cette page sont conservés.</p>}
      </article>}
    </fieldset>
  )
}
