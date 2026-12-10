-- Platinum Express v17 — app errors and slow loads reach the admin's Team activity page
-- Run once in the Supabase SQL editor (project isell-website). Safe to run again.
-- Adds no table and changes no policy: it writes into the existing pe_audit, which only the admin can read.

create or replace function public.pe_error(what text) returns void
language plpgsql security definer set search_path to '' as $$
declare u uuid := auth.uid();
begin
  -- only signed-in Platinum staff (not iSell accounts, not visitors)
  if u is null or not exists (select 1 from public.pe_profiles where id = u) then return; end if;
  if coalesce((select role from public.pe_profiles where id = u), 'pending') not in ('admin', 'accounts', 'clerk', 'viewer') then return; end if;
  -- at most 5 reports a minute per person, so a looping error can't flood the log
  if (select count(*) from public.pe_audit where uid = u and action = 'error' and at > now() - interval '1 minute') >= 5 then return; end if;
  insert into public.pe_audit (uid, who, role, action, col, summary)
  select id, coalesce(name, email), role, 'error', 'app', left(coalesce(what, ''), 300) from public.pe_profiles where id = u;
end $$;

revoke all on function public.pe_error(text) from public, anon;
grant execute on function public.pe_error(text) to authenticated;
