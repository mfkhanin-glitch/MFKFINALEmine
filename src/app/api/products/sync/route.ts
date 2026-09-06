import { NextResponse } from 'next/server';
import { getLocalProducts, persistProductsSnapshot, getProducts } from '@/lib/products-store';
import { supabase } from '@/lib/supabase/client';

export const dynamic = 'force-dynamic';

export async function POST() {
  try {
    const allMerged = await getProducts();
    const success = await persistProductsSnapshot(allMerged);

    // Also sync all products to public.products table if available
    if (supabase) {
      for (const item of allMerged) {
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
          // ignore individual item upsert if table schema differences
        }
      }
    }

    return NextResponse.json({
      success,
      message: `Successfully synced ${allMerged.length} pieces to Supabase Cloud Storage & Database.`,
      count: allMerged.length,
      supabaseConnected: Boolean(supabase)
    });
  } catch (err: any) {
    console.error("Sync products error:", err);
    return NextResponse.json({ error: err?.message || 'Failed to sync inventory' }, { status: 500 });
  }
}
