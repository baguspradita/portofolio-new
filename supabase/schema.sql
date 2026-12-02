-- Portfolio Management Schema, RLS Policies, and Initial Seed Data
-- Run this script in the Supabase SQL Editor.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ---------------------------------------------------------------------------
-- Helper Trigger Function
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_users (
  email text PRIMARY KEY CHECK (email = lower(trim(email)) AND length(email) > 0),
  user_id uuid UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE
);

ALTER TABLE public.admin_users
  ADD COLUMN IF NOT EXISTS user_id uuid UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE;

CREATE TABLE IF NOT EXISTS public.site_profile (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  brand_handle text NOT NULL,
  full_name text NOT NULL,
  display_name text NOT NULL,
  role_title text NOT NULL,
  hero_description text NOT NULL,
  is_available boolean NOT NULL DEFAULT true,
  availability_text text NOT NULL,
  hero_focus text NOT NULL,
  hero_core_stack text NOT NULL,
  about_heading text NOT NULL,
  about_bio_1 text NOT NULL,
  about_bio_2 text NOT NULL,
  contact_heading text NOT NULL,
  contact_subheading text NOT NULL,
  contact_email text NOT NULL DEFAULT '',
  cv_url text NOT NULL DEFAULT '',
  formspree_endpoint text DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.site_profile
  ADD COLUMN IF NOT EXISTS contact_email text NOT NULL DEFAULT '';

ALTER TABLE public.site_profile
  ADD COLUMN IF NOT EXISTS cv_url text NOT NULL DEFAULT '';

ALTER TABLE public.site_profile
  ADD COLUMN IF NOT EXISTS formspree_endpoint text DEFAULT '';

ALTER TABLE public.site_profile
  ALTER COLUMN formspree_endpoint DROP NOT NULL,
  ALTER COLUMN formspree_endpoint SET DEFAULT '',
  DROP CONSTRAINT IF EXISTS site_profile_formspree_endpoint_check;

CREATE TABLE IF NOT EXISTS public.focus_areas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  icon_key text NOT NULL CHECK (
    icon_key IN ('server', 'monitor', 'graduation-cap', 'lightbulb', 'code', 'database')
  ),
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.skill_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  icon_key text NOT NULL CHECK (
    icon_key IN ('server', 'monitor', 'wrench', 'code', 'database', 'terminal', 'layers', 'cpu')
  ),
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES public.skill_categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (category_id, name)
);

CREATE TABLE IF NOT EXISTS public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  project_type text NOT NULL,
  role text NOT NULL DEFAULT '',
  problem text NOT NULL DEFAULT '',
  solution text NOT NULL DEFAULT '',
  description text NOT NULL,
  tech_stack text[] NOT NULL DEFAULT '{}',
  github_url text CHECK (github_url IS NULL OR github_url ~* '^https?://'),
  github_backend_url text CHECK (github_backend_url IS NULL OR github_backend_url ~* '^https?://'),
  github_frontend_url text CHECK (github_frontend_url IS NULL OR github_frontend_url ~* '^https?://'),
  demo_url text CHECK (demo_url IS NULL OR demo_url ~* '^https?://'),
  media_url text CHECK (media_url IS NULL OR media_url ~* '^(https?://|/[^/])'),
  is_published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS role text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS problem text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS solution text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS media_url text;

CREATE TABLE IF NOT EXISTS public.social_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  url text NOT NULL CHECK (url ~* '^https?://'),
  icon_key text NOT NULL CHECK (
    icon_key IN ('github', 'linkedin', 'mail', 'globe', 'twitter', 'x', 'instagram')
  ),
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_focus_areas_sort
  ON public.focus_areas (sort_order, created_at);

CREATE INDEX IF NOT EXISTS idx_skill_categories_sort
  ON public.skill_categories (sort_order, created_at);

CREATE INDEX IF NOT EXISTS idx_skills_category_sort
  ON public.skills (category_id, sort_order, created_at);

CREATE INDEX IF NOT EXISTS idx_projects_published_sort
  ON public.projects (is_published, sort_order, created_at);

