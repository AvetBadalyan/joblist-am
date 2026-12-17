-- Migration: 007_demo_accounts
-- Description: Public, read-only demo accounts.
--
-- The seed accounts become one-click demo logins on the login page. They can
-- read everything a normal user can, but the database rejects every write
-- they attempt, so nobody can change or delete the demo data, even by calling
-- the API directly. Real accounts are not affected (and may still apply to
-- the demo jobs). Run once in the Supabase SQL Editor; safe to re-run.

-- 1. Flag on the profile
ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS is_demo BOOLEAN NOT NULL DEFAULT false;

-- 2. Reject writes made by a demo user. A trigger (rather than an RLS policy)
--    raises a clear error, which the app shows in its existing error toast.
--    SQL Editor / service-role sessions have no auth.uid(), so admin work and
--    re-running the seed still work.
CREATE OR REPLACE FUNCTION public.block_demo_writes()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_demo) THEN
    RAISE EXCEPTION 'Demo accounts are read-only. Create a free account to try this.';
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;

REVOKE ALL ON FUNCTION public.block_demo_writes() FROM PUBLIC;

DROP TRIGGER IF EXISTS block_demo_writes ON jobs;
CREATE TRIGGER block_demo_writes
  BEFORE INSERT OR UPDATE OR DELETE ON jobs
  FOR EACH ROW EXECUTE FUNCTION public.block_demo_writes();

DROP TRIGGER IF EXISTS block_demo_writes ON applications;
CREATE TRIGGER block_demo_writes
  BEFORE INSERT OR UPDATE OR DELETE ON applications
  FOR EACH ROW EXECUTE FUNCTION public.block_demo_writes();

DROP TRIGGER IF EXISTS block_demo_writes ON saved_jobs;
CREATE TRIGGER block_demo_writes
  BEFORE INSERT OR UPDATE OR DELETE ON saved_jobs
  FOR EACH ROW EXECUTE FUNCTION public.block_demo_writes();

DROP TRIGGER IF EXISTS block_demo_writes ON profiles;
CREATE TRIGGER block_demo_writes
  BEFORE UPDATE OR DELETE ON profiles
  FOR EACH ROW EXECUTE FUNCTION public.block_demo_writes();

-- 3. Neutral emails for the seed employers (the original seed used real
--    companies' domains). Updates Auth and the profile copy.
WITH renames(old_email, new_email) AS (
  VALUES
    ('hr@picsart.com',        'employer1@example.com'),
    ('careers@teamviewer.am', 'employer2@example.com'),
    ('jobs@servicetitan.com', 'employer3@example.com')
),
auth_users AS (
  UPDATE auth.users u
  SET email = r.new_email
  FROM renames r
  WHERE u.email = r.old_email
  RETURNING u.id, r.new_email
),
identities AS (
  UPDATE auth.identities i
  SET identity_data = jsonb_set(i.identity_data, '{email}', to_jsonb(a.new_email))
  FROM auth_users a
  WHERE i.user_id = a.id AND i.provider = 'email'
  RETURNING i.user_id
)
UPDATE profiles p
SET email = a.new_email
FROM auth_users a
WHERE p.id = a.id;

-- 4. Mark the seed accounts as demo accounts
UPDATE profiles
SET is_demo = true
WHERE email IN (
  'employer1@example.com',
  'employer2@example.com',
  'employer3@example.com',
  'armen@example.com',
  'anna@example.com'
);

COMMENT ON COLUMN profiles.is_demo IS 'Public read-only demo account: all writes are rejected by block_demo_writes()';
