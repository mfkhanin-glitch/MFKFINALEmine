-- ============================================================
-- COMPLETE SUPABASE SCHEMA & PERMISSIONS SETUP
-- Execute this entire script in your Supabase SQL Editor:
-- https://supabase.com/dashboard/project/_/sql/new
-- ============================================================

-- 1. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  fid TEXT,
  name TEXT,
  "categoryId" TEXT,
  "desc" TEXT,
  image TEXT,
  images JSONB DEFAULT '[]'::jsonb,
  "createdAt" TEXT,
  "updatedAt" TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access on products" ON public.products;
DROP POLICY IF EXISTS "Allow full access on products" ON public.products;

CREATE POLICY "Allow public read access on products"
ON public.products FOR SELECT
TO public
USING (true);

CREATE POLICY "Allow full access on products"
ON public.products FOR ALL
TO public
USING (true)
WITH CHECK (true);


-- 2. BLOGS TABLE
CREATE TABLE IF NOT EXISTS public.blogs (
  id TEXT PRIMARY KEY,
  title TEXT,
  slug TEXT,
  excerpt TEXT,
  content TEXT,
  category TEXT,
  date TEXT,
  image TEXT,
  images JSONB DEFAULT '[]'::jsonb,
  "createdAt" TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access on blogs" ON public.blogs;
DROP POLICY IF EXISTS "Allow full access on blogs" ON public.blogs;

CREATE POLICY "Allow public read access on blogs"
ON public.blogs FOR SELECT
TO public
USING (true);

CREATE POLICY "Allow full access on blogs"
ON public.blogs FOR ALL
TO public
USING (true)
WITH CHECK (true);


-- 3. MEASUREMENTS TABLE
CREATE TABLE IF NOT EXISTS public.measurements (
  id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name TEXT,
  phone TEXT,
  email TEXT,
  category TEXT,
  notes TEXT,
  data JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.measurements ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public insert on measurements" ON public.measurements;
DROP POLICY IF EXISTS "Allow full access on measurements" ON public.measurements;

CREATE POLICY "Allow public insert on measurements"
ON public.measurements FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "Allow full access on measurements"
ON public.measurements FOR ALL
TO public
USING (true)
WITH CHECK (true);


-- 4. CATEGORIES TABLE (Category Covers & Showcases)
CREATE TABLE IF NOT EXISTS public.categories (
  id TEXT PRIMARY KEY,
  slug TEXT,
  section TEXT,
  "sectionLabel" TEXT,
  title TEXT,
  subtitle TEXT,
  badge TEXT,
  href TEXT,
  "coverImage" TEXT,
  "hubImage" TEXT,
  "desc" TEXT,
  "displayOrder" INTEGER,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read access on categories" ON public.categories;
DROP POLICY IF EXISTS "Allow full access on categories" ON public.categories;

CREATE POLICY "Allow public read access on categories"
ON public.categories FOR SELECT
TO public
USING (true);

CREATE POLICY "Allow full access on categories"
ON public.categories FOR ALL
TO public
USING (true)
WITH CHECK (true);


-- 5. STORAGE BUCKET FOR UPLOADED PHOTOS
INSERT INTO storage.buckets (id, name, public)
VALUES ('uploads', 'uploads', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Storage bucket access policies
DROP POLICY IF EXISTS "Allow public view uploads" ON storage.objects;
DROP POLICY IF EXISTS "Allow public upload files" ON storage.objects;
DROP POLICY IF EXISTS "Allow public update files" ON storage.objects;
DROP POLICY IF EXISTS "Allow public delete files" ON storage.objects;

CREATE POLICY "Allow public view uploads"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'uploads');

CREATE POLICY "Allow public upload files"
ON storage.objects FOR INSERT
TO public
WITH CHECK (bucket_id = 'uploads');

CREATE POLICY "Allow public update files"
ON storage.objects FOR UPDATE
TO public
USING (bucket_id = 'uploads')
WITH CHECK (bucket_id = 'uploads');

CREATE POLICY "Allow public delete files"
ON storage.objects FOR DELETE
TO public
USING (bucket_id = 'uploads');
