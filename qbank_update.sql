-- ObGynity: run ONCE in Supabase -> SQL Editor -> New query -> Run.
-- Lets the question bank accept True/False and Short answer questions and a focus label.
alter table public.questions add column if not exists focus text;
alter table public.questions drop constraint if exists questions_type_check;
alter table public.questions add constraint questions_type_check check (type in ('sba','case','tf','short'));
