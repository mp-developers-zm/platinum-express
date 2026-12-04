-- Platinum Express Books · staff control, audit trail, admin-made accounts, letters (4 Dec 2026)
-- Run once in the Supabase SQL editor of project isell-website. Safe to run again.

-- 1. record types (adds 'letters')
alter table public.pe_records drop constraint if exists pe_records_col_check;
alter table public.pe_records add constraint pe_records_col_check check (col = any (array[
 'clients','docs','expenses','vehicles','drivers','journals','log','settings',
 'trips','advances','services','tyres','papers','loans','parts','payruns','suppliers','files',
 'runs','yango','ycash','hires','letters']));

-- 2. profiles: when last active, who made the account; users may only rename themselves
alter table public.pe_profiles add column if not exists last_seen timestamptz;
alter table public.pe_profiles add column if not exists created_by uuid;
revoke update on public.pe_profiles from anon, authenticated;
grant update (name) on public.pe_profiles to authenticated;

-- 3. who may read what: workers (clerk, viewer) never receive money records
drop policy if exists "pe staff read" on public.pe_records;
create policy "pe staff read" on public.pe_records for select to authenticated using (
  (select public.pe_role()) = 'admin'
  or ((select public.pe_role()) = 'accounts' and col <> 'log')
  or ((select public.pe_role()) in ('clerk', 'viewer')
      and col not in ('log', 'journals', 'payruns', 'loans', 'expenses', 'advances', 'hires', 'ycash')
      and (col <> 'docs' or data->>'kind' = 'waybill')));

-- 4. only the admin deletes
drop policy if exists "pe staff delete" on public.pe_records;
create policy "pe staff delete" on public.pe_records for delete to authenticated using ((select public.pe_role()) = 'admin');

-- 5. workers may only move saved records forward (status, location, arrival...), never change what was entered
create or replace function public.pe_guard() returns trigger language plpgsql security definer set search_path to '' as $$
declare r text; allowed text[]; k text;
begin
  if auth.uid() is null then return new; end if;
  r := public.pe_role();
  if r in ('admin', 'accounts') then return new; end if;
  allowed := case old.col
    when 'trips' then array['status', 'end', 'pod', 'odoEnd', 'dn', 'updatedAt']
    when 'runs' then array['status', 'departed', 'arrived', 'borderIn', 'borderOut', 'loc', 'locAt', 'hist', 'updatedAt']
    when 'yango' then array['loc', 'locAt', 'status', 'updatedAt']
    when 'vehicles' then array['odo', 'updatedAt']
    when 'docs' then case when old.data->>'kind' = 'waybill' then array['status', 'updatedAt'] end
    else null end;
  if r <> 'clerk' or allowed is null then raise exception 'Only the admin can change saved records'; end if;
  for k in select jsonb_object_keys(old.data) union select jsonb_object_keys(new.data) loop
    if (old.data->k) is distinct from (new.data->k) and not (k = any (allowed)) then
      raise exception 'Only the admin can change saved records (%)', k;
    end if;
  end loop;
  return new;
end $$;
drop trigger if exists pe_records_guard on public.pe_records;
create trigger pe_records_guard before update on public.pe_records for each row execute function public.pe_guard();

-- 6. tamper-proof activity log: written only by the database, read only by the admin
create table if not exists public.pe_audit (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  uid uuid, who text, role text, action text not null, col text, rec_id text, summary text, changes jsonb);
create index if not exists pe_audit_at on public.pe_audit (at desc);
create index if not exists pe_audit_uid on public.pe_audit (uid, at desc);
alter table public.pe_audit enable row level security;
revoke all on public.pe_audit from anon, authenticated;
grant select on public.pe_audit to authenticated;
drop policy if exists "pe audit admin read" on public.pe_audit;
create policy "pe audit admin read" on public.pe_audit for select to authenticated using ((select public.pe_role()) = 'admin');

