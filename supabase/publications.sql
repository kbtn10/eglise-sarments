-- Phase 3 : déployer le code avant de lancer ce script complet.
-- Les dates sont des jours civils belges. Aucune suppression, aucun cron.
begin;

-- Ne jamais réinitialiser une décision éditoriale en cas de deuxième exécution.
select set_config('upsf.initial_setup', (not exists (
  select 1 from information_schema.columns where table_schema='public'
  and table_name='news' and column_name='is_banner'
))::text, true);

alter table public.news
  add column if not exists publish_on date,
  add column if not exists expires_on date,
  add column if not exists is_draft boolean not null default false,
  add column if not exists is_archived boolean not null default false,
  add column if not exists is_banner boolean not null default false,
  add column if not exists template_slug text;

alter table public.events
  add column if not exists publish_on date,
  add column if not exists event_end date,
  add column if not exists is_draft boolean not null default false,
  add column if not exists is_archived boolean not null default false;

create unique index if not exists news_template_slug_unique on public.news (template_slug);
alter table public.news drop constraint if exists news_lifecycle;
alter table public.news add constraint news_lifecycle check (
  (publish_on is null or expires_on is null or expires_on >= publish_on)
  and (not is_banner or (expires_on is not null and not coalesce(is_featured, false)))
  and (template_slug is null or template_slug in ('lettre-pastorale-vous-serez-mes-temoins', 'lettre-avent-archeveque', 'du-bitume-a-la-plume', 'action-vivre-ensemble'))
);
alter table public.events drop constraint if exists events_lifecycle;
alter table public.events add constraint events_lifecycle check (
  (event_end is null or (event_date is not null and event_end >= event_date::date))
  and (publish_on is null or publish_on <= coalesce(event_end, event_date::date))
);

-- Conserver les règles d'écriture du dashboard. Une politique restrictive
-- empêche qu'une ancienne politique SELECT permissive expose les brouillons.
do $$
declare t text;
begin
  foreach t in array array['news','events'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke insert, update, delete, truncate on public.%I from anon, public', t);
    execute format('drop policy if exists publication_public on public.%I', t);
    execute format('drop policy if exists publication_calendar on public.%I', t);
    execute format('create policy publication_public on public.%I for select to anon using (true)', t);
    execute format($policy$
      create policy publication_calendar on public.%I as restrictive for select to anon
        using (not is_draft and (publish_on is null or publish_on <= (now() at time zone 'Europe/Brussels')::date))
    $policy$, t);
  end loop;
end $$;

-- Une ligne de pilotage par mise en page personnalisée, avec l'URL historique.
insert into public.news (template_slug,title,category,excerpt,image_url,created_at,content) values
  ('lettre-pastorale-vous-serez-mes-temoins', 'Lettre pastorale de Mgr Terlinden : « Vous serez mes témoins »', 'Diocèse', 'Balises pour une Église diocésaine missionnaire : la lettre pastorale de l''archevêque de Malines-Bruxelles, à lire en ligne.', '/actualites/lettre-pastorale-2026-vous-serez-mes-temoins.jpg', '2026-12-15T12:00:00Z', ''),
  ('lettre-avent-archeveque', 'Lettre de l''Avent de l''archevêque : « La paix, une mission enracinée dans la grâce »', 'Diocèse', '« La paix est le premier pas vers l''hospitalité et la rencontre. Mais elle exige aussi un engagement concret. » La lettre de l''Avent de Mgr Luc Terlinden.', '/actualites/lettre-avent-2026-archeveque.jpg', '2026-12-06T12:00:00Z', ''),
  ('du-bitume-a-la-plume', '« Du bitume à la plume » — poésie de rue à Saint-Curé d''Ars', 'Événement', 'Dimanche 20 décembre à 14h30 : Jonathan Carrier, poète de rue, revient à Saint-Curé d''Ars avec ses amis musiciens. Entrée libre.', '/actualites/du-bitume-a-la-plume-affiche.jpg', '2026-11-30T12:00:00Z', ''),
  ('action-vivre-ensemble', 'Action Vivre Ensemble — Noël sans toit', 'Solidarité', 'Faire une place aux familles en errance : la collecte du 3e dimanche de l''Avent (12 et 13 décembre) est dédiée à Action Vivre Ensemble.', '/actualites/ave-noel-sans-toit-2026.jpg', '2026-11-24T12:00:00Z', '')
on conflict (template_slug) do nothing;

-- Conserver la date de fin du bandeau de Noël existant, une seule fois.
update public.news set is_banner=true, is_featured=false, expires_on='2027-01-01'
  where current_setting('upsf.initial_setup')::boolean
    and id::text='29c467ab-fbd5-4db4-bf05-4d043e2b51e8' and expires_on is null;
notify pgrst, 'reload schema';
commit;

select count(*) as pages_speciales from public.news where template_slug is not null;
