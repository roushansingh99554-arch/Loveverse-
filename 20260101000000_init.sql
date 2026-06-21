-- supabase/schema.sql
-- Run this once in your Supabase project's SQL Editor
-- (Dashboard > SQL Editor > New query > paste this whole file > Run)

-- 1. Table that stores every created LoveVerse page
create table if not exists public.pages (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  recipient_name text not null,
  relationship_type text not null,
  sender_name text not null,
  nickname text,
  description text,
  hero_message text,
  about_description text,
  timeline jsonb default '[]'::jsonb,        -- [{tag,title,text}]
  letter_text text,
  special_date date,                         -- used for the live counter
  mood_question_override text,
  photos jsonb default '[]'::jsonb,          -- [{url, caption}]
  song_url text,                             -- public URL in Supabase Storage
  song_title text,
  song_artist text,
  theme_override text,                       -- optional manual theme key
  views int default 0,
  created_at timestamptz default now()
);

-- Slug lookups happen on every page view, so index it
create index if not exists pages_slug_idx on public.pages (slug);

-- 2. Row Level Security
alter table public.pages enable row level security;

-- Anyone can read a page by slug (it's a shareable link by design)
create policy "Public pages are viewable by anyone"
  on public.pages for select
  using ( true );

-- Inserts/updates go through the server API route using the service role
-- key, which bypasses RLS — so no public insert/update policy is defined
-- here. This keeps page creation server-validated.

-- 3. Storage bucket for photos + song uploads
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

-- Public read access to uploaded media (so pages render for anyone with the link)
create policy "Public media is viewable by anyone"
  on storage.objects for select
  using ( bucket_id = 'media' );

-- Uploads are performed server-side via the service role key in the API
-- route, so no public insert policy is required on storage.objects either.
