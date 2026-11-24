const MONTHS = ['JANV', 'FÉVR', 'MARS', 'AVR', 'MAI', 'JUIN', 'JUIL', 'AOÛT', 'SEPT', 'OCT', 'NOV', 'DÉC']

// Calendar dates, not instants: never convert through the browser's timezone.
export function calendarParts(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const [year, month, day] = value.split('-').map(Number)
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
  const lengths = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  if (year < 1 || month < 1 || month > 12 || day < 1 || day > lengths[month - 1]) return null
  return { day: String(day), month: MONTHS[month - 1] }
}

export function eventDateParts(event) {
  return calendarParts(event.event_date) || { day: event.day || '—', month: event.month || '' }
}

export function eventPayload(formData) {
  const date = formData.get('event_date')
  const parts = calendarParts(date)
  if (!parts) throw new Error('INVALID_EVENT_DATE')
  return {
    title: formData.get('title'), description: formData.get('description'),
    category: formData.get('category'), location: formData.get('location'),
    event_date: date, ...parts,
  }
}

export async function saveEvent(client, payload, id) {
  const table = client.from('events')
  const query = id == null ? table.insert([payload]) : table.update(payload).eq('id', id)
  const { data, error, status } = await query.select('id').single().abortSignal(AbortSignal.timeout(20000))
  if (error || status !== (id == null ? 201 : 200) || data?.id == null || (id != null && String(data.id) !== String(id)))
    throw new Error('EVENT_SAVE_UNCONFIRMED')
}
