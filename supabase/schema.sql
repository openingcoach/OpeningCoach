-- Opening Coach: Supabase database schema.
-- Run this once in your Supabase project: Dashboard -> SQL Editor -> New query -> paste -> Run.
-- It is safe to run again (it drops and recreates the policies and functions).

-- ============================================================ tables

-- One row per registered user (created automatically on sign-up).
create table if not exists public.profiles (
  id                uuid primary key references auth.users (id) on delete cascade,
  email             text,
  created_at        timestamptz not null default now(),
  last_seen_at      timestamptz,
  chesscom_username text,
  plan              text not null default 'free',      -- 'free' | 'premium' (for later)
  is_admin          boolean not null default false,
  sessions          integer not null default 0,         -- number of visits
  total_seconds     integer not null default 0,         -- active time on the site
  country           text,
  language          text,
  notes             text                                -- your private admin notes about the user
);

-- Usage events (page views, puzzles solved, lines reviewed, ...).
create table if not exists public.events (
  id          bigint generated always as identity primary key,
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  session_id  text,
  type        text not null check (char_length(type) <= 40),
  data        jsonb check (data is null or octet_length(data::text) <= 4000),
  created_at  timestamptz not null default now()
);
create index if not exists events_created_idx on public.events (created_at desc);
create index if not exists events_user_idx on public.events (user_id, created_at desc);
create index if not exists events_type_idx on public.events (type, created_at desc);

-- Each user's training progress (repertoire, spaced-repetition cards, puzzle rating, settings),
-- so it follows them to any device.
create table if not exists public.user_data (
  user_id     uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  data        jsonb not null check (octet_length(data::text) <= 3000000),
  updated_at  timestamptz not null default now()
);

-- Usernames (log in with username or email + password). Unique, case-insensitive.
alter table public.profiles add column if not exists username text;
alter table public.profiles drop constraint if exists profiles_username_format;
alter table public.profiles add constraint profiles_username_format
  check (username is null or username ~ '^[A-Za-z0-9_]{3,20}$');
create unique index if not exists profiles_username_key on public.profiles (lower(username));

-- ============================================================ sign-up trigger

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, username)
  values (new.id, new.email, nullif(trim(new.raw_user_meta_data ->> 'username'), ''))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================ helpers

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select p.is_admin from public.profiles p where p.id = auth.uid()), false);
$$;

-- Called by the app: updates "last seen", visit count, active time and chess.com name.
-- Users cannot change their own plan or admin flag (there is no update policy for them).
create or replace function public.touch(
  p_new_session boolean default false,
  p_seconds integer default 0,
  p_chesscom text default null,
  p_language text default null,
  p_country text default null)
returns json language plpgsql security definer set search_path = public as $$
declare r public.profiles;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  update public.profiles set
    last_seen_at      = now(),
    sessions          = sessions + case when p_new_session then 1 else 0 end,
    total_seconds     = total_seconds + greatest(0, least(coalesce(p_seconds, 0), 900)),
    chesscom_username = coalesce(nullif(left(p_chesscom, 60), ''), chesscom_username),
    language          = coalesce(left(p_language, 20), language),
    country           = coalesce(left(p_country, 60), country)
  where id = auth.uid()
  returning * into r;
  return json_build_object('plan', r.plan, 'is_admin', r.is_admin, 'created_at', r.created_at, 'username', r.username);
end $$;

-- ============================================================ table access
-- Newer Supabase projects do not expose new tables automatically, so allow signed-in users
-- to use them. The row-level-security policies below still decide WHICH rows each user may touch.
-- Anonymous visitors get no access at all.
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles  to authenticated;
grant select, insert                 on public.events    to authenticated;
grant select, insert, update, delete on public.user_data to authenticated;

-- ============================================================ row level security

alter table public.profiles  enable row level security;
alter table public.events    enable row level security;
alter table public.user_data enable row level security;

drop policy if exists "profiles: read own or admin" on public.profiles;
create policy "profiles: read own or admin" on public.profiles
  for select using (id = auth.uid() or public.is_admin());

drop policy if exists "profiles: admin update" on public.profiles;
create policy "profiles: admin update" on public.profiles
  for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "profiles: admin delete" on public.profiles;
create policy "profiles: admin delete" on public.profiles
  for delete using (public.is_admin());

