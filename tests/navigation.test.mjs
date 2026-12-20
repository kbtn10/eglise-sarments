import test from "node:test"
import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import { navigation, home, donation, contact } from "../src/data/navigation.mjs"
import { PAROISSES_DATA } from "../src/data/paroisses-data.js"

test("les cinq rubriques du menu conservent leurs liens et leur ordre", () => {
  assert.deepEqual(navigation.map(group => group.label), [
    "Paroisses", "Vie de l'Unité", "Formation", "Sacrements", "Divers",
  ])
  const [parishes, life, formation, sacraments, divers] = navigation
  const labels = group => group.links.map(link => link.label)
  assert.deepEqual(parishes.links.map(link => link.href).sort(),
    Object.keys(PAROISSES_DATA).map(slug => "/paroisses/" + slug).sort())
  assert.deepEqual(labels(life), [
    "Actualités", "Feuilles de semaine", "Agenda", "Adoration", "Intentions de prière", "Carnet de Deuil", "Chorales",
    "Notre équipe pastorale",
  ])
  assert.deepEqual(labels(formation), ["Approfondir la foi", "Catéchèse enfants", "Catéchuménat adultes"])
  assert.deepEqual(labels(sacraments), [
    "Baptême", "Confirmation", "Mariage", "Réconciliation", "Vivre la maladie", "Funérailles",
  ])
  assert.deepEqual(labels(divers), [
    "Demande de certificat", "Équipes relais locales", "Pôle Solidarité",
    "Légion de Marie", "Combien ça coûte ?", "Location de salle",
  ])
})

test("les destinations sont distinctes et correspondent à des pages du site", () => {
  const links = navigation.flatMap(group => group.links)
  const byName = Object.fromEntries(links.map(({ label, href }) => [label, href]))
  assert.equal(byName["Carnet de Deuil"], "/vie-unite/funerailles")
  assert.equal(byName["Funérailles"], "/sacrements/funerailles")
  assert.equal(byName["Confirmation"], "/sacrements/confirmation-communion")
  assert.equal(byName["Notre équipe pastorale"], "/vie-unite/equipe-pastorale")
  assert.deepEqual([home.href, donation.href, contact.href], ["/", "/don", "/#contact"])
  const destinations = [home, ...links, donation, contact].map(link => link.href)
  assert.equal(new Set(destinations).size, 31)
  for (const href of destinations) {
    const path = href.startsWith("/paroisses/") ? "/paroisses/[slug]" : href.split("#")[0]
    assert.ok(existsSync(new URL("../src/app" + path + "/page.js", import.meta.url)), href)
  }
})