CREATE INDEX IF NOT EXISTS idx_social_links_sort
  ON public.social_links (sort_order, created_at);

-- ---------------------------------------------------------------------------
-- Updated-At Triggers
-- ---------------------------------------------------------------------------
DROP TRIGGER IF EXISTS trg_site_profile_updated_at ON public.site_profile;
CREATE TRIGGER trg_site_profile_updated_at
  BEFORE UPDATE ON public.site_profile
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_focus_areas_updated_at ON public.focus_areas;
CREATE TRIGGER trg_focus_areas_updated_at
  BEFORE UPDATE ON public.focus_areas
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_skill_categories_updated_at ON public.skill_categories;
CREATE TRIGGER trg_skill_categories_updated_at
  BEFORE UPDATE ON public.skill_categories
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_projects_updated_at ON public.projects;
CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_social_links_updated_at ON public.social_links;
CREATE TRIGGER trg_social_links_updated_at
  BEFORE UPDATE ON public.social_links
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Admin Authorization Helper
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, auth
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM auth.users u
    INNER JOIN public.admin_users a
      ON lower(a.email) = lower(trim(u.email))
    WHERE u.id = auth.uid()
      AND u.email IS NOT NULL
      AND u.email_confirmed_at IS NOT NULL
      AND (a.user_id IS NULL OR a.user_id = u.id)
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- ---------------------------------------------------------------------------
-- Row Level Security (RLS)
-- ---------------------------------------------------------------------------
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.focus_areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skill_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;

-- admin_users: verified admin can check record; no client writes
DROP POLICY IF EXISTS "Admin users can view own record" ON public.admin_users;
CREATE POLICY "Admin users can view own record"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

-- site_profile policies
DROP POLICY IF EXISTS "Public can read site_profile" ON public.site_profile;
CREATE POLICY "Public can read site_profile"
  ON public.site_profile
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admin can insert site_profile" ON public.site_profile;
CREATE POLICY "Admin can insert site_profile"
  ON public.site_profile
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin can update site_profile" ON public.site_profile;
CREATE POLICY "Admin can update site_profile"
  ON public.site_profile
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin can delete site_profile" ON public.site_profile;
CREATE POLICY "Admin can delete site_profile"
  ON public.site_profile
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- focus_areas policies
DROP POLICY IF EXISTS "Public can read focus_areas" ON public.focus_areas;
CREATE POLICY "Public can read focus_areas"
  ON public.focus_areas
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admin can insert focus_areas" ON public.focus_areas;
CREATE POLICY "Admin can insert focus_areas"
  ON public.focus_areas
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin can update focus_areas" ON public.focus_areas;
CREATE POLICY "Admin can update focus_areas"
  ON public.focus_areas
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin can delete focus_areas" ON public.focus_areas;
CREATE POLICY "Admin can delete focus_areas"
  ON public.focus_areas
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- skill_categories policies
DROP POLICY IF EXISTS "Public can read skill_categories" ON public.skill_categories;
CREATE POLICY "Public can read skill_categories"
  ON public.skill_categories
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admin can insert skill_categories" ON public.skill_categories;
CREATE POLICY "Admin can insert skill_categories"
  ON public.skill_categories
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin can update skill_categories" ON public.skill_categories;
CREATE POLICY "Admin can update skill_categories"
  ON public.skill_categories
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin can delete skill_categories" ON public.skill_categories;
CREATE POLICY "Admin can delete skill_categories"
  ON public.skill_categories
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- skills policies
DROP POLICY IF EXISTS "Public can read skills" ON public.skills;
CREATE POLICY "Public can read skills"
  ON public.skills
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admin can insert skills" ON public.skills;
CREATE POLICY "Admin can insert skills"
  ON public.skills
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin can update skills" ON public.skills;
CREATE POLICY "Admin can update skills"
  ON public.skills
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin can delete skills" ON public.skills;
CREATE POLICY "Admin can delete skills"
  ON public.skills
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- projects policies (anon reads published only; admin reads all)
DROP POLICY IF EXISTS "Anon can read published projects" ON public.projects;
CREATE POLICY "Anon can read published projects"
  ON public.projects
  FOR SELECT
  TO anon
  USING (is_published = true);

