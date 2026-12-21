import { test } from "node:test"
import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { PGlite } from "@electric-sql/pglite"
import { agendaSections, articlePath, archiveChange, newsSections, publicationPayload, publicationState, readable, today } from "../src/lib/publications.mjs"

const day = "2027-03-28"
const news = (id, fields = {}) => ({ id, created_at: "2027-03-20T12:00:00Z", ...fields })

test("minuit à Bruxelles, fin incluse et contenus non publiés invisibles", () => {
  assert.equal(today(new Date("2027-03-27T23:00:00Z")), day)
  assert.equal(today(new Date("2027-03-28T22:00:00Z")), "2027-03-29")
  assert.equal(publicationState({ expires_on: day, publish_on: day }, day), "live")
  assert.equal(readable({ is_draft: true, is_archived: true }, day), false)
  assert.equal(readable({ publish_on: "2027-04-01" }, day), false)
})

test("priorités et archives sans double affichage, anciennes URL conservées", () => {
  const { current, archives, banner, home } = newsSections([
    news(1, { is_banner: true }), news(2, { is_banner: true, publish_on: day }),
    news(3, { is_featured: true }), news(4, { is_draft: true }),
    news(5, { expires_on: "2027-03-27", is_featured: true, template_slug: "ancien" }),
    news(6, { publish_on: "2027-03-29" }), news(7), news(8)
  ], day)
  assert.equal(current.length, 5)
  assert.equal(banner.id, 2)
  assert.equal(home[0].id, 3)
  assert.equal(new Set([banner, ...home]).size, 4)
  assert.deepEqual(archives.map(articlePath), ["/vie-unite/news/ancien"])
  const back = { ...archives[0], ...archiveChange(archives[0], day) }
  assert.equal(publicationState(back, day), "live")
  assert.equal(back.is_featured, false)
  assert.equal(publicationState({ ...back, ...archiveChange(back, day) }, day), "archived")
})

test("agenda : journées entières, événements en cours, ordre et brouillons", () => {
  const { upcoming, past } = agendaSections([
    { event_date: day }, { event_date: "2027-03-22", event_end: day },
    { event_date: day, is_draft: true }, { event_date: "2027-03-15" },
    { event_date: "2027-03-20" }, { event_date: "2027-03-30" },
  ], day)
  assert.deepEqual(upcoming.map(e => e.event_date), ["2027-03-22", day, "2027-03-30"])
  assert.deepEqual(past.map(e => e.event_date), ["2027-03-20", "2027-03-15"])
})

test("les deux éditeurs rejettent les périodes inversées et bandeaux perpétuels", () => {
  const form = new URLSearchParams({ title:"titre", category:"UP", content:"texte", excerpt:"résumé",
    prominence:"banner", publish_on:day, event_date:day, location:"Forest", event_end:"2027-03-27" })
  assert.throws(() => publicationPayload("news", form))
  assert.throws(() => publicationPayload("event", form))
  form.set("expires_on","2027-03-27")
  assert.throws(() => publicationPayload("news", form))
  form.set("expires_on",day)
  assert.equal(publicationPayload("news", form).is_banner,true)
})

test("migration rejouable : deux anciennes tables, RLS permissive préexistante et archives publiques", async () => {
  const db = new PGlite()
  try {
    await db.exec(`
      create role anon; create role authenticated;
      create table news(id uuid primary key default gen_random_uuid(), title text, content text,
        excerpt text, category text, image_url text, created_at timestamptz default now(), is_featured boolean default false);
      create table events(id uuid primary key default gen_random_uuid(), event_date date);
      grant all on events,news to anon,authenticated;
      create policy prior_read on news for select using(true);
      create policy prior_events on events for select using(true);
      create policy editor on news for all to authenticated using(true);
      insert into news (title) values ('initial');
      insert into news(id, title) values ('29c467ab-fbd5-4db4-bf05-4d043e2b51e8','Noël');
    `)
    const sql = await readFile(new URL("../supabase/publications.sql", import.meta.url),"utf8")
    await db.exec(sql)
    await db.exec("update news set is_banner=false,expires_on=null where title='Noël'")
    await db.exec(sql)
    assert.equal((await db.query("select * from news")).rows.length,6)
    assert.equal((await db.query("select * from news where is_banner")).rows.length,0)
    await db.exec(`
      insert into news(title,is_draft) values ('brouillon',true);
      insert into news(title,publish_on) values ('futur',current_date+3);
      insert into news(title,expires_on) values ('ancien',current_date-3);
      insert into events(event_date,is_draft) values(current_date,true);
      insert into events(event_date,publish_on) values(current_date+4,current_date+3);
      set role anon;
    `)
    assert.equal((await db.query("select * from news")).rows.length,7)
    assert.equal((await db.query("select * from events")).rows.length,0)
    await assert.rejects(db.exec("insert into news(title) values ('interdit')"))
    await db.exec("reset role; set role authenticated")
    assert.equal((await db.query("select * from news")).rows.length,9)
  } finally { await db.close() }
})