create or replace function public.pe_audit_rec() returns trigger language plpgsql security definer set search_path to '' as $$
declare u uuid := auth.uid(); pn text; pr text; ch jsonb := '{}'::jsonb; k text; o jsonb; n jsonb; c text; rid text; act text;
begin
  if tg_op = 'DELETE' then o := old.data; c := old.col; rid := old.id; act := 'delete';
  elsif tg_op = 'INSERT' then n := new.data; c := new.col; rid := new.id; act := 'add';
  else o := old.data; n := new.data; c := new.col; rid := new.id; act := 'change'; end if;
  if c = 'log' then return null; end if;
  if c = 'files' then o := o - 'data'; n := n - 'data'; end if;
  if act = 'change' then
    for k in select jsonb_object_keys(o) union select jsonb_object_keys(n) loop
      if k <> 'updatedAt' and (o->k) is distinct from (n->k) then ch := ch || jsonb_build_object(k, jsonb_build_array(o->k, n->k)); end if;
    end loop;
    if ch = '{}'::jsonb then return null; end if;
  elsif act = 'add' then ch := n; else ch := o; end if;
  select coalesce(name, email), role into pn, pr from public.pe_profiles where id = u;
  insert into public.pe_audit (uid, who, role, action, col, rec_id, summary, changes)
  values (u, coalesce(pn, case when u is null then 'Database' else 'Unknown' end), pr, act, c, rid,
    left(coalesce(n->>'no', o->>'no', n->>'reg', o->>'reg', n->>'name', o->>'name', n->>'subject', o->>'subject', n->>'desc', o->>'desc', n->>'what', ''), 160), ch);
  return null;
end $$;
drop trigger if exists pe_records_audit on public.pe_records;
create trigger pe_records_audit after insert or update or delete on public.pe_records for each row execute function public.pe_audit_rec();

create or replace function public.pe_audit_prof() returns trigger language plpgsql security definer set search_path to '' as $$
declare u uuid := auth.uid(); pn text;
begin
  if tg_op = 'UPDATE' and old.role is not distinct from new.role and old.name is not distinct from new.name then return null; end if;
  select coalesce(name, email) into pn from public.pe_profiles where id = u;
  insert into public.pe_audit (uid, who, role, action, col, rec_id, summary, changes)
  values (u, coalesce(pn, case when u is null then 'Database' else 'Unknown' end), (select role from public.pe_profiles where id = u),
    case when tg_op = 'INSERT' then 'staff added' else 'staff changed' end, 'staff', new.id::text, coalesce(new.name, new.email),
    case when tg_op = 'INSERT' then jsonb_build_object('role', jsonb_build_array(null, new.role), 'email', jsonb_build_array(null, new.email))
         else jsonb_strip_nulls(jsonb_build_object(
           'role', case when old.role is distinct from new.role then jsonb_build_array(old.role, new.role) end,
           'name', case when old.name is distinct from new.name then jsonb_build_array(old.name, new.name) end)) end);
  return null;
end $$;
drop trigger if exists pe_profiles_audit on public.pe_profiles;
create trigger pe_profiles_audit after insert or update on public.pe_profiles for each row execute function public.pe_audit_prof();

-- 7. presence and sign-ins (the browser reports; the database stamps the time and person)
create or replace function public.pe_seen(ev text default 'ping') returns void language plpgsql security definer set search_path to '' as $$
declare u uuid := auth.uid(); ua text;
begin
  if u is null or not exists (select 1 from public.pe_profiles where id = u) then return; end if;
  update public.pe_profiles set last_seen = now() where id = u;
  if ev = 'open' and not exists (select 1 from public.pe_audit where uid = u and action = 'open' and at > now() - interval '20 minutes') then
    begin ua := left(current_setting('request.headers', true)::jsonb->>'user-agent', 200); exception when others then ua := null; end;
    insert into public.pe_audit (uid, who, role, action, col, summary)
    select id, coalesce(name, email), role, 'open', 'session', ua from public.pe_profiles where id = u;
  end if;
end $$;

create or replace function public.pe_denied(what text) returns void language plpgsql security definer set search_path to '' as $$
declare u uuid := auth.uid();
begin
  if u is null or not exists (select 1 from public.pe_profiles where id = u) then return; end if;
  if (select count(*) from public.pe_audit where uid = u and action = 'blocked' and at > now() - interval '1 minute') >= 10 then return; end if;
  insert into public.pe_audit (uid, who, role, action, col, summary)
  select id, coalesce(name, email), role, 'blocked', 'attempt', left(what, 160) from public.pe_profiles where id = u;
