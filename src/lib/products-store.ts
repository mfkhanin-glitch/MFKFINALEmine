import fs from 'fs';
import path from 'path';
import { supabase } from '@/lib/supabase/client';

export interface ProductItem {
  id: string;
  fid?: string;
  name: string;
  categoryId: string;
  category?: string;
  desc?: string;
  image: string;
  images: string[];
  createdAt?: string;
  updatedAt?: string;
  [key: string]: any;
}

const dataFilePath = path.join(process.cwd(), 'data', 'products.json');
const STORAGE_BUCKET = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET || 'uploads';
const STORAGE_CONFIG_FILE = 'products-config.json';

const globalForProducts = globalThis as unknown as {
  productsCache: ProductItem[] | null;
  lastFetchedAt: number;
  lastMtime: number;
};

export const categoryPrefixes: Record<string, string> = {
  'wedding/designer-suits': '10',
  'wedding/indo-western': '11',
  'wedding/sherwani': '12',
  'wedding/pattu-dhoti': '14',
  'wedding/designer-shirts': '13',
  'wedding/jodhpuri-suits': '13',
  'couture/bridal-lehenga': '50',
  'couture/lehengas': '50',
  'couture': '50',
  'formals/business-suits': '20',
  'formals/blazers': '21',
  'formals/shirts': '22',
  'custom-tailoring/suit': '30',
  'custom-tailoring/tuxedo': '31',
  'custom-tailoring/tuxedos': '31',
  'custom-tailoring/three-piece': '32',
  'custom-tailoring/three-piece-suits': '32',
  'custom-tailoring/double-breasted': '33',
  'custom-tailoring/double-breasted-suits': '33',
  'custom-tailoring/custom-blazers': '34',
  'custom-tailoring/sherwani': '35',
  'custom-tailoring/sherwanis': '35',
  'custom-tailoring/indo-western': '36',
  'custom-tailoring/indo-western-3pc': '36',
  'custom-tailoring/indo-western-classic': '36',
  'custom-tailoring/bandhgala': '37',
  'custom-tailoring/bandhgalas': '37',
  'custom-tailoring/bandhgala-jodhpuri': '37',
  'custom-tailoring/custom-shirts': '38',
  'custom-tailoring/custom-trousers': '39',
  'custom-tailoring/fabrics': '40'
};

export const isCategoryMatch = (pCat: string | undefined, queryCat: string): boolean => {
  if (!pCat) return false;
  if (pCat === queryCat) return true;
  if (queryCat === 'wedding/jodhpuri-suits' && pCat === 'wedding/designer-shirts') return true;
  if (queryCat === 'wedding/designer-shirts' && pCat === 'wedding/jodhpuri-suits') return true;

  const aliases: Record<string, string[]> = {
    'double-breasted': ['double-breasted', 'custom-tailoring/double-breasted', 'custom-tailoring/double-breasted-suits'],
    'custom-tailoring/double-breasted': ['double-breasted', 'custom-tailoring/double-breasted', 'custom-tailoring/double-breasted-suits'],
    'custom-tailoring/double-breasted-suits': ['double-breasted', 'custom-tailoring/double-breasted', 'custom-tailoring/double-breasted-suits'],
    'tuxedo': ['tuxedo', 'custom-tailoring/tuxedo', 'custom-tailoring/tuxedos'],
    'custom-tailoring/tuxedo': ['tuxedo', 'custom-tailoring/tuxedo', 'custom-tailoring/tuxedos'],
    'custom-tailoring/tuxedos': ['tuxedo', 'custom-tailoring/tuxedo', 'custom-tailoring/tuxedos'],
    'suit': ['suit', 'custom-tailoring/suit', 'custom-tailoring/two-piece-suit'],
    'custom-tailoring/suit': ['suit', 'custom-tailoring/suit', 'custom-tailoring/two-piece-suit'],
    'three-piece': ['three-piece', 'custom-tailoring/three-piece', 'custom-tailoring/three-piece-suits'],
    'custom-tailoring/three-piece': ['three-piece', 'custom-tailoring/three-piece', 'custom-tailoring/three-piece-suits'],
    'custom-tailoring/three-piece-suits': ['three-piece', 'custom-tailoring/three-piece', 'custom-tailoring/three-piece-suits'],
    'sherwani': ['sherwani', 'custom-tailoring/sherwani', 'custom-tailoring/sherwanis'],
    'custom-tailoring/sherwani': ['sherwani', 'custom-tailoring/sherwani', 'custom-tailoring/sherwanis'],
    'custom-tailoring/sherwanis': ['sherwani', 'custom-tailoring/sherwani', 'custom-tailoring/sherwanis'],
    'indo-western': ['indo-western', 'custom-tailoring/indo-western', 'indo-western-3pc', 'indo-western-classic', 'custom-tailoring/indo-western-3pc', 'custom-tailoring/indo-western-classic'],
    'custom-tailoring/indo-western': ['indo-western', 'custom-tailoring/indo-western', 'indo-western-3pc', 'indo-western-classic', 'custom-tailoring/indo-western-3pc', 'custom-tailoring/indo-western-classic'],
    'indo-western-3pc': ['indo-western', 'custom-tailoring/indo-western', 'indo-western-3pc', 'custom-tailoring/indo-western-3pc'],
    'indo-western-classic': ['indo-western', 'custom-tailoring/indo-western', 'indo-western-classic', 'custom-tailoring/indo-western-classic'],
    'bandhgala': ['bandhgala', 'bandhgalas', 'custom-tailoring/bandhgala', 'custom-tailoring/bandhgalas', 'bandhgala-jodhpuri'],
    'custom-tailoring/bandhgala': ['bandhgala', 'bandhgalas', 'custom-tailoring/bandhgala', 'custom-tailoring/bandhgalas', 'bandhgala-jodhpuri'],
    'custom-tailoring/bandhgalas': ['bandhgala', 'bandhgalas', 'custom-tailoring/bandhgala', 'custom-tailoring/bandhgalas', 'bandhgala-jodhpuri'],
    'bandhgala-jodhpuri': ['bandhgala', 'bandhgalas', 'custom-tailoring/bandhgala', 'custom-tailoring/bandhgalas', 'bandhgala-jodhpuri'],
  };

  if (aliases[queryCat] && aliases[queryCat].includes(pCat)) {
    return true;
  }

  return false;
};

