-- ObGynity: run ONCE in Supabase -> SQL Editor -> New query -> Run.
-- Stores only links (Google Drive etc.). No file storage, no bucket, no download usage.

create table if not exists public.materials (
  id bigint generated always as identity primary key,
  title text not null,
  folder text not null default 'Other',
  url text,
  created_at timestamptz default now()
);

-- in case the older upload version of this table was already created
alter table public.materials add column if not exists url text;
do $$ begin
  if exists (select 1 from information_schema.columns
             where table_schema='public' and table_name='materials' and column_name='path') then
    alter table public.materials alter column path drop not null;
  end if;
end $$;

alter table public.materials enable row level security;

drop policy if exists materials_read on public.materials;
create policy materials_read on public.materials
  for select to anon, authenticated using (true);

drop policy if exists materials_admin on public.materials;
create policy materials_admin on public.materials
  for all to authenticated
  using ((auth.jwt() ->> 'email') = 'sheekooabozar@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'sheekooabozar@gmail.com');
