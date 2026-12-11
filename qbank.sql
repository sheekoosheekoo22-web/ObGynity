-- ObGynity question bank: run once in Supabase → SQL Editor → New query → Run.
-- Safe to run again: it only creates what is missing and replaces the policies.

-- Who is the admin (same email as in index.html)
create or replace function public.qb_is_admin() returns boolean
language sql stable as $$
  select coalesce(auth.jwt() ->> 'email', '') = 'sheekooabozar@gmail.com'
$$;

-- 1. Uploaded sources (a PDF, slides, a document, or a library book)
create table if not exists public.qb_sources (
  id          bigint generated always as identity primary key,
  title       text not null,
  kind        text not null default 'lectures',   -- lectures | sheets | exams | books
  topic       text,                               -- null = Claude picks the topic per question
  file_name   text,
  units       int  default 0,                     -- pages / slides / sections read
  status      text default 'ready',               -- ready | generating | paused | done
  created_at  timestamptz default now()
);

-- 2. The source split into batches that Claude works through one by one
create table if not exists public.qb_chunks (
  id         bigint generated always as identity primary key,
  source_id  bigint not null references public.qb_sources(id) on delete cascade,
  idx        int  not null,
  ref        text,                -- e.g. "Pages 4 – 7"
  lec        text,                -- library chapter id when made from a built-in book
  body       text,                -- extracted text with [Page n] markers
  images     jsonb,               -- scanned pages sent to Claude as pictures
  status     text default 'pending',   -- pending | done | error | failed
  tries      int  default 0,
  made       int  default 0,      -- questions saved from this batch
  points     int  default 0,      -- testable points Claude found
  covered    int  default 0,      -- points with at least one question
  error      text
);
create index if not exists qb_chunks_src on public.qb_chunks(source_id, status, idx);

-- 3. The questions
create table if not exists public.questions (
  id           bigint generated always as identity primary key,
  source_id    bigint references public.qb_sources(id) on delete cascade,
  chunk_id     bigint,
  type         text not null default 'sba' check (type in ('sba','case')),
  difficulty   text not null default 'medium' check (difficulty in ('easy','medium','hard')),
  topic        text,
  lec          text,
  stem         text not null,
  options      jsonb not null,
  answer       int  not null,
  explanation  text,
  why_wrong    jsonb,
  ref          text,
  point        text,
  flags        jsonb not null default '[]'::jsonb,
  status       text not null default 'draft' check (status in ('draft','approved','rejected')),
  created_at   timestamptz default now(),
  reviewed_at  timestamptz
);
create index if not exists questions_status on public.questions(status);
create index if not exists questions_src on public.questions(source_id, status);

-- Row level security: students read approved questions only; the admin does everything
alter table public.qb_sources enable row level security;
alter table public.qb_chunks  enable row level security;
alter table public.questions  enable row level security;

drop policy if exists qb_sources_read  on public.qb_sources;
drop policy if exists qb_sources_admin on public.qb_sources;
drop policy if exists qb_chunks_admin  on public.qb_chunks;
drop policy if exists questions_read   on public.questions;
drop policy if exists questions_admin  on public.questions;

create policy qb_sources_read  on public.qb_sources for select using (true);
create policy qb_sources_admin on public.qb_sources for all using (public.qb_is_admin()) with check (public.qb_is_admin());
create policy qb_chunks_admin  on public.qb_chunks  for all using (public.qb_is_admin()) with check (public.qb_is_admin());
create policy questions_read   on public.questions  for select using (status = 'approved' or public.qb_is_admin());
create policy questions_admin  on public.questions  for all using (public.qb_is_admin()) with check (public.qb_is_admin());

grant select on public.qb_sources, public.questions to anon, authenticated;
grant insert, update, delete on public.qb_sources, public.questions to authenticated;
grant select, insert, update, delete on public.qb_chunks to authenticated;
