-- Run this in your Supabase SQL Editor

create table if not exists public.project_reactions (
  project_id text not null,
  reaction_type text not null,
  count integer not null default 0 check (count >= 0),
  primary key (project_id, reaction_type)
);

alter table public.project_reactions enable row level security;

drop policy if exists "Anyone can read project reactions" on public.project_reactions;
create policy "Anyone can read project reactions"
  on public.project_reactions for select
  to anon, authenticated
  using (true);

create or replace function public.toggle_project_reaction(
  p_project_id text,
  p_prev_reaction text default null,
  p_next_reaction text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  allowed text[] := array['like', 'love', 'care', 'haha', 'wow', 'sad', 'angry', 'star'];
begin
  if p_prev_reaction is not null and p_prev_reaction = any(allowed) then
    update public.project_reactions
      set count = greatest(0, count - 1)
      where project_id = p_project_id and reaction_type = p_prev_reaction;
  end if;

  if p_next_reaction is not null and p_next_reaction = any(allowed) then
    insert into public.project_reactions (project_id, reaction_type, count)
      values (p_project_id, p_next_reaction, 1)
    on conflict (project_id, reaction_type)
      do update set count = public.project_reactions.count + 1;
  end if;
end;
$$;

grant execute on function public.toggle_project_reaction(text, text, text) to anon, authenticated;

do $$
begin
  alter publication supabase_realtime add table public.project_reactions;
exception
  when duplicate_object then null;
end $$;
