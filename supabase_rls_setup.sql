-- ============================================================
-- SUPABASE ROW LEVEL SECURITY (RLS) FIX
-- Execute this script in your Supabase Dashboard SQL Editor:
-- https://supabase.com/dashboard/project/_/sql/new
-- ============================================================

-- 1. Enable RLS on all 3 tables
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.measurements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------
-- 2. POLICIES FOR 'products'
-- ------------------------------------------------------------
-- Drop existing policies if any
DROP POLICY IF EXISTS "Allow public read access on products" ON public.products;
DROP POLICY IF EXISTS "Allow full access on products" ON public.products;

-- Public can view/read all products
CREATE POLICY "Allow public read access on products"
ON public.products FOR SELECT
TO public
USING (true);

-- Allow insert/update/delete for app functionality
CREATE POLICY "Allow full access on products"
ON public.products FOR ALL
TO public
USING (true)
WITH CHECK (true);

-- ------------------------------------------------------------
-- 3. POLICIES FOR 'blogs'
-- ------------------------------------------------------------
-- Drop existing policies if any
DROP POLICY IF EXISTS "Allow public read access on blogs" ON public.blogs;
DROP POLICY IF EXISTS "Allow full access on blogs" ON public.blogs;

-- Public can view/read all blogs
CREATE POLICY "Allow public read access on blogs"
ON public.blogs FOR SELECT
TO public
USING (true);

-- Allow insert/update/delete for admin journal management
CREATE POLICY "Allow full access on blogs"
ON public.blogs FOR ALL
TO public
USING (true)
WITH CHECK (true);

-- ------------------------------------------------------------
-- 4. POLICIES FOR 'measurements'
-- ------------------------------------------------------------
-- Drop existing policies if any
DROP POLICY IF EXISTS "Allow public insert on measurements" ON public.measurements;
DROP POLICY IF EXISTS "Allow full access on measurements" ON public.measurements;

-- Anyone (customers) can submit custom measurement forms
CREATE POLICY "Allow public insert on measurements"
ON public.measurements FOR INSERT
TO public
WITH CHECK (true);

-- Allow reading and managing submitted measurements
CREATE POLICY "Allow full access on measurements"
ON public.measurements FOR ALL
TO public
USING (true)
WITH CHECK (true);
