-- FinPath KZ: мұғалімнің оқушыға хабарлары (2-түзету).
-- Supabase → SQL Editor → + New → осы файлды қойып → Run. Қайта іске қосу қауіпсіз.

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  sender_id uuid not null references public.profiles (id) on delete cascade,
  recipient_id uuid not null references public.profiles (id) on delete cascade,
  body text not null check (char_length(trim(body)) between 1 and 1000),
  created_at timestamptz not null default now(),
  read_at timestamptz
);
create index if not exists messages_recipient on public.messages (recipient_id, created_at desc);
alter table public.messages enable row level security;

-- Жіберу: тек сол сыныптың мұғалімі, тек сол сыныптың оқушысына.
drop policy if exists messages_insert on public.messages;
create policy messages_insert on public.messages for insert to authenticated
  with check (
    sender_id = auth.uid()
    and exists (select 1 from classes c where c.id = class_id and c.teacher_id = auth.uid())
    and exists (select 1 from class_members m where m.class_id = messages.class_id and m.student_id = recipient_id)
  );

-- Оқу: жіберуші мен алушы ғана.
drop policy if exists messages_select on public.messages;
create policy messages_select on public.messages for select to authenticated
  using (sender_id = auth.uid() or recipient_id = auth.uid());

-- Оқылды деп белгілеу: тек алушы.
drop policy if exists messages_update on public.messages;
create policy messages_update on public.messages for update to authenticated
  using (recipient_id = auth.uid()) with check (recipient_id = auth.uid());

-- Өшіру: жіберуші.
drop policy if exists messages_delete on public.messages;
create policy messages_delete on public.messages for delete to authenticated
  using (sender_id = auth.uid());

revoke all on public.messages from anon, authenticated;
grant select, delete on public.messages to authenticated;
grant insert (class_id, sender_id, recipient_id, body) on public.messages to authenticated;
grant update (read_at) on public.messages to authenticated;
