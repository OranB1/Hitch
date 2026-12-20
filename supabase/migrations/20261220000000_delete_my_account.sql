-- Lets a signed-in user delete their own account and everything tied to it.
-- Their CV is removed from the `cvs` bucket by the app first, because storage objects
-- can't be deleted from SQL. Projects they posted go too, with the applications and
-- saves on those projects, since nobody would be left to manage them.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Not signed in';
  end if;

  delete from public.opportunity_applications
  where applicant_id = uid
     or opportunity_id in (select id from public.opportunities where poster_id = uid);

  delete from public.saved_listings
  where user_id = uid
     or opportunity_id in (select id from public.opportunities where poster_id = uid);

  delete from public.opportunities where poster_id = uid;
  delete from public.portfolio_bonus_flags where user_id = uid;
  delete from public.portfolio_selections where user_id = uid;
  delete from public.profiles where id = uid;
  delete from auth.users where id = uid;
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
