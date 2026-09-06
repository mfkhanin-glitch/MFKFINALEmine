import fs from 'fs';
import path from 'path';
import { supabase } from '@/lib/supabase/client';
import { FUNNEL_FABRICS, FunnelFabric } from '@/lib/custom-tailoring-funnel-data';

export type { FunnelFabric };

const dataFilePath = path.join(process.cwd(), 'data', 'fabrics.json');
const STORAGE_BUCKET = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET || 'uploads';
const STORAGE_CONFIG_FILE = 'fabrics-config.json';

const globalForFabrics = globalThis as unknown as {
  fabricsCache: FunnelFabric[] | null;
  lastFetchedAt?: number;
  lastMtime?: number;
};

export function normalizeFabric(f: any): FunnelFabric {
  return {
    id: f.id || `fab-${Date.now()}`,
    refCode: f.refCode || f.refcode || 'FAB-001',
    name: f.name || 'Bespoke Fabric',
    collection: f.collection === 'ethnic' ? 'ethnic' : 'suiting',
    subCategory: f.subCategory || f.subcategory || (f.collection === 'ethnic' ? 'Royal Brocades' : 'Italian Wools'),
    suitingOccasion: f.suitingOccasion || f.suitingoccasion || 'both',
    image: f.image || '/images/fabric-wool.jpg',
    macroImage: f.macroImage || f.macroimage || f.image || '/images/fabric-wool.jpg',
    description: f.description || '',
    composition: f.composition || '100% Pure Wool / Silk',
    origin: f.origin || 'Biella, Italy',
    weight: f.weight || '290 GSM',
    pattern: f.pattern || 'Solid',
    availability: f.availability || 'In Stock',
    compatibleSilhouettes: (() => {
      const raw: string[] = Array.isArray(f.compatibleSilhouettes)
        ? f.compatibleSilhouettes
        : (typeof f.compatibleSilhouettes === 'string' ? f.compatibleSilhouettes.split(',').map((s: string) => s.trim()) : ['suit']);
      const set = new Set(raw);
      if (set.has('bandhgala') || set.has('bandhgala-jodhpuri')) {
        set.add('bandhgala');
        set.add('bandhgala-jodhpuri');
      }
      if (Array.from(set).some(s => s.startsWith('indo-western'))) {
        set.add('indo-western');
        set.add('indo-western-3pc');
        set.add('indo-western-classic');
      }
      return Array.from(set);
    })(),
    silhouetteSuitabilityNotes: f.silhouetteSuitabilityNotes || {}
  };
}

export function getLocalFabrics(): FunnelFabric[] {
  try {
    if (fs.existsSync(dataFilePath)) {
      const stats = fs.statSync(dataFilePath);
      if (
        globalForFabrics.fabricsCache && 
        Array.isArray(globalForFabrics.fabricsCache) &&
        globalForFabrics.lastMtime &&
        stats.mtimeMs === globalForFabrics.lastMtime
      ) {
        return globalForFabrics.fabricsCache;
      }

      const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
      const data = JSON.parse(fileContent);
      const list = Array.isArray(data) ? data : data.fabrics || [];
      globalForFabrics.fabricsCache = list.map(normalizeFabric);
      globalForFabrics.lastMtime = stats.mtimeMs;
      return globalForFabrics.fabricsCache || [];
    }
    
    // Seed fallback
    globalForFabrics.fabricsCache = FUNNEL_FABRICS.map(normalizeFabric);
    return globalForFabrics.fabricsCache;
  } catch (error) {
    console.error("Error reading local fabrics file:", error);
    return globalForFabrics.fabricsCache || FUNNEL_FABRICS;
  }
}

export function saveLocalFabrics(fabrics: FunnelFabric[]): boolean {
  globalForFabrics.fabricsCache = fabrics.map(normalizeFabric);
  try {
    const dir = path.dirname(dataFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dataFilePath, JSON.stringify(globalForFabrics.fabricsCache, null, 2), 'utf-8');
    try {
      const stats = fs.statSync(dataFilePath);
      globalForFabrics.lastMtime = stats.mtimeMs;
    } catch {
      globalForFabrics.lastMtime = Date.now();
    }
    return true;
  } catch (error) {
    console.warn("Serverless read-only filesystem check: saved to memory cache:", error);
    globalForFabrics.lastMtime = Date.now();
    return false;
  }
}