drop policy if exists "events: insert own" on public.events;
create policy "events: insert own" on public.events
  for insert with check (user_id = auth.uid());

drop policy if exists "events: admin read" on public.events;
create policy "events: admin read" on public.events
  for select using (public.is_admin());

drop policy if exists "user_data: own" on public.user_data;
create policy "user_data: own" on public.user_data
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ============================================================ admin dashboard functions

create or replace function public.admin_overview()
returns json language plpgsql stable security definer set search_path = public as $$
declare res json;
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  select json_build_object(
    'users',        (select count(*) from profiles),
    'premium',      (select count(*) from profiles where plan = 'premium'),
    'new_today',    (select count(*) from profiles where created_at >= date_trunc('day', now())),
    'new_7d',       (select count(*) from profiles where created_at >= now() - interval '7 days'),
    'new_30d',      (select count(*) from profiles where created_at >= now() - interval '30 days'),
    'active_today', (select count(*) from profiles where last_seen_at >= date_trunc('day', now())),
    'active_7d',    (select count(*) from profiles where last_seen_at >= now() - interval '7 days'),
    'active_30d',   (select count(*) from profiles where last_seen_at >= now() - interval '30 days'),
    'sessions',     (select coalesce(sum(sessions), 0) from profiles),
    'hours',        (select round(coalesce(sum(total_seconds), 0) / 3600.0, 1) from profiles),
    'events_today', (select count(*) from events where created_at >= date_trunc('day', now()))
  ) into res;
  return res;
end $$;

-- One row per day: active users, new users, visits, puzzles, reviews, games played vs the coach.
create or replace function public.admin_daily(p_days integer default 30)
returns table (day date, active_users bigint, new_users bigint, sessions bigint, puzzles bigint, reviews bigint, games bigint)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  return query
  with days as (
    select generate_series((now() - make_interval(days => p_days - 1))::date, now()::date, interval '1 day')::date as d
  )
  select d.d,
    (select count(distinct e.user_id) from events e where e.created_at::date = d.d),
    (select count(*) from profiles p where p.created_at::date = d.d),
    (select count(*) from events e where e.created_at::date = d.d and e.type = 'session_start'),
    (select count(*) from events e where e.created_at::date = d.d and e.type = 'puzzle'),
    (select count(*) from events e where e.created_at::date = d.d and e.type = 'review'),
    (select count(*) from events e where e.created_at::date = d.d and e.type = 'play')
  from days d order by d.d;
end $$;

-- How much each feature/page is used.
create or replace function public.admin_usage(p_days integer default 30)
returns table (type text, detail text, n bigint, users bigint)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  return query
  select e.type, coalesce(e.data ->> 'route', e.data ->> 'mode', ''), count(*), count(distinct e.user_id)
  from events e
  where e.created_at >= now() - make_interval(days => p_days) and e.type <> 'session_start'
  group by 1, 2 order by 3 desc limit 200;
end $$;

-- Devices / browsers / sources for new visits.
create or replace function public.admin_devices(p_days integer default 30)
returns table (kind text, value text, n bigint)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'admins only'; end if;
  return query
  select k.kind, k.value, count(*) from (
    select 'device'::text as kind, coalesce(e.data ->> 'device', '?') as value from events e
      where e.type = 'session_start' and e.created_at >= now() - make_interval(days => p_days)
    union all
    select 'browser', coalesce(e.data ->> 'browser', '?') from events e
      where e.type = 'session_start' and e.created_at >= now() - make_interval(days => p_days)
    union all
    select 'referrer', coalesce(nullif(e.data ->> 'referrer', ''), 'direct') from events e
      where e.type = 'session_start' and e.created_at >= now() - make_interval(days => p_days)
  ) k group by 1, 2 order by 1, 3 desc;
end $$;

grant execute on function public.touch(boolean, integer, text, text, text) to authenticated;
grant execute on function public.admin_overview() to authenticated;
grant execute on function public.admin_daily(integer) to authenticated;
grant execute on function public.admin_usage(integer) to authenticated;
grant execute on function public.admin_devices(integer) to authenticated;
revoke execute on function public.touch(boolean, integer, text, text, text) from public, anon;
revoke execute on function public.admin_overview() from public, anon;
revoke execute on function public.admin_daily(integer) from public, anon;
revoke execute on function public.admin_usage(integer) from public, anon;
revoke execute on function public.admin_devices(integer) from public, anon;

