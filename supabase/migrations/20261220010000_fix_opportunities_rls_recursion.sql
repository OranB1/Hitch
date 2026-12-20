-- The opportunities and opportunity_applications SELECT policies referred to each other,
-- so any signed-in read of opportunities failed with "infinite recursion detected in policy"
-- (broken since applicants_can_view_applied_opportunities, 23 Aug 2026).
-- These helpers run as the owner (bypassing RLS) and answer the same questions without the loop.
create or replace function public.my_applied_opportunity_ids()
returns setof uuid
language sql
stable
security definer
set search_path = ''
as $$
  select opportunity_id from public.opportunity_applications where applicant_id = (select auth.uid());
$$;

create or replace function public.is_poster_of(p_opportunity_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.opportunities
    where id = p_opportunity_id and poster_id = (select auth.uid())
  );
$$;

revoke all on function public.my_applied_opportunity_ids() from public, anon;
revoke all on function public.is_poster_of(uuid) from public, anon;
grant execute on function public.my_applied_opportunity_ids() to authenticated;
grant execute on function public.is_poster_of(uuid) to authenticated;

drop policy "Applicants can view opportunities they applied to" on public.opportunities;
create policy "Applicants can view opportunities they applied to" on public.opportunities
  for select to authenticated
  using (id in (select public.my_applied_opportunity_ids()));

drop policy "Posters can view applications to their own opportunities" on public.opportunity_applications;
create policy "Posters can view applications to their own opportunities" on public.opportunity_applications
  for select to authenticated
  using (public.is_poster_of(opportunity_id));

drop policy "Posters can update status of applications to their own opportun" on public.opportunity_applications;
create policy "Posters can update status of applications to their own opportun" on public.opportunity_applications
  for update to authenticated
  using (public.is_poster_of(opportunity_id));
