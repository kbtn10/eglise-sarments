-- ============================================================
--  Table « feuilles » — les feuilles de semaine de l'Unité
--  À exécuter UNE FOIS dans Supabase : SQL Editor > New query.
--  Conventions alignées sur la table `news` (id uuid, created_at timestamptz).
-- ============================================================

create table if not exists public.feuilles (
  id           uuid        primary key default gen_random_uuid(),
  titre        text        not null,
  date_semaine date        not null,
  file_url     text        not null,
  created_at   timestamptz not null default now()
);

-- Les feuilles s'affichent de la plus récente à la plus ancienne.
create index if not exists feuilles_date_semaine_idx
  on public.feuilles (date_semaine desc);

-- ------------------------------------------------------------
--  Sécurité (RLS)
--  Sans ces règles, la table est soit inaccessible, soit ouverte
--  à tous en écriture. Les deux policies ci-dessous sont le
--  minimum : lecture pour tous, écriture réservée aux comptes
--  connectés (= le secrétariat via /admin).
-- ------------------------------------------------------------
alter table public.feuilles enable row level security;

drop policy if exists "Feuilles : lecture publique" on public.feuilles;
create policy "Feuilles : lecture publique"
  on public.feuilles
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Feuilles : ecriture reservee aux connectes" on public.feuilles;
create policy "Feuilles : ecriture reservee aux connectes"
  on public.feuilles
  for all
  to authenticated
  using (true)
  with check (true);

-- ------------------------------------------------------------
--  Stockage des fichiers
--  On réutilise le bucket `images` déjà employé par le dashboard
--  (il accepte aussi bien les photos que les PDF).
--  Si l'upload d'un PDF échoue, vérifier que le bucket `images`
--  est public et n'a pas de restriction de type MIME :
--  Storage > images > Configuration.
-- ------------------------------------------------------------
