import test from "node:test"
import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import { newsCover } from "../src/lib/news-cover.mjs"
import { parishDirections } from "../src/lib/parish-directions.mjs"
import { PAROISSES_DATA } from "../src/data/paroisses-data.js"

test("les actualités sans photo utilisent un visuel local sans remplacer les photos fournies", () => {
  const fallback = newsCover(null)
  assert.ok(existsSync(new URL("../public" + fallback, import.meta.url)))
  for (const empty of [undefined, "", "   "]) assert.equal(newsCover(empty), fallback)
  assert.equal(newsCover("/article.jpg"), "/article.jpg")
})

test("les itinéraires utilisent les coordonnées de la carte sans lien générique", () => {
  for (const church of Object.values(PAROISSES_DATA)) {
    const url = new URL(parishDirections(church.coordinates))
    assert.equal(url.pathname, "/maps/dir/")
    assert.deepEqual(url.searchParams.get("destination").split(",").map(Number), church.coordinates)
    assert.ok(church.presentation_links.every(link => link.url !== "https://google.com/maps"))
  }
})