-- ============================================================ accounts (username + password)

-- Sign-up form: is this email / username already registered?
-- An email that signed up but never confirmed does not count (signing up again re-sends the link),
-- and a username held by that same unconfirmed email is not "taken" either.
create or replace function public.account_exists(p_email text default null, p_username text default null)
returns json language sql stable security definer set search_path = public as $$
  select json_build_object(
    'email', exists (select 1 from auth.users u
                     where lower(u.email) = lower(trim(p_email)) and u.email_confirmed_at is not null),
    'username', exists (select 1 from public.profiles p join auth.users u on u.id = p.id
                        where lower(p.username) = lower(trim(p_username))
                          and (u.email_confirmed_at is not null or lower(u.email) <> lower(coalesce(trim(p_email), '')))));
$$;

-- Log in with a username: returns the account's email ONLY when the password is right,
-- so nobody can look up someone else's email from their username.
create or replace function public.login_email(p_login text, p_password text)
returns text language sql stable security definer set search_path = public, extensions as $$
  select u.email from public.profiles p join auth.users u on u.id = p.id
  where lower(p.username) = lower(trim(p_login))
    and coalesce(u.encrypted_password, '') <> ''
    and u.encrypted_password = crypt(p_password, u.encrypted_password)
  limit 1;
$$;

-- Signed-in users without a username (older accounts) can choose one in Settings.
create or replace function public.set_username(p_username text)
returns text language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if p_username !~ '^[A-Za-z0-9_]{3,20}$' then
    raise exception 'Usernames are 3-20 letters, digits or _';
  end if;
  if exists (select 1 from profiles where lower(username) = lower(p_username) and id <> auth.uid()) then
    raise exception 'That username is taken';
  end if;
  update profiles set username = p_username where id = auth.uid();
  return p_username;
end $$;

grant usage on schema public to anon;
grant execute on function public.account_exists(text, text) to anon, authenticated;
grant execute on function public.login_email(text, text) to anon, authenticated;
grant execute on function public.set_username(text) to authenticated;
revoke execute on function public.set_username(text) from public, anon;

-- ============================================================ contact messages
-- Visitors send messages from the About page (signed in or not). Only admins can read them.
create table if not exists public.messages (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  user_id     uuid references auth.users(id) on delete set null,
  name        text,
  email       text,
  message     text not null,
  is_read     boolean not null default false
);
alter table public.messages enable row level security;
create index if not exists messages_created_idx on public.messages (created_at desc);
-- Table access for signed-in users; the RLS policies below then let only admins see or change rows.
-- (No insert grant: messages are added only through send_message().)
grant select, update, delete on public.messages to authenticated;
revoke all on public.messages from anon;

drop policy if exists "messages: admin read" on public.messages;
create policy "messages: admin read" on public.messages for select using (public.is_admin());
drop policy if exists "messages: admin update" on public.messages;
create policy "messages: admin update" on public.messages for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "messages: admin delete" on public.messages;
create policy "messages: admin delete" on public.messages for delete using (public.is_admin());

-- Sending goes through this function (no direct insert), which checks the input and limits spam.
create or replace function public.send_message(p_name text, p_email text, p_message text)
returns void language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  p_message := btrim(coalesce(p_message, ''));
  if length(p_message) < 2 then raise exception 'Please write a message.'; end if;
  if length(p_message) > 4000 then raise exception 'The message is too long (4000 characters at most).'; end if;
  if p_email is not null and p_email <> '' and p_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'That email address does not look right.'; end if;
  if uid is not null and (select count(*) from public.messages where user_id = uid and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'You have sent several messages in the last hour. Please try again later.';
  end if;
  if uid is null and (select count(*) from public.messages where user_id is null and created_at > now() - interval '1 hour') >= 30 then
    raise exception 'Too many messages right now. Please try again later, or send an email.';
  end if;
  insert into public.messages (user_id, name, email, message)
  values (uid, left(nullif(btrim(p_name), ''), 100), left(nullif(btrim(p_email), ''), 200), p_message);
end $$;
grant execute on function public.send_message(text, text, text) to anon, authenticated;

-- ============================================================ make yourself admin
-- 1) Sign in to your website once with your own email (so your account exists).
-- 2) Then run this line here, with YOUR email:
--
--    update public.profiles set is_admin = true where email = 'you@example.com';
