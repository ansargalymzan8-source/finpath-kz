-- FinPath KZ: қауіпсіздікті күшейту (1-түзету).
-- Supabase → SQL Editor → осы файлды толық қойып → Run. Қайта іске қосу қауіпсіз.

-- 1) Профильдегі логин аккаунттың email-імен сәйкес болуы керек және өзгертілмейді.
drop policy if exists profiles_insert on public.profiles;
create policy profiles_insert on public.profiles for insert to authenticated
  with check (id = auth.uid() and username = split_part(auth.jwt() ->> 'email', '@', 1));

revoke insert, update on public.profiles from authenticated;
grant insert (id, username, display_name) on public.profiles to authenticated;
grant update (display_name, role) on public.profiles to authenticated;

-- 2) Сынып коды: криптографиялық кездейсоқ, қате әрекеттер шектеледі.
create table if not exists public.join_attempts (
  user_id uuid not null references auth.users (id) on delete cascade,
  attempted_at timestamptz not null default now()
);
alter table public.join_attempts enable row level security;
revoke all on public.join_attempts from anon, authenticated;
create index if not exists join_attempts_user_time on public.join_attempts (user_id, attempted_at);

create or replace function public.create_class(p_name text)
returns public.classes language plpgsql security definer set search_path = public, extensions as $$
declare
  result public.classes;
  new_code text;
  alphabet text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  bytes bytea;
begin
  if not exists (select 1 from profiles where id = auth.uid() and role = 'teacher') then
    raise exception 'Тек мұғалім сынып аша алады';
  end if;
  loop
    bytes := gen_random_bytes(6);
    new_code := '';
    for i in 0..5 loop
      new_code := new_code || substr(alphabet, 1 + (get_byte(bytes, i) % length(alphabet)), 1);
    end loop;
    exit when not exists (select 1 from classes where code = new_code);
  end loop;
  insert into classes (teacher_id, name, code) values (auth.uid(), trim(p_name), new_code) returning * into result;
  return result;
end;
$$;

-- Код табылмаса қате емес, null қайтарады: әрекет жазбасы сақталып қалуы үшін.
create or replace function public.join_class(p_code text)
returns public.classes language plpgsql security definer set search_path = public as $$
declare
  target public.classes;
begin
  if (select count(*) from join_attempts where user_id = auth.uid() and attempted_at > now() - interval '1 hour') >= 10 then
    raise exception 'Тым көп қате әрекет. Бір сағаттан кейін қайталаңыз';
  end if;
  select * into target from classes where code = upper(trim(p_code));
  if target.id is null then
    insert into join_attempts (user_id) values (auth.uid());
    return null;
  end if;
  insert into class_members (class_id, student_id) values (target.id, auth.uid()) on conflict do nothing;
  return target;
end;
$$;

revoke execute on function public.create_class(text), public.join_class(text) from public, anon;
grant execute on function public.create_class(text), public.join_class(text) to authenticated;
