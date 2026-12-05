-- Run once after notifications-secretariat.sql. No messages are enqueued or resent.
begin;
alter table public.secretariat_email_outbox
  add column if not exists numero integer generated always as identity;
create unique index if not exists secretariat_email_numero_unique
  on public.secretariat_email_outbox (numero);
commit;
