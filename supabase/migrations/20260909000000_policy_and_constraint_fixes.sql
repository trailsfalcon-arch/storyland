-- Allow parents to award badges from the client once that feature ships.
CREATE POLICY "Parents can award child badges"
  ON public.user_badges
  FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Keep updated_at current on profile and story edits.
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS users_updated_at ON public.users;
CREATE TRIGGER users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS stories_updated_at ON public.stories;
CREATE TRIGGER stories_updated_at
  BEFORE UPDATE ON public.stories
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.stories
  DROP CONSTRAINT IF EXISTS stories_status_check;
ALTER TABLE public.stories
  ADD CONSTRAINT stories_status_check
  CHECK (status IN ('draft', 'review', 'published', 'archived'));

ALTER TABLE public.stories
  DROP CONSTRAINT IF EXISTS stories_age_check;
ALTER TABLE public.stories
  ADD CONSTRAINT stories_age_check
  CHECK (age_min >= 1 AND age_max >= age_min AND age_max <= 18);

ALTER TABLE public.users
  DROP CONSTRAINT IF EXISTS users_age_check;
ALTER TABLE public.users
  ADD CONSTRAINT users_age_check
  CHECK (child_age >= 1 AND child_age <= 18);
