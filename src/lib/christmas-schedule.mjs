export const CHRISTMAS_SCHEDULE_ID = "29c467ab-fbd5-4db4-bf05-4d043e2b51e8"

const dateHeading = /^((?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s+\d{1,2}(?:er)?\s+\S+\s+\d{4})\s+—\s+(.+)$/iu
const timedEntry = /^((?:[01]?\d|2[0-3])\s*h(?:\s+[0-5]\d)?)(?:,\s*([^—]+?))?\s+—\s+(.+)$/u

// Keep Supabase as the source of truth. If the editor changes the structure,
// return null so the article displays every original paragraph as before.
export function parseChristmasSchedule(paragraphs) {
  const intro = []
  const days = []
  for (const paragraph of paragraphs) {
    const text = paragraph.trim()
    const heading = text.match(dateHeading)
    if (heading) {
      days.push({ date: heading[1], feast: heading[2], entries: [] })
      continue
    }
    const day = days.at(-1)
    if (!day) {
      intro.push(text)
      continue
    }
    const entry = text.match(timedEntry)
    if (!entry) return null
    const [, time, timeNote, description] = entry
    const cancelled = /^pas de messe\b/iu.test(description)
    const addressStart = cancelled ? -1 : description.indexOf(",")
    day.entries.push({
      time,
      timeNote,
      label: addressStart < 0 ? description : description.slice(0, addressStart),
      details: addressStart < 0 ? undefined : description.slice(addressStart + 1).trim(),
      cancelled,
    })
  }
  return days.length && days.every(day => day.entries.length) ? { intro, days } : null
}
