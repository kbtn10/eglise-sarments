import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { PGlite } from '@electric-sql/pglite'
import { submitIntention } from '../src/lib/intention-request.mjs'

test('the public form saves an anonymous pending intention and requires HTTP 201', async () => {
  const form = new FormData()
  form.set('texte', '  Intention fictive  ')
  let result = { status: 201, error: null }
  const client = {
    from(table) {
      assert.equal(table, 'intentions')
      return {
        insert(row) {
          assert.deepEqual(row, { prenom: 'Anonyme', texte: 'Intention fictive', is_approved: false })
          return { abortSignal: async () => result }
        },
      }
    },
  }
  await submitIntention(client, form)
  for (const failure of [{ status: 401, error: { code: '42501' } }, { status: 0 }, { status: 200 }]) {
    result = failure
    await assert.rejects(submitIntention(client, form), /INTENTION_UNCONFIRMED/)
  }
  form.set('texte', '   ')
  await assert.rejects(submitIntention(client, form), /INTENTION_EMPTY/)
})

test('SQL restores submissions, enforces moderation and preserves administrator access', async () => {
  const db = new PGlite()
  try {
    await db.exec(`
      create role anon;
      create role authenticated;
      create table public.intentions (
        id uuid default gen_random_uuid() primary key,
        prenom text not null,
        texte text not null,
        is_approved boolean not null
      );
      alter table public.intentions enable row level security;
      grant select, insert on public.intentions to anon;
      grant select, update on public.intentions to authenticated;
      create policy existing_public_select on public.intentions for select to anon using (true);
      create policy existing_admin_select on public.intentions for select to authenticated using (true);
      create policy existing_admin_update on public.intentions for update to authenticated using (true);
      insert into public.intentions (prenom, texte, is_approved) values ('TEST', 'Existing approved', true);
      set role anon;
    `)
    await assert.rejects(db.exec("insert into public.intentions (prenom, texte, is_approved) values ('TEST', 'Pending', false)"), /row-level security/)
    await db.exec('reset role')
    await db.exec(await readFile(new URL('../supabase/intentions-public-insert.sql', import.meta.url), 'utf8'))
    // Future permissive policies must still honor the moderation boundary.
    await db.exec(`
      create policy other_insert on public.intentions for insert to anon with check (true);
      set role anon;
      insert into public.intentions (prenom, texte) values ('TEST', 'Pending from existing frontend');
      insert into public.intentions (prenom, texte, is_approved) values ('TEST', 'Pending from updated frontend', false);
    `)
    await assert.rejects(db.exec("insert into public.intentions (prenom, texte, is_approved) values ('TEST', 'Unmoderated', true)"), /row-level security/)
    await assert.rejects(db.exec("insert into public.intentions (prenom, texte) values ('TEST', '   ')"), /row-level security/)
    assert.deepEqual((await db.query('select texte from public.intentions')).rows, [{ texte: 'Existing approved' }])
    await db.exec("reset role; set role authenticated; update public.intentions set is_approved=true where texte='Pending from updated frontend'")
    assert.equal((await db.query('select texte from public.intentions')).rows.length, 3)
    await db.exec('reset role; set role anon')
    assert.equal((await db.query('select texte from public.intentions')).rows.length, 2)
  } finally {
    await db.close()
  }
})
