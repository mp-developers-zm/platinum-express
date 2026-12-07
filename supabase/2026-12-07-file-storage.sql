-- Platinum Express Books · attachments move to Supabase Storage (7 Dec 2026)
-- Run once in the Supabase SQL editor of project isell-website. Safe to run again.
-- Large PDFs stored inside pe_records timed out; files now go to a private bucket.
-- The bucket itself refuses files over 30 MB and anything that isn't a photo, PDF, Word or Excel file.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('pe-files', 'pe-files', false, 31457280, array[
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- any Platinum staff member may open attachments (same as the 'files' records today)
drop policy if exists "pe files read" on storage.objects;
create policy "pe files read" on storage.objects for select to authenticated
  using (bucket_id = 'pe-files' and (select public.pe_role()) in ('admin', 'accounts', 'clerk', 'viewer'));

-- admin, accounts and workers may attach; view-only may not; nobody overwrites an existing file
drop policy if exists "pe files add" on storage.objects;
create policy "pe files add" on storage.objects for insert to authenticated
  with check (bucket_id = 'pe-files' and (select public.pe_role()) in ('admin', 'accounts', 'clerk'));

-- only the admin deletes
drop policy if exists "pe files delete" on storage.objects;
create policy "pe files delete" on storage.objects for delete to authenticated
  using (bucket_id = 'pe-files' and (select public.pe_role()) = 'admin');

-- check
select id, public, file_size_limit, allowed_mime_types from storage.buckets where id = 'pe-files';
select policyname, cmd from pg_policies where schemaname = 'storage' and tablename = 'objects' and policyname like 'pe files%';