export function normalizeProduct(p: any): ProductItem {
  const imagesList = Array.isArray(p.images) && p.images.length > 0 
    ? p.images 
    : (p.image ? [p.image] : []);
  const primaryImg = imagesList[0] || p.image || '';

  return {
    ...p,
    id: String(p.id || '').trim(),
    fid: p.fid ? String(p.fid).trim() : String(p.id || '').trim(),
    name: p.name || 'Luxury Custom Piece',
    categoryId: p.categoryId || p.category || 'wedding/designer-suits',
    category: p.categoryId || p.category || 'wedding/designer-suits',
    desc: p.desc || '',
    image: primaryImg,
    images: imagesList,
    createdAt: p.createdAt || p.created_at || new Date().toISOString(),
    updatedAt: p.updatedAt || p.updated_at || new Date().toISOString(),
  };
}

export function getLocalProducts(): ProductItem[] {
  try {
    if (fs.existsSync(dataFilePath)) {
      const stats = fs.statSync(dataFilePath);
      if (
        globalForProducts.productsCache && 
        Array.isArray(globalForProducts.productsCache) && 
        globalForProducts.lastMtime && 
        stats.mtimeMs === globalForProducts.lastMtime
      ) {
        return globalForProducts.productsCache;
      }

      const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
      const data = JSON.parse(fileContent);
      const items: ProductItem[] = Array.isArray(data.products) 
        ? data.products.map(normalizeProduct) 
        : [];
      globalForProducts.productsCache = items;
      globalForProducts.lastMtime = stats.mtimeMs;
      return items;
    }
    return globalForProducts.productsCache || [];
  } catch (error) {
    console.error("Error reading local products file:", error);
    return globalForProducts.productsCache || [];
  }
}

export function saveLocalProducts(products: ProductItem[]): boolean {
  globalForProducts.productsCache = products;
  try {
    const dir = path.dirname(dataFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dataFilePath, JSON.stringify({ products }, null, 2), 'utf-8');
    try {
      const stats = fs.statSync(dataFilePath);
      globalForProducts.lastMtime = stats.mtimeMs;
    } catch {
      globalForProducts.lastMtime = Date.now();
    }
    return true;
  } catch {
    // Read-only filesystem in Vercel/serverless environments
    globalForProducts.lastMtime = Date.now();
    return false;
  }
}

/**
 * Robust async products fetcher that queries:
 * 1. Supabase Storage bucket 'products-config.json' (cloud persistence across serverless lambdas)
 * 2. Supabase Table: public.products
 * 3. Local bundled data/products.json as fallback
 */
