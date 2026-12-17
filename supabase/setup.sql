-- =====================================================================
-- Amar Faiq portfolio: database and image storage setup (run ONCE)
-- Supabase dashboard -> SQL Editor -> New query -> paste this -> Run
--
-- Who can do what:
--   Visitors   : read the PUBLISHED content and the public images. Nothing else.
--   Admin only : read/write the draft, publish, upload and delete images.
-- "Admin" means the one Supabase user whose email is set on the line marked  <<< ADMIN EMAIL >>>.
-- =====================================================================

-- 1. Content table: two rows, 'draft' (what you are editing) and 'published' (what visitors see)
create table if not exists public.site_content (
  id         text primary key check (id in ('draft', 'published')),
  data       jsonb       not null,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

-- 2. Who is the admin?  <<< ADMIN EMAIL >>>  Change this if you log in with a different email.
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() ->> 'email') = 'amarfaiq.co@gmail.com', false)
$$;

-- 3. Row level security for the content table
drop policy if exists "public reads published"  on public.site_content;
drop policy if exists "admin reads everything"  on public.site_content;
drop policy if exists "admin inserts content"   on public.site_content;
drop policy if exists "admin updates content"   on public.site_content;

create policy "public reads published" on public.site_content
  for select to anon, authenticated
  using (id = 'published');

create policy "admin reads everything" on public.site_content
  for select to authenticated
  using (public.is_admin());

create policy "admin inserts content" on public.site_content
  for insert to authenticated
  with check (public.is_admin());

create policy "admin updates content" on public.site_content
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- (no delete policy on purpose: nobody can delete the content rows)

-- 4. Image storage: a public-read bucket, only the admin can change it
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio', 'portfolio', true, 5242880, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do update
  set public = true,
      file_size_limit = 5242880,
      allowed_mime_types = array['image/png', 'image/jpeg', 'image/webp'];

drop policy if exists "public reads portfolio images" on storage.objects;
drop policy if exists "admin uploads portfolio images" on storage.objects;
drop policy if exists "admin updates portfolio images" on storage.objects;
drop policy if exists "admin deletes portfolio images" on storage.objects;

create policy "public reads portfolio images" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'portfolio');

create policy "admin uploads portfolio images" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'portfolio' and public.is_admin());

create policy "admin updates portfolio images" on storage.objects
  for update to authenticated
  using (bucket_id = 'portfolio' and public.is_admin())
  with check (bucket_id = 'portfolio' and public.is_admin());

create policy "admin deletes portfolio images" on storage.objects
  for delete to authenticated
  using (bucket_id = 'portfolio' and public.is_admin());
