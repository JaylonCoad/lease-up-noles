begin;

-- True when the logged-in user's profile has role = 'admin'.
-- security definer lets it read profiles without depending on the profiles policies,
-- and search_path = '' stops it from being tricked into using a look-alike table.
create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke execute on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- Admin listing management (#26). Reads stay public through the existing select policy.
create policy "Admins can add listings"
  on public.listings
  for insert
  to authenticated
  with check ((select public.is_admin()));

create policy "Admins can edit listings"
  on public.listings
  for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "Admins can delete listings"
  on public.listings
  for delete
  to authenticated
  using ((select public.is_admin()));

-- Review moderation (#27): admins can remove any review.
create policy "Admins can delete reviews"
  on public.reviews
  for delete
  to authenticated
  using ((select public.is_admin()));

commit;
