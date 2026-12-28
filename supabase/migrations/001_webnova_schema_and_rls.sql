-- =============================================================================
-- Webnova Aura Enterprises — Complete Supabase Free-Tier Schema, RLS & Storage
-- Migration: 001_webnova_schema_and_rls.sql
-- =============================================================================

create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- 1. Core Tables
-- -----------------------------------------------------------------------------

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  role text not null default 'owner' check (role in ('owner', 'admin')),
  added_at timestamptz not null default now()
);

create table if not exists public.site_kv (
  section_key text primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id text primary key,
  slug text not null,
  order_index int not null default 1,
  is_visible boolean not null default true,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_items (
  id text primary key,
  slug text not null,
  order_index int not null default 1,
  is_visible boolean not null default true,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.process_steps (
  id text primary key,
  order_index int not null default 1,
  is_visible boolean not null default true,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.faq_items (
  id text primary key,
  order_index int not null default 1,
  is_visible boolean not null default true,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id text primary key,
  slug text not null,
  order_index int not null default 1,
  status text not null default 'published' check (status in ('published', 'draft')),
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id text primary key,
  order_index int not null default 1,
  is_visible boolean not null default true,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null default '',
  service_interest text not null,
  timeline text not null default '',
  message text not null,
  consent_accepted boolean not null default true,
  status text not null default 'new' check (status in ('new', 'in_progress', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_services_order on public.services (order_index asc);
create index if not exists idx_portfolio_items_order on public.portfolio_items (order_index asc);
create index if not exists idx_process_steps_order on public.process_steps (order_index asc);
create index if not exists idx_faq_items_order on public.faq_items (order_index asc);
create index if not exists idx_blog_posts_order on public.blog_posts (order_index asc);
create index if not exists idx_blog_posts_slug on public.blog_posts (slug);
create index if not exists idx_testimonials_order on public.testimonials (order_index asc);
create index if not exists idx_enquiries_created_at on public.enquiries (created_at desc);

-- -----------------------------------------------------------------------------
-- 2. Admin Membership Helper & Safe First-Owner Bootstrap Functions
-- -----------------------------------------------------------------------------

create or replace function public.is_webnova_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

grant execute on function public.is_webnova_admin() to anon, authenticated;

-- Atomically registers the very first authenticated Supabase Auth user as 'owner'
-- ONLY when public.admin_users is completely empty; enforces strict membership thereafter.
create or replace function public.claim_initial_webnova_owner()
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_email text;
begin
  if v_uid is null then
    return false;
  end if;

  lock table public.admin_users in exclusive mode;

  if exists (select 1 from public.admin_users) then
    return exists (select 1 from public.admin_users where user_id = v_uid);
  end if;

  select u.email into v_email
  from auth.users u
  where u.id = v_uid;

  if v_email is null or length(trim(v_email)) = 0 then
    return false;
  end if;

  insert into public.admin_users (user_id, email, role)
  values (v_uid, lower(trim(v_email)), 'owner')
  on conflict (user_id) do nothing;

  return true;
end;
$$;

revoke all on function public.claim_initial_webnova_owner() from public, anon;
grant execute on function public.claim_initial_webnova_owner() to authenticated;

-- Allows an existing Webnova admin to grant admin/owner access to another
-- registered Supabase Auth user by email without exposing auth.users to clients.
create or replace function public.add_webnova_admin_by_email(
  target_email text,
  target_role text default 'admin'
)
returns public.admin_users
language plpgsql
security definer
set search_path = public
as $$
declare
  v_target_uid uuid;
  v_normalized_email text := lower(trim(target_email));
  v_role text := case when target_role = 'owner' then 'owner' else 'admin' end;
  v_record public.admin_users;
begin
  if not public.is_webnova_admin() then
    raise exception 'Unauthorized: only Webnova administrators can manage admin_users.';
  end if;

  select u.id into v_target_uid
  from auth.users u
  where lower(u.email) = v_normalized_email
  limit 1;

  if v_target_uid is null then
    raise exception 'No Supabase Auth user found for %. Ask the user to create/confirm their Supabase Auth account first.', v_normalized_email;
  end if;

  insert into public.admin_users (user_id, email, role)
  values (v_target_uid, v_normalized_email, v_role)
  on conflict (user_id) do update
    set email = excluded.email,
        role = excluded.role
  returning * into v_record;

  return v_record;
end;
$$;

revoke all on function public.add_webnova_admin_by_email(text, text) from public, anon;
grant execute on function public.add_webnova_admin_by_email(text, text) to authenticated;

-- -----------------------------------------------------------------------------
-- 3. Enable Row Level Security on EVERY Table & Tighten Privilege Grants
-- -----------------------------------------------------------------------------

alter table public.admin_users enable row level security;
alter table public.site_kv enable row level security;
alter table public.services enable row level security;
alter table public.portfolio_items enable row level security;
alter table public.process_steps enable row level security;
alter table public.faq_items enable row level security;
alter table public.blog_posts enable row level security;
alter table public.testimonials enable row level security;
alter table public.enquiries enable row level security;

-- CRITICAL SECURITY: anon has ZERO privilege on public.admin_users and
-- ONLY INSERT privilege on public.enquiries (never SELECT, UPDATE, or DELETE).
revoke all on table public.admin_users from anon;
grant select, insert, update, delete on table public.admin_users to authenticated;

grant select on table public.site_kv to anon, authenticated;
grant insert, update, delete on table public.site_kv to authenticated;

grant select on table public.services to anon, authenticated;
grant insert, update, delete on table public.services to authenticated;

grant select on table public.portfolio_items to anon, authenticated;
grant insert, update, delete on table public.portfolio_items to authenticated;

grant select on table public.process_steps to anon, authenticated;
grant insert, update, delete on table public.process_steps to authenticated;

grant select on table public.faq_items to anon, authenticated;
grant insert, update, delete on table public.faq_items to authenticated;

grant select on table public.blog_posts to anon, authenticated;
grant insert, update, delete on table public.blog_posts to authenticated;

grant select on table public.testimonials to anon, authenticated;
grant insert, update, delete on table public.testimonials to authenticated;

revoke all on table public.enquiries from anon;
grant insert on table public.enquiries to anon;
grant select, insert, update, delete on table public.enquiries to authenticated;

-- -----------------------------------------------------------------------------
-- 4. Row Level Security Policies
-- -----------------------------------------------------------------------------

-- 4.1 public.admin_users (ZERO anon access; strictly is_webnova_admin() only)
drop policy if exists "admin_users_select_admin" on public.admin_users;
create policy "admin_users_select_admin"
  on public.admin_users
  for select
  to authenticated
  using (public.is_webnova_admin());

drop policy if exists "admin_users_insert_admin" on public.admin_users;
create policy "admin_users_insert_admin"
  on public.admin_users
  for insert
  to authenticated
  with check (public.is_webnova_admin());

drop policy if exists "admin_users_update_admin" on public.admin_users;
create policy "admin_users_update_admin"
  on public.admin_users
  for update
  to authenticated
  using (public.is_webnova_admin())
  with check (public.is_webnova_admin());

drop policy if exists "admin_users_delete_admin" on public.admin_users;
create policy "admin_users_delete_admin"
  on public.admin_users
  for delete
  to authenticated
  using (public.is_webnova_admin());

-- 4.2 public.site_kv (public read; admin write)
drop policy if exists "site_kv_public_select" on public.site_kv;
create policy "site_kv_public_select"
  on public.site_kv
  for select
  to anon, authenticated
  using (true);

drop policy if exists "site_kv_admin_insert" on public.site_kv;
create policy "site_kv_admin_insert"
  on public.site_kv
  for insert
  to authenticated
  with check (public.is_webnova_admin());

drop policy if exists "site_kv_admin_update" on public.site_kv;
create policy "site_kv_admin_update"
  on public.site_kv
  for update
  to authenticated
  using (public.is_webnova_admin())
  with check (public.is_webnova_admin());

drop policy if exists "site_kv_admin_delete" on public.site_kv;
create policy "site_kv_admin_delete"
  on public.site_kv
  for delete
  to authenticated
  using (public.is_webnova_admin());

-- 4.3 public.services (public read visible OR admin; admin write)
drop policy if exists "services_public_select" on public.services;
create policy "services_public_select"
  on public.services
  for select
  to anon, authenticated
  using (is_visible = true or public.is_webnova_admin());

drop policy if exists "services_admin_insert" on public.services;
create policy "services_admin_insert"
  on public.services
  for insert
  to authenticated
  with check (public.is_webnova_admin());

drop policy if exists "services_admin_update" on public.services;
create policy "services_admin_update"
  on public.services
  for update
  to authenticated
  using (public.is_webnova_admin())
  with check (public.is_webnova_admin());

drop policy if exists "services_admin_delete" on public.services;
create policy "services_admin_delete"
  on public.services
  for delete
  to authenticated
  using (public.is_webnova_admin());

-- 4.4 public.portfolio_items (public read visible OR admin; admin write)
drop policy if exists "portfolio_items_public_select" on public.portfolio_items;
create policy "portfolio_items_public_select"
  on public.portfolio_items
  for select
  to anon, authenticated
  using (is_visible = true or public.is_webnova_admin());

drop policy if exists "portfolio_items_admin_insert" on public.portfolio_items;
create policy "portfolio_items_admin_insert"
  on public.portfolio_items
  for insert
  to authenticated
  with check (public.is_webnova_admin());

drop policy if exists "portfolio_items_admin_update" on public.portfolio_items;
create policy "portfolio_items_admin_update"
  on public.portfolio_items
  for update
  to authenticated
  using (public.is_webnova_admin())
  with check (public.is_webnova_admin());

drop policy if exists "portfolio_items_admin_delete" on public.portfolio_items;
create policy "portfolio_items_admin_delete"
  on public.portfolio_items
  for delete
  to authenticated
  using (public.is_webnova_admin());

-- 4.5 public.process_steps (public read visible OR admin; admin write)
drop policy if exists "process_steps_public_select" on public.process_steps;
create policy "process_steps_public_select"
  on public.process_steps
  for select
  to anon, authenticated
  using (is_visible = true or public.is_webnova_admin());

drop policy if exists "process_steps_admin_insert" on public.process_steps;
create policy "process_steps_admin_insert"
  on public.process_steps
  for insert
  to authenticated
  with check (public.is_webnova_admin());

drop policy if exists "process_steps_admin_update" on public.process_steps;
create policy "process_steps_admin_update"
  on public.process_steps
  for update
  to authenticated
  using (public.is_webnova_admin())
  with check (public.is_webnova_admin());

drop policy if exists "process_steps_admin_delete" on public.process_steps;
create policy "process_steps_admin_delete"
  on public.process_steps
  for delete
  to authenticated
  using (public.is_webnova_admin());

-- 4.6 public.faq_items (public read visible OR admin; admin write)
drop policy if exists "faq_items_public_select" on public.faq_items;
create policy "faq_items_public_select"
  on public.faq_items
  for select
  to anon, authenticated
  using (is_visible = true or public.is_webnova_admin());

drop policy if exists "faq_items_admin_insert" on public.faq_items;
create policy "faq_items_admin_insert"
  on public.faq_items
  for insert
  to authenticated
  with check (public.is_webnova_admin());

drop policy if exists "faq_items_admin_update" on public.faq_items;
create policy "faq_items_admin_update"
  on public.faq_items
  for update
  to authenticated
  using (public.is_webnova_admin())
  with check (public.is_webnova_admin());

drop policy if exists "faq_items_admin_delete" on public.faq_items;
create policy "faq_items_admin_delete"
  on public.faq_items
  for delete
  to authenticated
  using (public.is_webnova_admin());

-- 4.6b public.blog_posts (public read ONLY published posts; admin full CRUD over published + drafts)
drop policy if exists "blog_posts_public_select" on public.blog_posts;
create policy "blog_posts_public_select"
  on public.blog_posts
  for select
  to anon, authenticated
  using (status = 'published' or public.is_webnova_admin());

drop policy if exists "blog_posts_admin_insert" on public.blog_posts;
create policy "blog_posts_admin_insert"
  on public.blog_posts
  for insert
  to authenticated
  with check (public.is_webnova_admin());

drop policy if exists "blog_posts_admin_update" on public.blog_posts;
create policy "blog_posts_admin_update"
  on public.blog_posts
  for update
  to authenticated
  using (public.is_webnova_admin())
  with check (public.is_webnova_admin());

drop policy if exists "blog_posts_admin_delete" on public.blog_posts;
create policy "blog_posts_admin_delete"
  on public.blog_posts
  for delete
  to authenticated
  using (public.is_webnova_admin());

-- 4.6c public.testimonials (public read visible sample layout cards OR admin; admin write)
drop policy if exists "testimonials_public_select" on public.testimonials;
create policy "testimonials_public_select"
  on public.testimonials
  for select
  to anon, authenticated
  using (is_visible = true or public.is_webnova_admin());

drop policy if exists "testimonials_admin_insert" on public.testimonials;
create policy "testimonials_admin_insert"
  on public.testimonials
  for insert
  to authenticated
  with check (public.is_webnova_admin());

drop policy if exists "testimonials_admin_update" on public.testimonials;
create policy "testimonials_admin_update"
  on public.testimonials
  for update
  to authenticated
  using (public.is_webnova_admin())
  with check (public.is_webnova_admin());

drop policy if exists "testimonials_admin_delete" on public.testimonials;
create policy "testimonials_admin_delete"
  on public.testimonials
  for delete
  to authenticated
  using (public.is_webnova_admin());

-- 4.7 public.enquiries
-- CRITICAL SECURITY:
--   - anon & authenticated can INSERT validated enquiries with consent_accepted = true.
--   - anon has ZERO SELECT, UPDATE, or DELETE policy on public.enquiries!
--   - ONLY public.is_webnova_admin() can SELECT, UPDATE, or DELETE enquiries.
drop policy if exists "enquiries_public_insert" on public.enquiries;
create policy "enquiries_public_insert"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (
    consent_accepted = true
    and char_length(full_name) between 2 and 140
    and char_length(message) between 10 and 4000
  );

drop policy if exists "enquiries_admin_select" on public.enquiries;
create policy "enquiries_admin_select"
  on public.enquiries
  for select
  to authenticated
  using (public.is_webnova_admin());

drop policy if exists "enquiries_admin_update" on public.enquiries;
create policy "enquiries_admin_update"
  on public.enquiries
  for update
  to authenticated
  using (public.is_webnova_admin())
  with check (public.is_webnova_admin());

drop policy if exists "enquiries_admin_delete" on public.enquiries;
create policy "enquiries_admin_delete"
  on public.enquiries
  for delete
  to authenticated
  using (public.is_webnova_admin());

-- -----------------------------------------------------------------------------
-- 5. Supabase Storage Bucket Setup: `webnova-media`
-- Public read for brand logos, favicons, OG assets & demo portfolio visuals;
-- strictly `public.is_webnova_admin()` for upload/update/delete (max 2MB).
-- -----------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'webnova-media',
  'webnova-media',
  true,
  2097152,
  array[
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/gif',
    'image/svg+xml',
    'image/x-icon',
    'image/vnd.microsoft.icon'
  ]
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "webnova_media_public_read" on storage.objects;
create policy "webnova_media_public_read"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'webnova-media');

drop policy if exists "webnova_media_admin_insert" on storage.objects;
create policy "webnova_media_admin_insert"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'webnova-media'
    and public.is_webnova_admin()
  );

drop policy if exists "webnova_media_admin_update" on storage.objects;
create policy "webnova_media_admin_update"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'webnova-media'
    and public.is_webnova_admin()
  )
  with check (
    bucket_id = 'webnova-media'
    and public.is_webnova_admin()
  );

drop policy if exists "webnova_media_admin_delete" on storage.objects;
create policy "webnova_media_admin_delete"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'webnova-media'
    and public.is_webnova_admin()
  );