export async function getProducts(categoryParam?: string): Promise<ProductItem[]> {
  const localList = getLocalProducts();

  // If Supabase is not configured, return local list directly
  if (!supabase) {
    return categoryParam
      ? localList.filter(p => isCategoryMatch(p.categoryId || p.category, categoryParam))
      : localList;
  }

  // 1. Try Supabase Storage Snapshot: products-config.json
  try {
    const { data: fileData, error: storageErr } = await supabase.storage
      .from(STORAGE_BUCKET)
      .download(STORAGE_CONFIG_FILE);

    if (!storageErr && fileData) {
      const text = await fileData.text();
      const parsed = JSON.parse(text);
      const storageList: any[] = Array.isArray(parsed) ? parsed : (parsed.products || []);
            if (storageList.length > 0) {
        const storeMap = new Map(storageList.map((p: any) => [String(p.id).trim(), normalizeProduct(p)]));
        
        // Merge: Base is localList (data/products.json), augmented by cloud edits
        const merged: ProductItem[] = localList.map(localItem => {
          const fromStore = storeMap.get(localItem.id);
          return fromStore ? { ...localItem, ...fromStore } : localItem;
        });

        // Also append any new pieces added directly in Supabase
        storageList.forEach((storeItem: any) => {
          const cleanId = String(storeItem.id).trim();
          if (!merged.some(m => m.id === cleanId)) {
            merged.push(normalizeProduct(storeItem));
          }
        });

        // If local inventory has pieces not yet in Supabase storage, sync them to cloud storage!
        if (merged.length > storageList.length) {
          persistProductsSnapshot(merged).catch(err => console.warn("Background cloud sync notice:", err));
        }

        globalForProducts.productsCache = merged;
        return categoryParam
          ? merged.filter(p => isCategoryMatch(p.categoryId || p.category, categoryParam))
          : merged;
      }
    }
  } catch (storageErr) {
    // Storage snapshot not yet created or temporary network hiccup
  }

  // 2. Try Supabase Table: public.products
  try {
    let query = supabase.from('products').select('*');
    if (categoryParam) {
      query = query.eq('categoryId', categoryParam);
    }
    const { data, error } = await query;
    if (!error && data && data.length > 0) {
      const dbMap = new Map(data.map((p: any) => [String(p.id).trim(), normalizeProduct(p)]));
      
      // Merge: DB items take precedence over local
      const merged: ProductItem[] = localList.map(localItem => {
        const fromDb = dbMap.get(localItem.id);
        return fromDb ? { ...localItem, ...fromDb } : localItem;
      });

      // Also append new products added only in DB
      data.forEach((dbItem: any) => {
        const cleanId = String(dbItem.id).trim();
        if (!merged.some(m => m.id === cleanId)) {
          merged.push(normalizeProduct(dbItem));
        }
      });

      globalForProducts.productsCache = merged;
      return categoryParam
        ? merged.filter(p => isCategoryMatch(p.categoryId || p.category, categoryParam))
        : merged;
    }
  } catch (tableErr) {
    console.warn("Notice: products table query bypassed:", tableErr);
  }

  // 3. Fallback to local products
  return categoryParam
    ? localList.filter(p => isCategoryMatch(p.categoryId || p.category, categoryParam))
    : localList;
}

/**
 * Persists the entire products snapshot across:
 * 1. In-memory cache
 * 2. Local file system (if writable)
 * 3. Supabase Storage bucket 'products-config.json' (instant persistence across all Vercel lambdas)
 */
