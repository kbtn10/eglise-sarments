begin;

alter table public.intentions enable row level security;
alter table public.intentions alter column is_approved set default false;

-- The existing public form also works before the frontend update.
grant insert (prenom, texte, is_approved) on public.intentions to anon;

create policy intentions_public_submit_pending
  on public.intentions for insert to anon
  with check (is_approved is false and texte ~ '[^[:space:]]');

-- A permissive policy alone would be combined with any existing INSERT policy.
create policy intentions_public_require_moderation
  on public.intentions as restrictive for insert to anon
  with check (is_approved is false and texte ~ '[^[:space:]]');

create policy intentions_public_read_only_approved
  on public.intentions as restrictive for select to anon
  using (is_approved is true);

commit;