/**
 * Robust async fabric fetcher that queries Supabase (if configured)
 * and falls back to local data/fabrics.json.
 */
export async function getFabrics(): Promise<FunnelFabric[]> {
  const local = getLocalFabrics();
  
  if (!supabase) {
    return local;
  }

  // 1. Try Supabase Table: public.fabrics
  try {
    const { data, error } = await supabase
      .from('fabrics')
      .select('*');

    if (!error && data && data.length > 0) {
      const dbMap = new Map(data.map((f: any) => [f.id, normalizeFabric(f)]));
      const merged = local.map(locFab => {
        const fromDb = dbMap.get(locFab.id);
        return fromDb ? { ...locFab, ...fromDb } : locFab;
      });

      // Add any new ones created directly in DB
      data.forEach((dbFab: any) => {
        if (!local.some(l => l.id === dbFab.id)) {
          merged.push(normalizeFabric(dbFab));
        }
      });

      return merged;
    }
  } catch (err) {
    // Silent table skip
  }

  // 2. Try Supabase Storage config fallback
  try {
    const { data: fileData, error: fileError } = await supabase
      .storage
      .from(STORAGE_BUCKET)
      .download(STORAGE_CONFIG_FILE);

    if (!fileError && fileData) {
      const text = await fileData.text();
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map(normalizeFabric);
      }
    }
  } catch (err) {
    // Storage fallback skip
  }

  return local;
}

export async function persistFabricUpdate(updated: Partial<FunnelFabric> & { id: string }): Promise<{ success: boolean; fabric?: FunnelFabric; error?: string }> {
  try {
    const currentFabrics = await getFabrics();
    const index = currentFabrics.findIndex(f => f.id === updated.id);
    
    let newFabric: FunnelFabric;
    if (index >= 0) {
      newFabric = normalizeFabric({
        ...currentFabrics[index],
        ...updated
      });
      currentFabrics[index] = newFabric;
    } else {
      newFabric = normalizeFabric(updated);
      currentFabrics.unshift(newFabric);
    }

    // Save locally
    saveLocalFabrics(currentFabrics);

    // Save to Supabase
    if (supabase) {
      try {
        await supabase
          .from('fabrics')
          .upsert(newFabric);
      } catch (dbErr) {
        console.warn("Could not upsert into Supabase fabrics table:", dbErr);
      }

      try {
        await supabase
          .storage
          .from(STORAGE_BUCKET)
          .upload(STORAGE_CONFIG_FILE, JSON.stringify(currentFabrics, null, 2), {
            upsert: true,
            contentType: 'application/json'
          });
      } catch (storageErr) {
        console.warn("Could not sync fabrics config to storage bucket:", storageErr);
      }
    }

    return { success: true, fabric: newFabric };
  } catch (error: any) {
    console.error("Failed to persist fabric update:", error);
    return { success: false, error: error.message || "Failed to update fabric" };
  }
}

export async function deleteFabric(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const currentFabrics = await getFabrics();
    const filtered = currentFabrics.filter(f => f.id !== id);

    if (filtered.length === currentFabrics.length) {
      return { success: false, error: "Fabric not found" };
    }

    // Save locally
    saveLocalFabrics(filtered);

    // Sync to Supabase
    if (supabase) {
      try {
        await supabase
          .from('fabrics')
          .delete()
          .eq('id', id);
      } catch (dbErr) {}

      try {
        await supabase
          .storage
          .from(STORAGE_BUCKET)
          .upload(STORAGE_CONFIG_FILE, JSON.stringify(filtered, null, 2), {
            upsert: true,
            contentType: 'application/json'
          });
      } catch (storageErr) {}
    }

    return { success: true };
  } catch (error: any) {
    console.error("Failed to delete fabric:", error);
    return { success: false, error: error.message || "Failed to delete fabric" };
  }
}
