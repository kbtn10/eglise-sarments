-- Run once after inscriptions-catechese.sql. No historical requests are emailed.
begin;
alter table public.messages add column if not exists lu_at timestamptz;

create table public.secretariat_email_outbox (
  id uuid primary key default gen_random_uuid(),
  source_table text not null check (source_table in ('messages','demandes_certificat')),
  source_id text not null,
  payload jsonb not null,
  created_at timestamptz not null default now(),
  status text not null default 'pending' check (status in ('pending','sending','sent','review')),
  attempts integer not null default 0,
  next_attempt_at timestamptz not null default now(),
  first_attempt_at timestamptz,
  lease_token uuid,
  lease_until timestamptz,
  delivery jsonb,
  provider_id text,
  sent_at timestamptz,
  last_error text,
  unique(source_table,source_id)
);
create index secretariat_email_pending on public.secretariat_email_outbox(next_attempt_at) where status in ('pending','sending');
alter table public.secretariat_email_outbox enable row level security;
revoke all on public.secretariat_email_outbox from public, anon, authenticated;
grant all on public.secretariat_email_outbox to service_role;

create function public.enqueue_secretariat_email() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.secretariat_email_outbox(source_table,source_id,payload)
  values (tg_table_name,new.id::text,to_jsonb(new))
  on conflict (source_table,source_id) do nothing;
  return new;
end $$;
revoke all on function public.enqueue_secretariat_email() from public, anon, authenticated;
create trigger secretariat_message_email after insert on public.messages
for each row execute function public.enqueue_secretariat_email();
create trigger secretariat_certificate_email after insert on public.demandes_certificat
for each row execute function public.enqueue_secretariat_email();

-- Atomic lease: concurrent webhook/cron calls cannot send a job simultaneously.
create function public.claim_secretariat_email(p_test_recipient text default null) returns setof public.secretariat_email_outbox
language plpgsql security definer set search_path = '' as $$
begin
  -- Resend only remembers idempotency keys for 24h. Never blindly resend later.
  update public.secretariat_email_outbox set status='review',last_error='RETRY_WINDOW_EXPIRED'
  where status in ('pending','sending') and first_attempt_at < now()-interval '23 hours'
    and (lease_until is null or lease_until < now());
  return query
  update public.secretariat_email_outbox o
    set status='sending', attempts=o.attempts+1,lease_token=gen_random_uuid(),
        lease_until=now()+interval '2 minutes',first_attempt_at=coalesce(o.first_attempt_at,now())
  where o.id=(select j.id from public.secretariat_email_outbox j
    where ((j.status='pending' and j.next_attempt_at<=now())
       or (j.status='sending' and j.lease_until<now()))
      and (p_test_recipient is null or (
        j.payload->>'nom'='TEST TECHNIQUE - NE PAS TRAITER'
        and j.payload->>'email'=p_test_recipient))
    order by j.created_at for update skip locked limit 1)
  returning o.*;
end $$;

create function public.prepare_secretariat_email(p_id uuid,p_token uuid,p_delivery jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare result jsonb;
begin
  update public.secretariat_email_outbox set delivery=coalesce(delivery,p_delivery)
  where id=p_id and lease_token=p_token and status='sending' and lease_until>now()
  returning delivery into result;
  return result;
end $$;

create function public.finish_secretariat_email(p_id uuid,p_token uuid,p_provider_id text,p_error text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  update public.secretariat_email_outbox set
    status=case when p_provider_id is not null then 'sent' else 'pending' end,
    provider_id=p_provider_id,sent_at=case when p_provider_id is not null then now() end,
    last_error=left(p_error,80),next_attempt_at=now()+interval '5 minutes',lease_until=null
  where id=p_id and lease_token=p_token and status='sending';
  return found;
end $$;

revoke all on function public.claim_secretariat_email(text) from public,anon,authenticated;
revoke all on function public.prepare_secretariat_email(uuid,uuid,jsonb) from public,anon,authenticated;
revoke all on function public.finish_secretariat_email(uuid,uuid,text,text) from public,anon,authenticated;
grant execute on function public.claim_secretariat_email(text) to service_role;
grant execute on function public.prepare_secretariat_email(uuid,uuid,jsonb) to service_role;
grant execute on function public.finish_secretariat_email(uuid,uuid,text,text) to service_role;

-- Reuse the explicitly authorized secretariat membership, not any signed-in user.
create function public.mark_secretariat_message_read(p_id text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare result jsonb;
begin
  if not exists(select 1 from public.catechese_admins where user_id=(select auth.uid())) then
    raise exception 'FORBIDDEN' using errcode='42501';
  end if;
  update public.messages set lu_at=coalesce(lu_at,now()) where id::text=p_id
  returning jsonb_build_object('id',id,'lu_at',lu_at) into result;
  return result;
end $$;
revoke all on function public.mark_secretariat_message_read(text) from public,anon;
grant execute on function public.mark_secretariat_message_read(text) to authenticated;
commit;
