import { calendarParts, eventPayload } from "./event-date.mjs"
import { displayDate } from "./display-date.mjs"

const localDay = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Brussels", year: "numeric", month: "2-digit", day: "2-digit",
})

export function today(now = new Date()) {
  return localDay.format(now)
}

export function publicationState(item, day = today()) {
  if (item.is_draft) return "draft"
  if (item.publish_on && item.publish_on > day) return "scheduled"
  const end = item.expires_on || item.agenda_end || item.agenda_date || item.event_end || item.event_date
  if (item.is_archived || (end && end.slice(0, 10) < day)) return "archived"
  return "live"
}

export function readable(item, day = today()) {
  return item && ["live", "archived"].includes(publicationState(item, day))
}

export function articlePath(post) {
  return "/vie-unite/news/" + (post.template_slug || post.id)
}

export function newsSections(rows, day = today()) {
  const date = p => p.publish_on || today(new Date(p.created_at))
  const visible = rows.filter(p => readable(p, day)).sort((a, b) =>
    date(b).localeCompare(date(a)) || Date.parse(b.created_at) - Date.parse(a.created_at) ||
    String(a.id).localeCompare(String(b.id)))
  const current = visible.filter(p => publicationState(p, day) === "live")
  const archives = visible.filter(p => publicationState(p, day) === "archived")
  const banner = current.find(p => p.is_banner)
  const others = current.filter(p => p !== banner)
  const lead = others.find(p => p.is_featured) || others[0]
  const home = lead ? [lead, ...others.filter(p => p !== lead).slice(0, 2)] : []
  return { current, archives, banner, home }
}

export function eventCategory(category) {
  return category?.trim().toLowerCase().replace(/[éèêë]/g, "e") === "evenement"
}

// Les anciens articles (et ceux décochés explicitement) restent hors agenda.
export function defaultAgenda(category, existing) {
  return eventCategory(category) && (!eventCategory(existing?.category) || !!existing?.agenda_date)
}

export function linkedEvent(post) {
  if (!post.agenda_date || !eventCategory(post.category)) return null
  const time = value => value?.slice(0, 5).replace(":", " h ")
  const hours = [post.agenda_start_time, post.agenda_end_time].filter(Boolean).map(time).join(" – ")
  return {
    id: "news:" + post.id, sourceId: post.id, href: articlePath(post),
    title: post.title, category: post.category, description: post.excerpt,
    event_date: post.agenda_date, event_end: post.agenda_end,
    start_time: post.agenda_start_time, location: [post.agenda_location, hours].filter(Boolean).join(" · "),
    publish_on: post.publish_on, is_draft: post.is_draft, is_archived: post.is_archived,
  }
}

export function agendaRows(events, news) {
  return [...events, ...news.map(linkedEvent).filter(Boolean)].sort((a, b) =>
    (a.event_date || "").localeCompare(b.event_date || "") ||
    (a.start_time || "").localeCompare(b.start_time || ""))
}

export function agendaSections(rows, day = today()) {
  const visible = rows.filter(e => readable(e, day))
  const upcoming = visible.filter(e => e.event_date && publicationState(e, day) === "live")
    .sort((a, b) => a.event_date.localeCompare(b.event_date))
  const past = visible.filter(e => e.sourceId ? (e.event_end || e.event_date) < day
    : !e.event_date || publicationState(e, day) === "archived")
    .sort((a, b) => (b.event_end || b.event_date || "").localeCompare(a.event_end || a.event_date || ""))
  return { upcoming, past }
}

export function dateRange(event) {
  const start = displayDate(event.event_date)
  return event.event_end && event.event_end !== event.event_date
    ? start + " – " + displayDate(event.event_end) : start
}

