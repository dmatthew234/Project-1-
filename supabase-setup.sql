-- Fitness club: run this once in Supabase (SQL Editor, New query, paste, Run).
-- It is safe to run again. It never deletes your data.

-- 1. Your app's data: one private row for each login
create table if not exists public.app_state (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  rev bigint not null default 1,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  constraint app_state_size check (octet_length(data::text) < 3000000)
);
-- 2. Steps from your Apple Watch, and the private key the shortcut uses
create table if not exists public.step_days (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null,
  n integer not null check (n between 1 and 99999),
  sent_at timestamptz not null default now(),
  primary key (user_id, day)
);
create table if not exists public.step_links (
  user_id uuid primary key references auth.users (id) on delete cascade,
  key_hash text not null unique
);

-- 3. Lock everything, then let each person reach only their own rows
alter table public.app_state enable row level security;
alter table public.step_days enable row level security;
alter table public.step_links enable row level security;
revoke all on public.app_state, public.step_days, public.step_links from anon, authenticated;
grant select, insert, update on public.app_state to authenticated;
grant select on public.step_days to authenticated;

drop policy if exists "own data" on public.app_state;
create policy "own data" on public.app_state for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
drop policy if exists "own steps" on public.step_days;
create policy "own steps" on public.step_days for select to authenticated using (user_id = (select auth.uid()));

-- 4. Save, but only over the copy this phone last saw
create or replace function public.save_state(p_rev bigint, p_data jsonb) returns jsonb
language plpgsql security invoker set search_path = '' as $$
declare v_rev bigint; v_data jsonb;
begin
  if p_rev is null then
    insert into public.app_state (user_id, data) values (auth.uid(), p_data) on conflict (user_id) do nothing returning rev into v_rev;
  else
    update public.app_state set data = p_data, rev = rev + 1, updated_at = now() where user_id = auth.uid() and rev = p_rev returning rev into v_rev;
  end if;
  if v_rev is not null then return jsonb_build_object('saved', true, 'rev', v_rev); end if;
  select rev, data into v_rev, v_data from public.app_state where user_id = auth.uid();
  return jsonb_build_object('saved', false, 'rev', v_rev, 'data', v_data);
end $$;

-- 5. Make a new private steps key. The old one stops working
create or replace function public.new_step_link() returns text
language plpgsql security definer set search_path = '' as $$
declare k text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
begin
  if auth.uid() is null then raise exception 'Please log in'; end if;
  insert into public.step_links (user_id, key_hash) values (auth.uid(), encode(sha256(convert_to(k, 'UTF8')), 'hex'))
    on conflict (user_id) do update set key_hash = excluded.key_hash;
  return k;
end $$;

-- 6. What the iPhone shortcut calls. It can only add steps, never read anything
create or replace function public.send_steps(key text, steps text) returns text
language plpgsql security definer set search_path = '' as $$
declare who uuid; v integer;
begin
  select l.user_id into who from public.step_links l where l.key_hash = encode(sha256(convert_to(send_steps.key, 'UTF8')), 'hex');
  if who is null then raise exception 'This steps key has stopped working. Copy a new one from Fitness club.'; end if;
  v := round(substring(replace(replace(send_steps.steps, ',', ''), ' ', '') from '^\d{1,9}(?:\.\d+)?')::numeric);
  if v is null or v < 1 or v > 99999 then raise exception 'No steps were found to send.'; end if;
  insert into public.step_days (user_id, day, n) values (who, (now() at time zone 'Europe/London')::date, v)
    on conflict (user_id, day) do update set n = excluded.n, sent_at = now();
  return v || ' steps sent to Fitness club';
end $$;

revoke all on function public.save_state(bigint, jsonb), public.new_step_link(), public.send_steps(text, text) from public, anon, authenticated;
grant execute on function public.save_state(bigint, jsonb), public.new_step_link() to authenticated;
grant execute on function public.send_steps(text, text) to anon, authenticated;

-- 7. Private photos: gym slips and meal diary
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values ('photos', 'photos', false, 2000000, array['image/jpeg']) on conflict (id) do nothing;
drop policy if exists "own photos" on storage.objects;
create policy "own photos" on storage.objects for all to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- 8. Food pictures: counts lookups, 40 a day, for the first person who signed up only
create table if not exists public.food_looks (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null default current_date,
  n integer not null default 0,
  primary key (user_id, day)
);
alter table public.food_looks enable row level security;
revoke all on public.food_looks from anon, authenticated;
create or replace function public.use_food_look() returns text language plpgsql security definer set search_path = '' as $$
declare me uuid := (select auth.uid()); c integer;
begin
  if me is null or me is distinct from (select id from auth.users order by created_at limit 1) then return 'no'; end if;
  insert into public.food_looks as f (user_id, n) values (me, 1)
    on conflict (user_id, day) do update set n = f.n + 1 where f.n < 40 returning n into c;
  delete from public.food_looks where user_id = me and day < current_date - 40;
  return case when c is null then 'limit' else 'ok' end;
end $$;
revoke all on function public.use_food_look() from public, anon;
grant execute on function public.use_food_look() to authenticated;
