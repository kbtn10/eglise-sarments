-- Run once in the Supabase SQL Editor. Creates new objects only; existing
-- parishioner data and permissions on other tables are untouched.
begin;

create table public.catechese_admins (
  user_id uuid primary key references auth.users(id),
  created_at timestamptz not null default now()
);
alter table public.catechese_admins enable row level security;
revoke all on public.catechese_admins from anon, authenticated;
grant select on public.catechese_admins to authenticated;
grant all on public.catechese_admins to service_role;
create policy catechese_admin_self on public.catechese_admins for select to authenticated
  using (user_id = (select auth.uid()));

-- Explicit membership; do not grant access to every authenticated visitor.
insert into public.catechese_admins(user_id)
  select id from auth.users where lower(email) = 'sarments@gmail.com';

create table public.inscriptions_catechese (
  id uuid primary key default gen_random_uuid(),
  numero bigint generated always as identity unique,
  reference text generated always as ('KT-2627-' || lpad(numero::text, greatest(6, length(numero::text)), '0')) stored unique,
  submission_id uuid not null unique,
  annee_pastorale text not null default '2026-2027' check (annee_pastorale = '2026-2027'),
  donnees jsonb not null check (jsonb_typeof(donnees) = 'object' and octet_length(donnees::text) <= 20000),
  statut text not null default 'Nouvelle' check (statut in ('Nouvelle', 'En cours', 'À compléter', 'Validée')),
  lu_at timestamptz,
  created_at timestamptz not null default now()
);
create index inscriptions_catechese_created_idx on public.inscriptions_catechese(created_at desc);
create index inscriptions_catechese_unread_idx on public.inscriptions_catechese(created_at) where lu_at is null;
alter table public.inscriptions_catechese enable row level security;
revoke all on public.inscriptions_catechese from anon, authenticated;
grant select on public.inscriptions_catechese to authenticated;
grant update (statut, lu_at) on public.inscriptions_catechese to authenticated;
grant all on public.inscriptions_catechese to service_role;
grant usage, select on sequence public.inscriptions_catechese_numero_seq to service_role;
create policy catechese_read on public.inscriptions_catechese for select to authenticated
  using (exists (select 1 from public.catechese_admins a where a.user_id = (select auth.uid())));
create policy catechese_manage on public.inscriptions_catechese for update to authenticated
  using (exists (select 1 from public.catechese_admins a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.catechese_admins a where a.user_id = (select auth.uid())));

-- Atomic, persistent throttling and idempotency, including simultaneous clicks
-- and retries after a lost HTTP response. Hashes do not store raw IP addresses.
create table public.catechese_submission_limits (
  ip_hash text not null,
  heure timestamptz not null,
  nombre integer not null,
  primary key(ip_hash, heure)
);
alter table public.catechese_submission_limits enable row level security;
revoke all on public.catechese_submission_limits from anon, authenticated;
grant all on public.catechese_submission_limits to service_role;

create function public.submit_catechese(p_submission_id uuid, p_donnees jsonb, p_ip_hash text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  existing public.inscriptions_catechese%rowtype;
  count_now integer;
  field_name text;
begin
  if p_submission_id is null or p_ip_hash is null or length(p_ip_hash) <> 64
     or p_donnees is null or jsonb_typeof(p_donnees) <> 'object'
     or octet_length(p_donnees::text) > 20000 then
    raise exception using errcode = '23514', message = 'INVALID_SUBMISSION';
  end if;
  -- Serialize retries with this id without locking other submissions.
  perform pg_advisory_xact_lock(hashtextextended(p_submission_id::text, 0));
  select * into existing from public.inscriptions_catechese where submission_id = p_submission_id;
  if found then
    if existing.donnees <> p_donnees then
      raise exception using errcode = 'P0001', message = 'SUBMISSION_CONFLICT';
    end if;
    return jsonb_build_object('reference', existing.reference);
  end if;
  foreach field_name in array array['nom_enfant','prenom_enfant','date_naissance','lieu_naissance','adresse','ecole_classe','paroisse_residence','nom_mere','gsm','email','nom_pere','parcours','engagement'] loop
    if jsonb_typeof(p_donnees -> field_name) is distinct from 'string' or length(btrim(p_donnees ->> field_name)) = 0 then
      raise exception using errcode = '23514', message = 'INVALID_SUBMISSION';
    end if;
  end loop;
  insert into public.catechese_submission_limits(ip_hash, heure, nombre)
    values (p_ip_hash, date_trunc('hour', now()), 1)
    on conflict (ip_hash, heure) do update set nombre = public.catechese_submission_limits.nombre + 1
    returning nombre into count_now;
  if count_now > 10 then raise exception using errcode = 'P0001', message = 'RATE_LIMIT'; end if;
  insert into public.inscriptions_catechese(submission_id, donnees)
    values (p_submission_id, p_donnees) returning * into existing;
  -- Only housekeeping data is expired, never registration records.
  delete from public.catechese_submission_limits where heure < now() - interval '48 hours';
  return jsonb_build_object('reference', existing.reference);
end $$;
revoke all on function public.submit_catechese(uuid, jsonb, text) from public, anon, authenticated;
grant execute on function public.submit_catechese(uuid, jsonb, text) to service_role;
commit;
