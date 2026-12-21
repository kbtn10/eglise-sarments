import { test } from "node:test"
import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { PGlite } from "@electric-sql/pglite"
import { agendaRows, agendaSections, archiveChange, defaultAgenda, linkedEvent, newsSections, publicationPayload, publicationState } from "../src/lib/publications.mjs"

const day = "2030-04-04"
const form = { title:"Rencontre", category:"Événement", excerpt:"Bienvenue", content:"Infos",
  prominence:"normal", show_in_agenda:"on", agenda_date:day, agenda_location:"Forest",
  agenda_start_time:"18:30", agenda_end_time:"20:00" }
const save = (changes = {}, item = null) =>
  publicationPayload("news", new URLSearchParams({ ...form, ...changes }), item, day)
const article = { ...save(), id:"1", created_at:"2030-04-01T10:00:00Z" }

test("catégorie et choix explicite : pas de reprise automatique des anciennes annonces", () => {
  for (const name of ["Événement", "EVENEMENT", " évènement "]) assert.equal(defaultAgenda(name), true)
  assert.equal(defaultAgenda("Divers"), false)
  assert.equal(defaultAgenda("Événement", { category:"Événement" }), false)
  assert.equal(defaultAgenda("Événement", article), true)
  for (const change of [{show_in_agenda:""}, {category:"Divers"}]) {
    const updated = save(change, article)
    assert.equal(linkedEvent(updated), null)
    assert.equal(updated.agenda_location, null)
    assert.equal(updated.agenda_start_time, null)
  }
})

test("une fiche liée, sans copie dans les événements indépendants", () => {
  const other = {id:"1",event_date:"2030-04-05"}
  const list = post => agendaSections(agendaRows([other], [post]),day).upcoming
  assert.deepEqual(list(article).map(e => e.id), ["news:1", "1"])
  const row = list({...article,title:"Nouveau",agenda_location:"Église", template_slug:"mon-article"})[0]
  assert.equal(row.title, "Nouveau")
  assert.equal(row.description, "Bienvenue")
  assert.equal(row.location, "Église · 18 h 30 – 20 h 00")
  assert.equal(row.href, "/vie-unite/news/mon-article")
  for (const change of [{is_draft:true},{publish_on:"2030-04-05"},{is_archived:true}]) {
    assert.deepEqual(list({...article,...change}),[other])
    assert.equal(agendaSections([linkedEvent({...article,...change})],day).past.length,0)
  }
  assert.deepEqual(agendaRows([other], []), [other])
})

test("dates inclusives, tri par heure, archivage et maintien volontaire de l’article", () => {
  const multi = {...article, agenda_end:"2030-04-06"}
  const early = {...article,id:"2",agenda_start_time:"08:00"}
  const list = agendaRows([], [multi,early])
  assert.equal(agendaSections(list,day).upcoming[0].sourceId,"2")
  assert.equal(agendaSections(list,"2030-04-06").upcoming.length,1)
  assert.equal(agendaSections(list,"2030-04-07").past.length,2)
  assert.deepEqual(newsSections([multi],"2030-04-07").archives,[multi])
  assert.throws(()=>archiveChange(multi,"2030-04-07"))
  const retained = {...multi,expires_on:"2030-04-10"}
  assert.equal(publicationState(retained,"2030-04-07"), "live")
  assert.equal(agendaSections([linkedEvent(retained)],"2030-04-07").past.length,1)
})

test("validation des dates, horaires et du lieu", () => {
  for (const change of [{agenda_date:""}, {agenda_location:"  "}, {agenda_start_time:"25:00"},
    {agenda_end_time:"18:30"}, {agenda_start_time:""}, {agenda_end:"2030-04-01"},
    {publish_on:"2030-04-05"}, {agenda_end:"2030-04-05",expires_on:day}])
    assert.throws(()=>save(change))
  assert.equal(save({agenda_end:"2030-04-05",agenda_end_time:"01:00"}).agenda_end_time,"01:00")
})

test("migration rejouable : anciennes lignes, accès et événements inchangés", async () => {
  const db = new PGlite()
  try {
    await db.exec(`
      create table news(id serial primary key, category text, publish_on date, expires_on date);
      create table events(id serial primary key);
      alter table news enable row level security;
      create policy prior_read on news for select using(true);
      insert into news(category) values ('Événement');
      insert into events default values;
    `)
    const sql = await readFile(new URL("../supabase/actualites-agenda.sql", import.meta.url),"utf8")
    await db.exec(sql)
    await db.exec("insert into news(category,agenda_date,agenda_location) values ('Évènement', current_date,'Forest')")
    await db.exec(sql)
    assert.equal((await db.query("select * from news where agenda_date is null")).rows.length,1)
    assert.equal((await db.query("select * from news where agenda_date is not null")).rows.length,1)
    assert.equal((await db.query("select * from events")).rows.length,1)
    assert.equal((await db.query("select policyname from pg_policies where tablename='news'")).rows[0].policyname,"prior_read")
    for (const change of ["agenda_location=null","category='Divers'","agenda_end=current_date-1",
      "agenda_end_time='10:00'", "expires_on=current_date-1","publish_on=current_date+1"])
      await assert.rejects(db.exec("update news set "+change+" where id=2"),/news_agenda_details/)
    await db.exec("delete from news where id=2")
    assert.equal((await db.query("select * from events")).rows.length,1)
  } finally { await db.close() }
})
