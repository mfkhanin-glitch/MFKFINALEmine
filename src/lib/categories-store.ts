import fs from 'fs';
import path from 'path';
import { supabase } from '@/lib/supabase/client';

export interface CategoryItem {
  id: string; // e.g. 'wedding/designer-suits'
  slug: string;
  section: 'wedding' | 'formals' | 'custom' | 'heritage';
  sectionLabel: string;
  title: string;
  subtitle: string;
  badge?: string;
  href: string;
  coverImage: string; // Primary hero / catalog card image
  hubImage?: string; // Card image on hub page (/wedding or /formals)
  desc?: string;
  displayOrder?: number;
  productCount?: number;
}

const dataFilePath = path.join(process.cwd(), 'data', 'categories.json');
const STORAGE_BUCKET = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET || 'uploads';
const STORAGE_CONFIG_FILE = 'categories-config.json';

const globalForCategories = globalThis as unknown as {
  categoriesCache: CategoryItem[] | null;
  lastFetchedAt?: number;
  lastMtime?: number;
};

export function normalizeCategory(c: any): CategoryItem {
  return {
    id: c.id,
    slug: c.slug || (c.id ? c.id.split('/').pop() || '' : ''),
    section: c.section || (c.id && c.id.startsWith('wedding') ? 'wedding' : c.id && c.id.startsWith('formals') ? 'formals' : 'custom'),
    sectionLabel: c.sectionLabel || c.sectionlabel || '',
    title: c.title || '',
    subtitle: c.subtitle || '',
    badge: c.badge || '',
    href: c.href || (c.id ? `/${c.id}` : '#'),
    coverImage: c.coverImage || c.coverimage || c.cover_image || c.hubImage || c.hubimage || '',
    hubImage: c.hubImage || c.hubimage || c.hub_image || c.coverImage || c.coverimage || '',
    desc: c.desc || '',
    displayOrder: c.displayOrder || c.displayorder || c.display_order || 0,
    productCount: c.productCount || c.productcount || 0
  };
}

export function getLocalCategories(): CategoryItem[] {
  try {
    if (fs.existsSync(dataFilePath)) {
      const stats = fs.statSync(dataFilePath);
      if (
        globalForCategories.categoriesCache && 
        Array.isArray(globalForCategories.categoriesCache) &&
        globalForCategories.lastMtime &&
        stats.mtimeMs === globalForCategories.lastMtime
      ) {
        return globalForCategories.categoriesCache;
      }

      const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
      const data = JSON.parse(fileContent);
      globalForCategories.categoriesCache = (data.categories || []).map(normalizeCategory);
      globalForCategories.lastMtime = stats.mtimeMs;
      return globalForCategories.categoriesCache || [];
    }
    globalForCategories.categoriesCache = [];
    return [];
  } catch (error) {
    console.error("Error reading local categories file:", error);
    return globalForCategories.categoriesCache || [];
  }
}

export function saveLocalCategories(categories: CategoryItem[]): boolean {
  globalForCategories.categoriesCache = categories.map(normalizeCategory);
  try {
    const dir = path.dirname(dataFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dataFilePath, JSON.stringify({ categories: globalForCategories.categoriesCache }, null, 2), 'utf-8');
    try {
      const stats = fs.statSync(dataFilePath);
      globalForCategories.lastMtime = stats.mtimeMs;
    } catch {
      globalForCategories.lastMtime = Date.now();
    }
    return true;
  } catch (error) {
    console.warn("Serverless read-only filesystem check: saved to memory cache:", error);
    globalForCategories.lastMtime = Date.now();
    return false;
  }
}

/**
 * Robust async category fetcher that queries Supabase (both Table and Storage fallback)
 * and merges with local defaults for instant reliability.
 */