// Le formulaire du dashboard et la commande locale partagent les mêmes règles.
export function publicationPayload(kind, form, existing = null, day = today()) {
  const field = key => String(form.get(key) ?? "").trim()
  const date = key => {
    const value = field(key)
    if (value && !calendarParts(value)) throw new Error("Date invalide.")
    return value || null
  }
  const publish_on = date("publish_on")
  const is_draft = field("is_draft") === "on"
  const base = { publish_on, is_draft, is_archived: !is_draft && !!existing?.is_archived }
  if (!field("title") || !field("category")) throw new Error("Renseignez le titre et la catégorie.")
  if (kind === "event") {
    const start = date("event_date")
    const event_end = date("event_end")
    if (!start || !field("location")) throw new Error("Précisez la date, le lieu et l’heure.")
    if (event_end && event_end < start) throw new Error("La fin précède le début de l’événement.")
    if (publish_on && publish_on > (event_end || start)) throw new Error("La publication est prévue après l’événement.")
    return { ...eventPayload(form), ...base, event_end }
  }
  const expires_on = date("expires_on")
  const agenda = { agenda_date: null, agenda_end: null, agenda_start_time: null, agenda_end_time: null, agenda_location: null }
  if (eventCategory(field("category")) && field("show_in_agenda") === "on") {
    const start = date("agenda_date")
    const end = date("agenda_end")
    const location = field("agenda_location")
    const time = key => {
      const t = field(key)
      if (!t) return null
      if (!/^(?:[01]\d|2[0-3]):[0-5]\d(?::00)?$/.test(t)) throw new Error("Heure invalide.")
      return t.slice(0, 5)
    }
    const from = time("agenda_start_time")
    const to = time("agenda_end_time")
    if (!start || !location) throw new Error("Précisez la date et le lieu pour l’agenda.")
    if (end && end < start) throw new Error("La fin précède le début de l’événement.")
    if (to && (!from || ((end || start) === start && to <= from)))
      throw new Error("Vérifiez les heures de début et de fin de l’événement.")
    if (publish_on && publish_on > (end || start)) throw new Error("Publication prévue après l’événement.")
    if (expires_on && expires_on < (end || start)) throw new Error("L’actualité doit rester visible jusqu’au dernier jour de l’événement.")
    Object.assign(agenda, { agenda_date: start, agenda_end: end, agenda_location: location,
      agenda_start_time: from, agenda_end_time: to })
  }
  if (expires_on && expires_on < (publish_on || existing?.created_at?.slice(0, 10) || day))
    throw new Error("La fin précède la publication.")
  const prominence = field("prominence")
  if (!["normal", "featured", "banner"].includes(prominence)) throw new Error("Choisissez une visibilité.")
  if (prominence === "banner" && !expires_on) throw new Error("Indiquez une date de fin pour le bandeau.")
  if (!field("excerpt") || (!existing?.template_slug && !field("content")))
    throw new Error("Renseignez le résumé et le contenu.")
  const image = field("image_url")
  if (image && !/^(https:\/\/|\/(?!\/))/i.test(image)) throw new Error("Utilisez une image HTTPS ou un chemin du site.")
  return {
    ...base, ...agenda, title: field("title"), category: field("category"), excerpt: field("excerpt"),
    content: field("content"), image_url: image || null, expires_on,
    is_banner: prominence === "banner", is_featured: prominence === "featured",
  }
}

export function archiveChange(item, day = today()) {
  if (publicationState(item, day) === "live") return { is_archived: true }
  if (publicationState(item, day) !== "archived") throw new Error("Publication indisponible.")
  if ("event_date" in item || item.agenda_date) {
    const last = item.agenda_end || item.agenda_date || item.event_end || item.event_date
    if (!last || last < day)
      throw new Error("Modifiez les dates avant de remettre cet événement à l’affiche.")
    return { is_archived: false }
  }
  return { is_archived: false, publish_on: day, expires_on: null, is_featured: false, is_banner: false }
}

export async function savePublication(client, table, payload, id) {
  const query = id == null ? client.from(table).insert(payload) : client.from(table).update(payload).eq("id", id)
  const { data, error } = await query.select("id").single().abortSignal(AbortSignal.timeout(20000))
  if (error || data?.id == null || (id != null && String(data.id) !== String(id)))
    throw new Error("Enregistrement non confirmé. Vérifiez la liste avant de réessayer.")
  return data.id
}
