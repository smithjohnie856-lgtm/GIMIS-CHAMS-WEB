-- Kuingia bure kama zamani. Endesha TU kama ulikwisha endesha web-security.sql. Ni salama kurudia.
alter table public.staff_users alter column job set default 'attendant';
update public.staff_users set job = 'attendant' where job is null;
drop policy if exists staff_only on public.tokens;
drop policy if exists staff_only on public.history;