export async function getCategories(): Promise<CategoryItem[]> {
  const local = getLocalCategories();
  
  if (!supabase) {
    return local;
  }

  // 1. Try Supabase Table: public.categories
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*');

    if (!error && data && data.length > 0) {
      const dbMap = new Map(data.map((c: any) => [c.id, normalizeCategory(c)]));
      const merged = local.map(locCat => {
        const fromDb = dbMap.get(locCat.id);
        return fromDb ? { ...locCat, ...fromDb } : locCat;
      });

      // Also append any new categories only in DB
      data.forEach((dbItem: any) => {
        if (!merged.some(m => m.id === dbItem.id)) {
          merged.push(normalizeCategory(dbItem));
        }
      });

      globalForCategories.categoriesCache = merged;
      return merged;
    }
  } catch (tableErr) {
    // If table doesn't exist yet, we fall through to storage fallback
  }

  // 2. Try Supabase Storage Fallback: categories-config.json
  try {
    const { data: fileData, error: storageErr } = await supabase.storage
      .from(STORAGE_BUCKET)
      .download(STORAGE_CONFIG_FILE);

    if (!storageErr && fileData) {
      const text = await fileData.text();
      const parsed = JSON.parse(text);
      const storageList: any[] = Array.isArray(parsed) ? parsed : (parsed.categories || []);
      if (storageList.length > 0) {
        const storeMap = new Map(storageList.map((c: any) => [c.id, normalizeCategory(c)]));
        const merged = local.map(locCat => {
          const fromStore = storeMap.get(locCat.id);
          return fromStore ? { ...locCat, ...fromStore } : locCat;
        });

        globalForCategories.categoriesCache = merged;
        return merged;
      }
    }
  } catch (storageErr) {
    // Storage fallback not found or empty, return local
  }

  return local;
}

/**
 * Persists category updates across:
 * 1. Supabase 'categories' Table (if table exists)
 * 2. Supabase Storage bucket 'categories-config.json' (instant cloud persistence without SQL setup)
 * 3. Serverless in-memory cache
 * 4. Local file system (if writable)
 */
export async function persistCategoryUpdate(
  updatedCategory: Partial<CategoryItem> & { id: string }
): Promise<{ success: boolean; category: CategoryItem; error?: string }> {
  // Get current state
  let allCategories = await getCategories();
  const index = allCategories.findIndex(c => c.id === updatedCategory.id);

  if (index === -1) {
    return { success: false, category: updatedCategory as any, error: 'Category not found' };
  }

  const existing = allCategories[index];
  const newCover = updatedCategory.coverImage || updatedCategory.hubImage || existing.coverImage;
  const newHub = updatedCategory.hubImage || updatedCategory.coverImage || existing.hubImage || newCover;

  const merged: CategoryItem = normalizeCategory({
    ...existing,
    ...updatedCategory,
    coverImage: newCover,
    hubImage: newHub,
    updated_at: new Date().toISOString()
  });

  allCategories[index] = merged;

  // 1. Update in-memory & local file
  saveLocalCategories(allCategories);

  // 2. Cloud Persistence via Supabase
  if (supabase) {
    // A. Upsert to Supabase 'categories' Table
    try {
      await supabase
        .from('categories')
        .upsert(merged, { onConflict: 'id' });
    } catch (dbErr) {
      console.warn("Notice: categories table upsert bypassed (table may not exist yet):", dbErr);
    }

    // B. Save snapshot into Supabase Storage Bucket as JSON
    // This guarantees immediate persistence across all serverless lambda instances on Vercel
    try {
      const buffer = Buffer.from(JSON.stringify({ categories: allCategories }, null, 2), 'utf-8');
      await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(STORAGE_CONFIG_FILE, buffer, {
          contentType: 'application/json',
          upsert: true
        });
    } catch (storageErr) {
      console.warn("Notice: Supabase storage config backup error:", storageErr);
    }
  }

  return { success: true, category: merged };
}

export function getCategoryConfig(categoryId: string): CategoryItem | undefined {
  const all = getLocalCategories();
  return all.find(c => c.id === categoryId || c.slug === categoryId || c.href === categoryId);
}
