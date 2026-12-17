import test from "node:test"
import assert from "node:assert/strict"
import { parseChristmasSchedule } from "../src/lib/christmas-schedule.mjs"

const source = [
  "Toutes les célébrations sont en français.",
  "Jeudi 24 décembre 2026 — Veillée de Noël",
  "18 h — Église Saint-Denis, chaussée de Bruxelles 26, 1190 Forest. Messe de la catéchèse et des familles.",
  "18 h — Église Saint-Pie X, rue Roosendael 121, 1190 Forest.",
  "Vendredi 25 décembre 2026 — Noël",
  "0 h, dans la nuit du 24 au 25 décembre — Messe de minuit à l’église Saint-Augustin, place de l’Altitude Cent, 1190 Forest.",
  "10 h — Église Saint-Augustin, place de l’Altitude Cent, 1190 Forest.",
  "11 h — Pas de messe à l’église Saint-Pie X.",
  "11 h 30 — Église Saint-Denis, chaussée de Bruxelles 26, 1190 Forest.",
  "Vendredi 1er janvier 2027 — Sainte Marie, Mère de Dieu et Journée mondiale de la paix",
  "11 h 30 — Église Saint-Denis, chaussée de Bruxelles 26, 1190 Forest.",
]

test("the Christmas schedule preserves order, simultaneous services, details and cancellation", () => {
  const { intro, days } = parseChristmasSchedule(source)
  assert.deepEqual(intro, [source[0]])
  assert.deepEqual(days.map(day => day.date), ["Jeudi 24 décembre 2026", "Vendredi 25 décembre 2026", "Vendredi 1er janvier 2027"])
  assert.deepEqual(days[0].entries.map(entry => entry.time), ["18 h", "18 h"])
  assert.equal(days[0].entries[0].details, "chaussée de Bruxelles 26, 1190 Forest. Messe de la catéchèse et des familles.")
  assert.deepEqual(days[1].entries.map(entry => entry.time), ["0 h", "10 h", "11 h", "11 h 30"])
  assert.equal(days[1].entries[0].timeNote, "dans la nuit du 24 au 25 décembre")
  assert.equal(days[1].entries[2].cancelled, true)
  assert.equal(days[1].entries[2].label, "Pas de messe à l’église Saint-Pie X.")
  assert.equal(days[2].entries[0].label, "Église Saint-Denis")
})

test("unexpected schedule edits fall back to the full article text", () => {
  assert.equal(parseChristmasSchedule(["Juste un paragraphe"]), null)
  assert.equal(parseChristmasSchedule([...source, "Note à lire absolument."]), null)
  assert.equal(parseChristmasSchedule([...source, "Samedi 2 janvier 2027 — Autre fête"]), null)
  assert.equal(parseChristmasSchedule([...source, "25 h — Église Saint-Denis"]), null)
})
