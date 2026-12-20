import test from "node:test"
import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import { navigation, home, donation, contact } from "../src/data/navigation.mjs"
import { PAROISSES_DATA } from "../src/data/paroisses-data.js"
import { sections } from "../src/data/sections.mjs"

test("les six rubriques du menu conservent leurs liens et leur ordre", () => {
  assert.deepEqual(navigation.map(group => group.label), [
    "Paroisses", "Vie de l'Unité", "Foi et prière", "Formation", "Sacrements", "Infos pratiques",
  ])
  const [parishes, life, faith, formation, sacraments, practical] = navigation
  const labels = group => group.links.map(link => link.label)
  assert.deepEqual(parishes.links.map(link => link.href).sort(),
    Object.keys(PAROISSES_DATA).map(slug => "/paroisses/" + slug).sort())
  assert.deepEqual(labels(life), [
    "Actualités", "Agenda", "Feuilles de semaine", "Nos équipes", "Chorales", "Pôle Solidarité",
  ])
  assert.deepEqual(labels(faith), ["Adoration", "Intentions de prière", "Légion de Marie", "Approfondir la foi"])
  assert.deepEqual(labels(formation), ["Catéchèse enfants", "Catéchuménat adultes"])
  assert.deepEqual(labels(sacraments), [
    "Baptême", "Confirmation", "Mariage", "Réconciliation", "Vivre la maladie", "Funérailles",
  ])
  assert.deepEqual(labels(practical), [
    "Demande de certificat", "Location de salle", "Combien ça coûte ?", "Carnet de Deuil",
  ])
})

test("les destinations sont distinctes et correspondent à des pages du site", () => {
  const links = navigation.flatMap(group => group.links)
  const byName = Object.fromEntries(links.map(({ label, href }) => [label, href]))
  assert.equal(byName["Carnet de Deuil"], "/vie-unite/funerailles")
  assert.equal(byName["Funérailles"], "/sacrements/funerailles")
  assert.equal(byName["Confirmation"], "/sacrements/confirmation-communion")
  assert.equal(byName["Nos équipes"], "/vie-unite/equipe-pastorale")
  assert.deepEqual([home.href, donation.href, contact.href], ["/", "/don", "/#contact"])
  const subpages = Object.values(sections).flatMap(group => group.pages.map(page => page.href))
  assert.equal(new Set(subpages).size, 6)
  assert.ok(subpages.includes("/divers/equipe-relais-locale"))
  const destinations = [home, ...links, donation, contact].map(link => link.href)
  assert.equal(new Set(destinations).size, 30)
  destinations.push(...subpages)
  assert.equal(new Set(destinations).size, 31)
  for (const href of destinations) {
    const path = href.startsWith("/paroisses/") ? "/paroisses/[slug]" : href.split("#")[0]
    assert.ok(existsSync(new URL("../src/app" + path + "/page.js", import.meta.url)), href)
  }
})
