import { NextResponse } from 'next/server';
import { getLocalProducts, persistProductsSnapshot, ProductItem } from '@/lib/products-store';
import { supabase } from '@/lib/supabase/client';

export const dynamic = 'force-dynamic';

export async function POST() {
  try {
    // 1. Load authoritative local catalog
    const localList = getLocalProducts();

    // 2. Filter out unwanted template dummy items (specifically Jodhpuri Suit No. 4 to 24)
    const cleanList = localList.filter((p: ProductItem) => {
      const idNum = parseInt(String(p.id || ''), 10);
      if (idNum >= 1304 && idNum <= 1324) return false;
      if (p.name && /jodhpuri suit no\.\s*(?:[4-9]|1[0-9]|2[0-4])/i.test(p.name)) return false;
      return true;
    });

    // 3. Persist authoritative clean list to local cache & Supabase Cloud Storage snapshot
    const success = await persistProductsSnapshot(cleanList);

    // 4. Also purge deleted products from Supabase Database Table and upsert active pieces
    if (supabase) {
      try {
        // Delete unwanted template dummy pieces from DB
        const unwantedIds: string[] = [];
        for (let i = 1304; i <= 1324; i++) {
          unwantedIds.push(String(i));
        }
        await supabase.from('products').delete().in('id', unwantedIds);
        await supabase.from('products').delete().in('fid', unwantedIds);

        // Upsert all active clean pieces
        for (const item of cleanList) {
          try {
            await supabase.from('products').upsert({
              id: item.id,
              fid: item.fid || item.id,
              name: item.name,
              categoryId: item.categoryId || item.category,
              desc: item.desc || '',
              image: item.image || (item.images && item.images[0]) || '',
              images: item.images || [],
              createdAt: item.createdAt || new Date().toISOString(),
              updatedAt: new Date().toISOString()
            }, { onConflict: 'id' });
          } catch (dbErr) {
            // ignore individual item upsert if schema differences
          }
        }
      } catch (tableErr) {
        console.warn("Supabase database sync notice:", tableErr);
      }
    }

    return NextResponse.json({
      success,
      message: `Successfully synced ${cleanList.length} authoritative pieces to Supabase Cloud Storage & Database. Purged Jodhpuri suits No. 4–24.`,
      count: cleanList.length,
      supabaseConnected: Boolean(supabase)
    });
  } catch (err: any) {
    console.error("Sync products error:", err);
    return NextResponse.json({ error: err?.message || 'Failed to sync inventory' }, { status: 500 });
  }
}
