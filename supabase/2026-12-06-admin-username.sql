-- Platinum Express: switch the admin login (Luaano) from an email to the username "Luaano".
-- The app turns a username into <username>@platinumexpress.invalid before signing in.
-- .invalid is a reserved ending (RFC 2606): no real inbox can ever exist behind it.
-- Also asks Luaano to choose a new password at his next sign-in, and signs him out everywhere.
-- Run this in the Supabase SQL editor AFTER the app update (v13) is live.
do $$
declare
  uid uuid;
  n int;
  new_email text := 'luaano@platinumexpress.invalid';
begin
  select count(*) into n from public.pe_profiles where role = 'admin' and name ilike 'luaano%';
  if n <> 1 then
    raise exception 'Expected exactly 1 admin named Luaano, found %. Nothing was changed.', n;
  end if;
  select id into uid from public.pe_profiles where role = 'admin' and name ilike 'luaano%';
  if exists (select 1 from auth.users where lower(email) = new_email and id <> uid) then
    raise exception 'The username Luaano is already taken. Nothing was changed.';
  end if;

  update auth.users
     set email = new_email,
         email_confirmed_at = coalesce(email_confirmed_at, now()),
         raw_user_meta_data = coalesce(raw_user_meta_data, '{}'::jsonb) || '{"must_change": true}'::jsonb,
         updated_at = now()
   where id = uid;

  update auth.identities
     set identity_data = identity_data || jsonb_build_object('email', new_email, 'email_verified', true),
         updated_at = now()
   where user_id = uid and provider = 'email';

  update public.pe_profiles set email = new_email where id = uid;

  delete from auth.sessions where user_id = uid;  -- signs him out on every device
end $$;

-- Check: Luaano should now show luaano@platinumexpress.invalid
select p.name, p.role, p.email as profile_email, u.email as login_email,
       (u.raw_user_meta_data->>'must_change') as must_choose_new_password
from public.pe_profiles p join auth.users u on u.id = p.id
where p.role = 'admin';