end $$;

-- 8. the admin makes staff logins; the person must choose their own password on first sign-in
create or replace function public.pe_create_staff(p_email text, p_password text, p_name text, p_role text) returns uuid
language plpgsql security definer set search_path to '' as $$
declare nid uuid := gen_random_uuid(); em text := lower(trim(p_email));
begin
  if public.pe_role() <> 'admin' then raise exception 'Only an admin can create accounts'; end if;
  if p_role not in ('viewer', 'clerk', 'accounts', 'admin') then raise exception 'Unknown role'; end if;
  if em !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'That email address does not look right'; end if;
  if length(coalesce(p_password, '')) < 8 then raise exception 'The password needs at least 8 characters'; end if;
  if exists (select 1 from auth.users where lower(email) = em) then raise exception 'There is already a login with that email'; end if;
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
    created_at, updated_at, confirmation_token, recovery_token, email_change_token_new, email_change, email_change_token_current,
    phone_change, phone_change_token, reauthentication_token, is_sso_user, is_anonymous)
  values ('00000000-0000-0000-0000-000000000000', nid, 'authenticated', 'authenticated', em, extensions.crypt(p_password, extensions.gen_salt('bf')), now(),
    '{"provider":"email","providers":["email"]}'::jsonb, jsonb_build_object('name', trim(p_name), 'must_change', true),
    now(), now(), '', '', '', '', '', '', '', '', false, false);
  insert into auth.identities (id, provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), nid::text, nid, jsonb_build_object('sub', nid::text, 'email', em, 'email_verified', true), 'email', now(), now(), now());
  insert into public.pe_profiles (id, email, name, role, created_by) values (nid, em, coalesce(nullif(trim(p_name), ''), split_part(em, '@', 1)), p_role, auth.uid());
  return nid;
end $$;

create or replace function public.pe_reset_staff_password(target uuid, p_password text) returns void
language plpgsql security definer set search_path to '' as $$
declare pn text; me text;
begin
  if public.pe_role() <> 'admin' then raise exception 'Only an admin can reset passwords'; end if;
  if not exists (select 1 from public.pe_profiles where id = target) then raise exception 'Unknown staff member'; end if;
  if length(coalesce(p_password, '')) < 8 then raise exception 'The password needs at least 8 characters'; end if;
  update auth.users set encrypted_password = extensions.crypt(p_password, extensions.gen_salt('bf')),
    raw_user_meta_data = coalesce(raw_user_meta_data, '{}'::jsonb) || '{"must_change":true}'::jsonb, updated_at = now() where id = target;
  delete from auth.sessions where user_id = target;
  select coalesce(name, email) into pn from public.pe_profiles where id = target;
  select coalesce(name, email) into me from public.pe_profiles where id = auth.uid();
  insert into public.pe_audit (uid, who, role, action, col, rec_id, summary) values (auth.uid(), me, 'admin', 'password reset', 'staff', target::text, pn);
end $$;

create or replace function public.pe_sign_out_staff(target uuid) returns void
language plpgsql security definer set search_path to '' as $$
declare pn text; me text;
begin
  if public.pe_role() <> 'admin' then raise exception 'Only an admin can do that'; end if;
  if target = auth.uid() then raise exception 'Use Sign out for yourself'; end if;
  delete from auth.sessions where user_id = target;
  select coalesce(name, email) into pn from public.pe_profiles where id = target;
  select coalesce(name, email) into me from public.pe_profiles where id = auth.uid();
  insert into public.pe_audit (uid, who, role, action, col, rec_id, summary) values (auth.uid(), me, 'admin', 'signed out', 'staff', target::text, pn);
end $$;

revoke all on function public.pe_create_staff(text, text, text, text), public.pe_reset_staff_password(uuid, text), public.pe_sign_out_staff(uuid),
  public.pe_seen(text), public.pe_denied(text) from public, anon;
grant execute on function public.pe_create_staff(text, text, text, text), public.pe_reset_staff_password(uuid, text), public.pe_sign_out_staff(uuid),
  public.pe_seen(text), public.pe_denied(text) to authenticated;
revoke all on function public.pe_guard(), public.pe_audit_rec(), public.pe_audit_prof() from public, anon, authenticated;
