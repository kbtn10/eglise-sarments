-- À exécuter AVANT le déploiement, après publications.sql.
-- Une seule fiche : les champs facultatifs de news alimentent l'agenda.
-- Aucun ajout dans events, aucune réécriture des anciennes annonces ni des droits.
begin;
set local lock_timeout = '5s';

alter table public.news
  add column if not exists agenda_date date,
  add column if not exists agenda_end date,
  add column if not exists agenda_start_time time,
  add column if not exists agenda_end_time time,
  add column if not exists agenda_location text;

do $$
begin
  if not exists (select 1 from pg_constraint where conrelid='public.news'::regclass
                 and conname='news_agenda_details') then
    alter table public.news add constraint news_agenda_details check (
      (agenda_date is null and agenda_end is null and agenda_start_time is null
       and agenda_end_time is null and agenda_location is null)
      or
      (agenda_date is not null
       and translate(lower(trim(coalesce(category, ''))), 'éèêë', 'eeee') = 'evenement'
       and length(trim(coalesce(agenda_location, ''))) > 0
       and (agenda_end is null or agenda_end >= agenda_date)
       and (agenda_end_time is null or
          (agenda_start_time is not null and (coalesce(agenda_end, agenda_date) > agenda_date
            or agenda_end_time > agenda_start_time)))
       and (publish_on is null or publish_on <= coalesce(agenda_end, agenda_date))
       and (expires_on is null or expires_on >= coalesce(agenda_end, agenda_date)))
    );
  end if;
end $$;

notify pgrst, 'reload schema';
commit;

select count(*) as colonnes_agenda from information_schema.columns
where table_schema='public' and table_name='news'
and column_name in ('agenda_date','agenda_end','agenda_start_time','agenda_end_time','agenda_location');
