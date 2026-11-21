-- OPTIONAL ACTIVATION, after deployment + secret configuration + approval.
-- Requires pg_cron and pg_net enabled in Supabase Extensions first.
-- Create Vault secrets secretariat_notifications_url and
-- secretariat_notifications_token in the dashboard; never paste values in Git.
-- URL: https://www.sarmentsforestois.be/api/secretariat/notifications
-- Token: same value as Vercel SECRETARIAT_WEBHOOK_SECRET (without Bearer).
do $$
begin
  if not exists(select 1 from vault.decrypted_secrets where name='secretariat_notifications_url')
     or not exists(select 1 from vault.decrypted_secrets where name='secretariat_notifications_token') then
    raise exception 'Create the two Vault secrets before activating dispatch';
  end if;
end $$;
select cron.schedule('secretariat-notifications', '* * * * *', $job$
  select net.http_post(
    url := (select decrypted_secret from vault.decrypted_secrets where name='secretariat_notifications_url'),
    headers := jsonb_build_object('Content-Type','application/json','Authorization',
      'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name='secretariat_notifications_token')),
    body := '{}'::jsonb,
    timeout_milliseconds := 60000
  );
$job$);