export async function persistProductsSnapshot(products: ProductItem[]): Promise<boolean> {
  // 1. Update in-memory & local file
  saveLocalProducts(products);

  // 2. Cloud Persistence via Supabase Storage
  if (supabase) {
    try {
      const buffer = Buffer.from(JSON.stringify({ products }, null, 2), 'utf-8');
      const { error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(STORAGE_CONFIG_FILE, buffer, {
          contentType: 'application/json',
          upsert: true
        });

      if (error) {
        console.warn("Supabase Storage products-config upload error:", error);
      } else {
        return true;
      }
    } catch (storageErr) {
      console.warn("Supabase Storage products-config exception:", storageErr);
    }
  }

  return true;
}

/**
 * Add a new product and persist to both storage snapshot and DB table
 */
export async function addProduct(body: any): Promise<{ success: boolean; product?: ProductItem; error?: string }> {
  const currentProducts = await getProducts();

  let proposedId = String(body.id || body.styleCode || '').trim();

  if (!proposedId) {
    const category = body.categoryId || body.category || 'wedding/designer-suits';
    const prefix = categoryPrefixes[category] || '99';

    let maxNum = 0;
    currentProducts.forEach((p: any) => {
      const pId = String(p.id);
      if (pId.startsWith(prefix)) {
        const numPart = parseInt(pId.slice(prefix.length), 10);
        if (!isNaN(numPart) && numPart > maxNum) {
          maxNum = numPart;
        }
      }
    });

    const nextNum = maxNum + 1;
    proposedId = `${prefix}${String(nextNum).padStart(2, '0')}`;
  }

  if (currentProducts.some(p => p.id === proposedId)) {
    return { 
      success: false, 
      error: `A piece with Unique Style Code "${proposedId}" already exists. Please choose a different code.` 
    };
  }

  const imagesArray = Array.isArray(body.images) && body.images.length > 0 
    ? body.images 
    : (body.image ? [body.image] : []);

  const newProduct: ProductItem = normalizeProduct({
    ...body,
    id: proposedId,
    fid: proposedId,
    images: imagesArray,
    image: imagesArray[0] || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });

  // Prepend to top of inventory list
  const updatedList = [newProduct, ...currentProducts];
  await persistProductsSnapshot(updatedList);

  // Sync to Supabase Database Table if available
  if (supabase) {
    try {
      await supabase.from('products').upsert({
        id: newProduct.id,
        fid: newProduct.fid,
        name: newProduct.name,
        categoryId: newProduct.categoryId,
        desc: newProduct.desc,
        image: newProduct.image,
        images: newProduct.images,
        createdAt: newProduct.createdAt,
        updatedAt: newProduct.updatedAt,
      }, { onConflict: 'id' });
    } catch (dbErr) {
      console.warn("Supabase table insert notice:", dbErr);
    }
  }

  return { success: true, product: newProduct };
}

/**
 * Update an existing product and persist across all storage layers
 */
export async function updateProduct(
  targetId: string, 
  updates: any
): Promise<{ success: boolean; product?: ProductItem; error?: string }> {
  const cleanTargetId = decodeURIComponent(String(targetId)).trim();
  const currentProducts = await getProducts();

  const index = currentProducts.findIndex(p => {
    const pid = String(p.id ?? '').trim();
    const pfid = String(p.fid ?? '').trim();
    return pid === cleanTargetId || pfid === cleanTargetId;
  });

  if (index === -1) {
    return { success: false, error: `Product "${cleanTargetId}" not found in inventory.` };
  }

  const existing = currentProducts[index];
  const newId = updates.id ? String(updates.id).trim() : existing.id;

  // Check ID collision if ID was changed
  if (newId !== existing.id && currentProducts.some(p => p.id === newId)) {
    return {
      success: false,
      error: `Unique Style Code "${newId}" is already taken by another piece.`
    };
  }

  const imagesArray = Array.isArray(updates.images) && updates.images.length > 0 
    ? updates.images 
    : (updates.image ? [updates.image] : existing.images);

  const updatedItem: ProductItem = normalizeProduct({
    ...existing,
    ...updates,
    id: newId,
    fid: newId,
    images: imagesArray,
    image: imagesArray[0] || existing.image || '',
    updatedAt: new Date().toISOString()
  });

  currentProducts[index] = updatedItem;
  await persistProductsSnapshot(currentProducts);

  // Sync to Supabase Database Table
  if (supabase) {
    try {
      // If ID changed, delete old record from DB table
      if (newId !== existing.id) {
        await supabase.from('products').delete().eq('id', existing.id);
      }

      await supabase.from('products').upsert({
        id: updatedItem.id,
        fid: updatedItem.fid,
        name: updatedItem.name,
        categoryId: updatedItem.categoryId,
        desc: updatedItem.desc,
        image: updatedItem.image,
        images: updatedItem.images,
        createdAt: updatedItem.createdAt,
        updatedAt: updatedItem.updatedAt,
      }, { onConflict: 'id' });
    } catch (dbErr) {
      console.warn("Supabase table upsert notice:", dbErr);
    }
  }

  return { success: true, product: updatedItem };
}

/**
 * Delete a product permanently and persist across all storage layers
 */
export async function deleteProduct(targetId: string): Promise<{ success: boolean; deletedId?: string; error?: string }> {
  const cleanTargetId = decodeURIComponent(String(targetId)).trim();
  const currentProducts = await getProducts();

  const index = currentProducts.findIndex(p => {
    const pid = String(p.id ?? '').trim();
    const pfid = String(p.fid ?? '').trim();
    return pid === cleanTargetId || pfid === cleanTargetId;
  });

  if (index !== -1) {
    currentProducts.splice(index, 1);
    await persistProductsSnapshot(currentProducts);
  }

  // Delete from Supabase Database Table
  if (supabase) {
    try {
      await supabase.from('products').delete().eq('id', cleanTargetId);
      await supabase.from('products').delete().eq('fid', cleanTargetId);
      if (!isNaN(Number(cleanTargetId))) {
        await supabase.from('products').delete().eq('id', Number(cleanTargetId));
      }
    } catch (dbErr) {
      console.warn("Supabase table delete notice:", dbErr);
    }
  }

  return { success: true, deletedId: cleanTargetId };
}
