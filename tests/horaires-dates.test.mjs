import test from "node:test"
import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import { PAROISSES_DATA } from "../src/data/paroisses-data.js"
import { displayDate } from "../src/lib/display-date.mjs"

test("les dates numériques sont belges, y compris au changement de jour à Bruxelles", () => {
  assert.equal(displayDate("2026-12-17"), "17/12/2026")
  assert.equal(displayDate("2026-12-31T23:15:00Z"), "01/01/2027")
  assert.equal(displayDate("2026-07-01T22:30:00Z"), "02/07/2026")
  assert.match(displayDate("2026-12-17T10:30:00Z", true), /^17\/12\/2026.*11:30/)
  assert.equal(displayDate(null), "—")
})

test("les cinq paroisses ont une photo locale et une messe dominicale", () => {
  for (const [slug, parish] of Object.entries(PAROISSES_DATA)) {
    assert.equal(parish.image, "/paroisses/" + slug + ".jpg")
    assert.ok(existsSync(new URL("../public" + parish.image, import.meta.url)))
    assert.ok(parish.celebrations.some(c => c.type === "sunday" && c.day === "Dimanche"))
    for (const c of parish.celebrations) {
      if (/^Messe /.test(c.info)) assert.ok(["sunday", "weekday"].includes(c.type))
    }
  }
})

test("Saint-Pie X : seule la messe anticipée change en hiver", () => {
  const masses = PAROISSES_DATA["saint-pie-x"].celebrations.filter(c => c.type)
  assert.deepEqual(masses.map(c => [c.day, c.time, c.outsideWinter]), [
    ["Mardi", "18h00", undefined],
    ["Samedi", "17h00", "18h00"],
    ["Dimanche", "11h00", undefined],
  ])
  assert.match(masses.find(c => c.day === "Dimanche").info, /sauf juillet et août/)
})

test("les créneaux d’adoration et de réconciliation sont séparés des messes", () => {
  const prayers = Object.values(PAROISSES_DATA).flatMap(p => p.celebrations).filter(c => c.prayer)
  assert.equal(prayers.filter(c => c.prayer === "adoration").length, 5)
  assert.equal(prayers.filter(c => c.prayer === "reconciliation").length, 4)
  assert.ok(prayers.every(c => !c.type && c.day && c.time))
  assert.match(prayers.find(c => c.day === "Samedi" && c.prayer === "adoration").info, /juillet et août/)
})
