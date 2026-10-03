import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { PGlite } from '@electric-sql/pglite'
import { registration } from './fixtures/catechese.mjs'

test('real PostgreSQL migration, persistence, idempotency, throttling, RLS and column permissions', async () => {
  const db = new PGlite()
  const admin = randomUUID(), visitor = randomUUID()
  try {
    await db.exec(`create role anon; create role authenticated; create role service_role bypassrls;
      create schema auth; create table auth.users(id uuid primary key, email text);
      create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
      grant usage on schema auth to authenticated; grant execute on function auth.uid() to authenticated;`)
    await db.query('insert into auth.users values ($1,$2),($3,$4)', [admin,'sarments@gmail.com',visitor,'visitor@example.invalid'])
    await db.exec(await readFile(new URL('../supabase/inscriptions-catechese.sql', import.meta.url), 'utf8'))
    const submit = (id, data = registration, ip = 'a'.repeat(64)) => db.query('select public.submit_catechese($1,$2::jsonb,$3) as result', [id, JSON.stringify(data), ip])
    await db.exec('set role service_role')
    const id = randomUUID(), first = (await submit(id)).rows[0].result
    assert.match(first.reference, /^KT-2627-\d{6}$/)
    assert.deepEqual((await submit(id)).rows[0].result, first)
    assert.equal((await db.query('select count(*)::int as n from public.inscriptions_catechese')).rows[0].n, 1)
    await assert.rejects(submit(id, { ...registration, remarques: 'changed' }), /SUBMISSION_CONFLICT/)
    await assert.rejects(submit(randomUUID(), { ...registration, nom_enfant: '' }), /INVALID_SUBMISSION/)
    for (let i = 1; i < 10; i++) await submit(randomUUID())
    await assert.rejects(submit(randomUUID()), /RATE_LIMIT/)
    assert.equal((await db.query('select count(*)::int as n from public.inscriptions_catechese')).rows[0].n, 10)
    await submit(randomUUID(), registration, 'b'.repeat(64))
    await db.exec('reset role; set role anon')
    await assert.rejects(db.query('select * from public.inscriptions_catechese'), /permission denied/)
    await assert.rejects(submit(randomUUID()), /permission denied/)
    await db.exec('reset role; set role authenticated')
    await db.query("select set_config('request.jwt.claim.sub',$1,false)", [visitor])
    assert.equal((await db.query('select * from public.inscriptions_catechese')).rows.length, 0)
    assert.equal((await db.query('select * from public.catechese_admins')).rows.length, 0)
    await assert.rejects(db.query('insert into public.catechese_admins(user_id) values($1)', [visitor]), /permission denied/)
    await assert.rejects(submit(randomUUID()), /permission denied/)
    await db.query("select set_config('request.jwt.claim.sub',$1,false)", [admin])
    const rows = (await db.query('select * from public.inscriptions_catechese')).rows
    assert.equal(rows.length, 11)
    assert.equal(rows[0].donnees.prenom_enfant, registration.prenom_enfant)
    assert.equal((await db.query("update public.inscriptions_catechese set statut='Validée',lu_at=now() where id=$1 returning statut,lu_at", [rows[0].id])).rows[0].statut, 'Validée')
    await assert.rejects(db.query("update public.inscriptions_catechese set donnees='{}'::jsonb where id=$1", [rows[0].id]), /permission denied/)
    await assert.rejects(db.query('delete from public.inscriptions_catechese where id=$1', [rows[0].id]), /permission denied/)
    await assert.rejects(db.query('insert into public.inscriptions_catechese(submission_id,donnees) values($1,$2)', [randomUUID(),JSON.stringify(registration)]), /permission denied/)
  } finally { await db.close() }
})