DROP POLICY IF EXISTS "Authenticated can read published or admin all projects" ON public.projects;
CREATE POLICY "Authenticated can read published or admin all projects"
  ON public.projects
  FOR SELECT
  TO authenticated
  USING (
    is_published = true
    OR public.is_admin()
  );

DROP POLICY IF EXISTS "Admin can insert projects" ON public.projects;
CREATE POLICY "Admin can insert projects"
  ON public.projects
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin can update projects" ON public.projects;
CREATE POLICY "Admin can update projects"
  ON public.projects
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin can delete projects" ON public.projects;
CREATE POLICY "Admin can delete projects"
  ON public.projects
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- social_links policies
DROP POLICY IF EXISTS "Public can read social_links" ON public.social_links;
CREATE POLICY "Public can read social_links"
  ON public.social_links
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admin can insert social_links" ON public.social_links;
CREATE POLICY "Admin can insert social_links"
  ON public.social_links
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin can update social_links" ON public.social_links;
CREATE POLICY "Admin can update social_links"
  ON public.social_links
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin can delete social_links" ON public.social_links;
CREATE POLICY "Admin can delete social_links"
  ON public.social_links
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ---------------------------------------------------------------------------
-- Seed Data (Idempotent via deterministic IDs + ON CONFLICT DO NOTHING)
-- ---------------------------------------------------------------------------
INSERT INTO public.site_profile (
  id,
  brand_handle,
  full_name,
  display_name,
  role_title,
  hero_description,
  is_available,
  availability_text,
  hero_focus,
  hero_core_stack,
  about_heading,
  about_bio_1,
  about_bio_2,
  contact_heading,
  contact_subheading,
  contact_email,
  formspree_endpoint
) VALUES (
  1,
  'bagusprdta',
  'Muhamad Bagus Pradita Kalifatullah',
  E'Muhamad Bagus\nPradita K.',
  'Backend & Frontend Developer',
  'Building functional, responsive web applications with reliable backend architecture and clear user interfaces.',
  true,
  'Open to work & internships',
  'REST APIs, Databases & Web UI',
  'Laravel, Express.js, React, SQL',
  'Building across backend and frontend',
  'I am a 6th-semester Informatics student focused on full-stack web application development. My work spans both backend and frontend engineering, from designing database schemas and server logic to building responsive, easy-to-use interfaces.',
  'I enjoy learning new tools, strengthening my programming fundamentals, and applying what I study across real web projects. For me, each project is an opportunity to solve concrete problems and improve as a developer.',
  'Get in Touch',
  'Interested in working together? Reach out directly by email or through the profiles below.',
  'baguspradita050205@gmail.com',
  'https://formspree.io/f/xrevajbn'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.focus_areas (id, title, description, icon_key, sort_order) VALUES
  (
    '11111111-1111-4111-8111-111111111101',
    'Backend Development',
    'Designing REST APIs, database schemas, and server-side application logic.',
    'server',
    1
  ),
  (
    '11111111-1111-4111-8111-111111111102',
    'Frontend Development',
    'Building responsive, accessible, and maintainable web interfaces.',
    'monitor',
    2
  ),
  (
    '11111111-1111-4111-8111-111111111103',
    'Computer Science',
    '6th-semester Informatics undergraduate student.',
    'graduation-cap',
    3
  ),
  (
    '11111111-1111-4111-8111-111111111104',
    'Continuous Learning',
    'Exploring new engineering tools and practical development standards.',
    'lightbulb',
    4
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.skill_categories (id, title, icon_key, sort_order) VALUES
  ('22222222-2222-4222-8222-222222222201', 'Backend', 'server', 1),
  ('22222222-2222-4222-8222-222222222202', 'Frontend', 'monitor', 2),
  ('22222222-2222-4222-8222-222222222203', 'Tools', 'wrench', 3)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.skills (id, category_id, name, sort_order) VALUES
  -- Backend
  ('33333333-3333-4333-8333-333333333101', '22222222-2222-4222-8222-222222222201', 'PHP', 1),
  ('33333333-3333-4333-8333-333333333102', '22222222-2222-4222-8222-222222222201', 'Laravel', 2),
  ('33333333-3333-4333-8333-333333333103', '22222222-2222-4222-8222-222222222201', 'CodeIgniter', 3),
  ('33333333-3333-4333-8333-333333333104', '22222222-2222-4222-8222-222222222201', 'Node.js', 4),
  ('33333333-3333-4333-8333-333333333105', '22222222-2222-4222-8222-222222222201', 'Express.js', 5),
  ('33333333-3333-4333-8333-333333333106', '22222222-2222-4222-8222-222222222201', 'MySQL', 6),
  ('33333333-3333-4333-8333-333333333107', '22222222-2222-4222-8222-222222222201', 'PostgreSQL', 7),
  ('33333333-3333-4333-8333-333333333108', '22222222-2222-4222-8222-222222222201', 'REST API', 8),
  -- Frontend
  ('33333333-3333-4333-8333-333333333201', '22222222-2222-4222-8222-222222222202', 'HTML', 1),
  ('33333333-3333-4333-8333-333333333202', '22222222-2222-4222-8222-222222222202', 'CSS', 2),
  ('33333333-3333-4333-8333-333333333203', '22222222-2222-4222-8222-222222222202', 'Tailwind CSS', 3),
  ('33333333-3333-4333-8333-333333333204', '22222222-2222-4222-8222-222222222202', 'JavaScript', 4),
  ('33333333-3333-4333-8333-333333333205', '22222222-2222-4222-8222-222222222202', 'shadcn/ui', 5),
  ('33333333-3333-4333-8333-333333333206', '22222222-2222-4222-8222-222222222202', 'Bootstrap', 6),
  ('33333333-3333-4333-8333-333333333207', '22222222-2222-4222-8222-222222222202', 'React', 7),
  -- Tools
  ('33333333-3333-4333-8333-333333333301', '22222222-2222-4222-8222-222222222203', 'Git', 1),
  ('33333333-3333-4333-8333-333333333302', '22222222-2222-4222-8222-222222222203', 'GitHub', 2),
  ('33333333-3333-4333-8333-333333333303', '22222222-2222-4222-8222-222222222203', 'Supabase', 3),
  ('33333333-3333-4333-8333-333333333304', '22222222-2222-4222-8222-222222222203', 'Vercel', 4),
  ('33333333-3333-4333-8333-333333333305', '22222222-2222-4222-8222-222222222203', 'Postman', 5),
  ('33333333-3333-4333-8333-333333333306', '22222222-2222-4222-8222-222222222203', 'pgAdmin', 6),
  ('33333333-3333-4333-8333-333333333307', '22222222-2222-4222-8222-222222222203', 'XAMPP', 7),
  ('33333333-3333-4333-8333-333333333308', '22222222-2222-4222-8222-222222222203', 'Visual Studio Code', 8),
  ('33333333-3333-4333-8333-333333333309', '22222222-2222-4222-8222-222222222203', 'Antigravity', 9),
  ('33333333-3333-4333-8333-333333333310', '22222222-2222-4222-8222-222222222203', 'Qoder', 10)
ON CONFLICT DO NOTHING;

INSERT INTO public.projects (
  id,
  title,
  project_type,
  role,
  problem,
  solution,
  description,
  tech_stack,
  github_url,
  github_backend_url,
  github_frontend_url,
  demo_url,
  media_url,
  is_published,
  sort_order
) VALUES
  (
    '44444444-4444-4444-8444-444444444401',
    'AetherNote',
    'Full-Stack',
    'Solo Full-Stack Developer',
    'Needed a lightweight personal notes and journaling app with persistent cloud storage and private user access.',
    'Built an Express.js REST API backed by PostgreSQL on Supabase with JWT authentication and a vanilla HTML, CSS, and JavaScript client deployed on Vercel.',
    'A digital notes and journaling web application built with an Express.js REST API, PostgreSQL on Supabase, JWT authentication, and a vanilla HTML, CSS, and JavaScript frontend configured for Vercel deployment.',
    ARRAY['JavaScript', 'Express', 'Supabase'],
    'https://github.com/baguspradita/AetherNote.git',
    NULL,
    NULL,
    'https://aether-note-beta.vercel.app/',
    NULL,
    true,
    1
  ),
  (
    '44444444-4444-4444-8444-444444444402',
    'Web-Based Library Information System with Automated Fine Calculation',
    'Web System',
    'Full-Stack Developer',
    'Manual book lending records and overdue fine calculations made school library tracking slow and error-prone.',
    'Developed a Laravel 12 and MySQL web system automating borrowing, returns, and overdue fine calculations with role-based access for students, teachers, and librarians.',
    'A school library management system supporting book borrowing, returns, automated overdue fine calculation, and catalog management, with role-based access control for students, teachers, and librarians.',
    ARRAY['Laravel 12', 'Blade', 'Tailwind CSS v4', 'Vite', 'MySQL'],
    'https://github.com/baguspradita/perpustakaan-muhi.git',
    NULL,
    NULL,
    'https://baguspradita.my.id/',
    NULL,
    true,
    2
  ),
  (
    '44444444-4444-4444-8444-444444444403',
    'E-Commerce Backend with Laravel Passport',
    'REST API',
    'Backend Developer',
    'E-commerce storefronts require secure OAuth2 token handling and consistent endpoints across products, carts, orders, and notifications.',
    'Engineered Kede REST API in Laravel 12 with Laravel Passport OAuth2, request validation, eager loading, pagination, search/filtering, and seeded demo data.',
    'Kede REST API is a Laravel 12 e-commerce backend with OAuth2 authentication via Laravel Passport. It provides RESTful modules for users, products, carts, orders, reviews, favorites, notifications, and payments, complete with request validation, eager loading, pagination, search, filtering, and seeded demo data.',
    ARRAY['Laravel 12', 'Laravel Passport', 'MySQL', 'Vite', 'Tailwind CSS', 'Axios (HTTP client)'],
    'https://github.com/baguspradita/restapi-kede.git',
    NULL,
    NULL,
    NULL,
    NULL,
    true,
    3
  ),
  (
    '44444444-4444-4444-8444-444444444404',
    'Fitness Tracker',
    'Full-Stack',
    'Solo Full-Stack Developer',
    'Tracking workouts, nutrition, and body measurements across separate tools makes long-term progress hard to review.',
    'Built a decoupled React and Express application with PostgreSQL, Prisma, and JWT auth to log daily fitness metrics and visualize goal progress.',
    'A full-stack fitness tracking application built with React, Express, and PostgreSQL for logging workouts, nutrition, body measurements, and personal goals with progress charts.',
    ARRAY['React', 'Express', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'JWT'],
    NULL,
    'https://github.com/baguspradita/fitnes-tracker-backend.git',
    'https://github.com/baguspradita/fitnes-tracker-frontend.git',
    NULL,
    NULL,
    true,
    4
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.social_links (id, label, url, icon_key, sort_order) VALUES
  (
    '55555555-5555-4555-8555-555555555501',
    'GitHub',
    'https://github.com/baguspradita',
    'github',
    1
  ),
  (
    '55555555-5555-4555-8555-555555555502',
    'LinkedIn',
    'https://www.linkedin.com/in/bagus-pradita/',
    'linkedin',
    2
  )
ON CONFLICT (id) DO NOTHING;

-- ---------------------------------------------------------------------------
-- Admin Setup Instructions
-- ---------------------------------------------------------------------------
-- 1. In Supabase Dashboard -> Authentication -> Providers -> Email:
--    Create your single admin account and disable "Enable Signups".
-- 2. Register that exact admin email in public.admin_users so RLS write
--    policies authorize your authenticated session (must match ADMIN_EMAIL):
--
-- INSERT INTO public.admin_users (email)
-- VALUES ('your-admin-email@example.com')
-- ON CONFLICT (email) DO NOTHING;
