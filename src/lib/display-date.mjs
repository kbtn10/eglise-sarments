// Fixer aussi le fuseau : le serveur et le navigateur doivent afficher le même jour.
const options = { timeZone: "Europe/Brussels", day: "2-digit", month: "2-digit", year: "numeric" }
const date = new Intl.DateTimeFormat("fr-BE", options)
const dateTime = new Intl.DateTimeFormat("fr-BE", { ...options, hour: "2-digit", minute: "2-digit" })

export function displayDate(value, withTime = false) {
  if (!value) return "—"
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) return "—"
  return (withTime ? dateTime : date).format(parsed)
}
