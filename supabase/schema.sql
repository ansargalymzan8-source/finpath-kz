-- FinPath KZ: мұғалім режимі мен бұлттағы прогресс.
-- Supabase → SQL Editor → New query → осы файлды толық қойып → Run.
-- Қайта іске қоссаңыз да қауіпсіз (if not exists / or replace).

create extension if not exists pgcrypto;

-- ---------- Кестелер ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique check (username ~ '^[a-z0-9._-]{3,32}$'),
  display_name text not null check (char_length(display_name) between 1 and 60),
  role text not null default 'student' check (role in ('student', 'teacher')),
  created_at timestamptz not null default now()
);

create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  code text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.class_members (
  class_id uuid not null references public.classes (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (class_id, student_id)
);

create table if not exists public.progress (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  xp integer not null default 0 check (xp between 0 and 100000),
  modules_done integer not null default 0 check (modules_done between 0 and 100),
  stars integer not null default 0 check (stars between 0 and 1000),
  daily_done integer not null default 0 check (daily_done between 0 and 100),
  game_best integer check (game_best between 0 and 100),
  data jsonb not null default '{}'::jsonb check (pg_column_size(data) < 200000),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.class_members enable row level security;
alter table public.progress enable row level security;

-- ---------- Көмекші функциялар (RLS ішінде рекурсия болмауы үшін) ----------
create or replace function public.is_teacher_of(student uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from class_members m join classes c on c.id = m.class_id
    where m.student_id = student and c.teacher_id = auth.uid()
  );
$$;

create or replace function public.is_member_of(target_class uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from class_members where class_id = target_class and student_id = auth.uid());
$$;

-- ---------- Ережелер (RLS) ----------
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_teacher_of(id));
drop policy if exists profiles_insert on public.profiles;
create policy profiles_insert on public.profiles for insert to authenticated
  with check (id = auth.uid());
drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists classes_select on public.classes;
create policy classes_select on public.classes for select to authenticated
  using (teacher_id = auth.uid() or public.is_member_of(id));
drop policy if exists classes_update on public.classes;
create policy classes_update on public.classes for update to authenticated
  using (teacher_id = auth.uid()) with check (teacher_id = auth.uid());
drop policy if exists classes_delete on public.classes;
create policy classes_delete on public.classes for delete to authenticated
  using (teacher_id = auth.uid());

drop policy if exists members_select on public.class_members;
create policy members_select on public.class_members for select to authenticated
  using (student_id = auth.uid() or exists (select 1 from classes c where c.id = class_id and c.teacher_id = auth.uid()));
drop policy if exists members_delete on public.class_members;
create policy members_delete on public.class_members for delete to authenticated
  using (student_id = auth.uid() or exists (select 1 from classes c where c.id = class_id and c.teacher_id = auth.uid()));

drop policy if exists progress_select on public.progress;
create policy progress_select on public.progress for select to authenticated
  using (user_id = auth.uid() or public.is_teacher_of(user_id));
drop policy if exists progress_insert on public.progress;
create policy progress_insert on public.progress for insert to authenticated
  with check (user_id = auth.uid());
drop policy if exists progress_update on public.progress;
create policy progress_update on public.progress for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------- Сервер жағындағы әрекеттер ----------
-- Мұғалім сынып ашады: код серверде жасалады.
create or replace function public.create_class(p_name text)
returns public.classes language plpgsql security definer set search_path = public as $$
declare
  result public.classes;
  new_code text;
  alphabet text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
begin
  if not exists (select 1 from profiles where id = auth.uid() and role = 'teacher') then
    raise exception 'Тек мұғалім сынып аша алады';
  end if;
  loop
    new_code := '';
    for i in 1..6 loop
      new_code := new_code || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1);
    end loop;
    exit when not exists (select 1 from classes where code = new_code);
  end loop;
  insert into classes (teacher_id, name, code) values (auth.uid(), trim(p_name), new_code) returning * into result;
  return result;
end;
$$;

-- Оқушы сыныпқа кодпен қосылады: басқа сыныптардың тізімі ашылмайды.
create or replace function public.join_class(p_code text)
returns public.classes language plpgsql security definer set search_path = public as $$
declare
  target public.classes;
begin
  select * into target from classes where code = upper(trim(p_code));
  if target.id is null then
    raise exception 'Сынып коды табылмады';
  end if;
  insert into class_members (class_id, student_id) values (target.id, auth.uid()) on conflict do nothing;
  return target;
end;
$$;

-- Пайдаланушы өз аккаунтын толық өшіреді.
create or replace function public.delete_me()
returns void language plpgsql security definer set search_path = public, auth as $$
begin
  delete from auth.users where id = auth.uid();
end;
$$;

-- ---------- Рұқсаттар ----------
revoke all on public.profiles, public.classes, public.class_members, public.progress from anon;
grant select, insert, update on public.profiles to authenticated;
grant select, update, delete on public.classes to authenticated;
grant select, delete on public.class_members to authenticated;
grant select, insert, update on public.progress to authenticated;
revoke execute on function public.create_class(text), public.join_class(text), public.delete_me(), public.is_teacher_of(uuid), public.is_member_of(uuid) from public, anon;
grant execute on function public.create_class(text), public.join_class(text), public.delete_me(), public.is_teacher_of(uuid), public.is_member_of(uuid) to authenticated;
