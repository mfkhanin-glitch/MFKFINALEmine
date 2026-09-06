import { Metadata } from 'next';
import { supabase } from '@/lib/supabase/client';
import fs from 'fs';
import path from 'path';

export interface PageSeoRecord {
  id?: string;
  page_path: string;
  meta_title: string;
  meta_description: string;
  keywords?: string[] | string;
  og_title?: string;
  og_description?: string;
  og_image?: string;
  canonical_url?: string;
  updated_at?: string;
}

export const SUPABASE_SEO_SQL = `-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)
create table if not exists page_seo (
  id uuid primary key default gen_random_uuid(),
  page_path text unique not null,
  meta_title text not null,
  meta_description text not null,
  keywords text[],
  og_title text,
  og_description text,
  og_image text,
  canonical_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Enable Row Level Security and allow public read
alter table page_seo enable row level security;

create policy if not exists "Allow public read" 
  on page_seo for select 
  using (true);

create policy if not exists "Allow full access" 
  on page_seo for all 
  using (true)
  with check (true);
`;

const dataFilePath = path.join(process.cwd(), 'data', 'seo.json');
let memorySeoCache: PageSeoRecord[] | null = null;

export function getLocalSeoRecords(): PageSeoRecord[] {
  if (memorySeoCache !== null) return memorySeoCache;
  try {
    if (fs.existsSync(dataFilePath)) {
      const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
      const records = JSON.parse(fileContent);
      memorySeoCache = Array.isArray(records) ? records : (records.seo || []);
      return memorySeoCache || [];
    }
  } catch (err) {
    console.error("Error reading local data/seo.json:", err);
  }
  return [];
}

export function saveLocalSeoRecords(records: PageSeoRecord[]): boolean {
  memorySeoCache = records;
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(records, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.warn("Vercel serverless read-only filesystem check: saved to memory cache instead:", err);
    return false;
  }
}

/**
 * Fetch SEO settings for a given page path from Supabase, falling back to local data/seo.json.
 */
export async function getPageSeo(pagePath: string): Promise<PageSeoRecord | null> {
  const normalizedPath = pagePath === '' ? '/' : (pagePath.startsWith('/') ? pagePath : `/${pagePath}`);

  // 1. Try Supabase first
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('page_seo')
        .select('*')
        .eq('page_path', normalizedPath)
        .maybeSingle();

      if (!error && data) {
        return data as PageSeoRecord;
      }
    } catch (supaErr) {
      console.warn(`Supabase getPageSeo error for ${normalizedPath}:`, supaErr);
    }
  }

  // 2. Fall back to local records
  const localList = getLocalSeoRecords();
  const match = localList.find(r => r.page_path === normalizedPath);
  return match || null;
}

/**
 * Generate Next.js dynamic metadata for any page path.
 */
export async function getPageMetadata(
  pagePath: string,
  fallback?: Metadata
): Promise<Metadata> {
  const seo = await getPageSeo(pagePath);
  const baseUrl = 'https://www.mfkhaninternational.com';
  const fullCanonical = seo?.canonical_url || `${baseUrl}${pagePath === '/' ? '' : pagePath}`;

  if (!seo) {
    return fallback || {
      title: 'MF Khan International | Luxury Menswear & Bespoke Tailoring Vizag',
      description: 'Vizag’s premier destination for luxury wedding suits, designer sherwanis, and bespoke tailoring since 1940.',
    };
  }

  const keywordsArray = Array.isArray(seo.keywords)
    ? seo.keywords
    : (typeof seo.keywords === 'string' ? seo.keywords.split(',').map(s => s.trim()) : undefined);

  return {
    title: {
      absolute: seo.meta_title,
    },
    description: seo.meta_description,
    keywords: keywordsArray,
    alternates: {
      canonical: fullCanonical,
    },
    openGraph: {
      title: seo.og_title || seo.meta_title,
      description: seo.og_description || seo.meta_description,
      url: fullCanonical,
      siteName: 'MF Khan International',
      images: [
        {
          url: seo.og_image || '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: seo.meta_title,
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.og_title || seo.meta_title,
      description: seo.og_description || seo.meta_description,
      images: [seo.og_image || '/og-image.jpg'],
    },
  };
}
