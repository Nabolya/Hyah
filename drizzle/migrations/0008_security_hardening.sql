-- Hayah security hardening. Idempotent: safe to run more than once.
-- Run in the Supabase SQL editor AFTER 0000-0007.

-- 1) Patients could insert rows into bills for themselves (including rows
--    already marked paid). Only staff may create bills.
drop policy if exists "ins bills" on public.bills;
create policy "ins bills" on public.bills for insert to authenticated with check (
  (select public.has_role((select auth.uid()),'admin'))
  or (select public.has_role((select auth.uid()),'nurse'))
  or public.doctor_owns_patient(patient_id)
);

-- 2) A patient may edit her own profile, but not clinical fields that staff
--    record (vitals, room, last visit) or the account link.
create or replace function public.is_clinic_actor()
returns boolean language sql stable security definer set search_path = public as $$
  select (select auth.uid()) is null
      or public.is_staff((select auth.uid()))
$$;
revoke execute on function public.is_clinic_actor() from public, anon;
grant execute on function public.is_clinic_actor() to authenticated, service_role;

create or replace function public.guard_patient_write()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if public.is_clinic_actor() then
    return new;
  end if;
  if tg_op = 'INSERT' then
    if new.bp is not null or new.pulse is not null or new.temp is not null
       or new.weight is not null or new.room is not null or new.last_visit is not null then
      raise exception 'clinical fields are recorded by staff';
    end if;
  elsif new.bp is distinct from old.bp
     or new.pulse is distinct from old.pulse
     or new.temp is distinct from old.temp
     or new.weight is distinct from old.weight
     or new.room is distinct from old.room
     or new.last_visit is distinct from old.last_visit
     or new.user_id is distinct from old.user_id then
    raise exception 'clinical fields are recorded by staff';
  end if;
  return new;
end $$;

drop trigger if exists guard_patient_write on public.patients;
create trigger guard_patient_write
  before insert or update on public.patients
  for each row execute function public.guard_patient_write();

-- 3) Only staff may mark a visit completed; patients book as 'scheduled'.
create or replace function public.guard_appointment_status()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if public.is_clinic_actor() then
    return new;
  end if;
  if tg_op = 'INSERT' and new.status <> 'scheduled' then
    raise exception 'new appointments must be scheduled';
  end if;
  if tg_op = 'UPDATE' and new.status = 'completed' and old.status <> 'completed' then
    raise exception 'only staff may complete an appointment';
  end if;
  return new;
end $$;

drop trigger if exists guard_appointment_status on public.appointments;
create trigger guard_appointment_status
  before insert or update on public.appointments
  for each row execute function public.guard_appointment_status();

-- 4) Never remove the last admin (the sign-up trigger would then hand the
--    admin role to the next person who registers).
create or replace function public.guard_last_admin()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if old.role = 'admin'
     and not exists (select 1 from public.user_roles where role = 'admin' and id <> old.id)
     and exists (select 1 from auth.users where id = old.user_id) then
    raise exception 'cannot remove the last admin';
  end if;
  return old;
end $$;

drop trigger if exists guard_last_admin on public.user_roles;
create trigger guard_last_admin
  before delete on public.user_roles
  for each row execute function public.guard_last_admin();
