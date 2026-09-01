import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { getLocalProducts, saveLocalProducts } from '@/lib/products-store';

export const dynamic = 'force-dynamic';

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const rawId = (await params).id;
    const id = decodeURIComponent(rawId);
    const body = await request.json();
    
    const products = getLocalProducts();
    const index = products.findIndex((p: any) => 
      String(p.id) === String(id) || 
      String(p.fid) === String(id) ||
      String(p.id) === String(rawId) ||
      String(p.fid) === String(rawId)
    );
    
    if (index === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    
    const imagesArray = body.images && body.images.length > 0 ? body.images : (body.image ? [body.image] : []);
    const updatedProduct = {
      ...products[index],
      ...body,
      id: products[index].id,
      images: imagesArray,
      image: imagesArray[0] || products[index].image || '',
      updatedAt: new Date().toISOString()
    };
    
    // Always persist to local disk
    products[index] = updatedProduct;
    saveLocalProducts(products);

    // Sync to Supabase Database if configured
    if (supabase) {
      try {
        await supabase
          .from('products')
          .upsert({ id: updatedProduct.id, ...updatedProduct, updated_at: updatedProduct.updatedAt });
      } catch (supaErr) {
        console.warn("Supabase PUT sync notice:", supaErr);
      }
    }
    
    return NextResponse.json({ ...updatedProduct, fid: updatedProduct.id }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
      }
    });
  } catch (error: any) {
    console.error("PUT Products Error: ", error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const rawId = (await params).id;
    const id = decodeURIComponent(rawId);
    const cleanId = String(id).trim();
    const cleanRawId = String(rawId).trim();

    const products = getLocalProducts();
    const index = products.findIndex((p: any) => {
      const pid = String(p.id ?? '').trim();
      const pfid = String(p.fid ?? '').trim();
      return pid === cleanId || pfid === cleanId || pid === cleanRawId || pfid === cleanRawId;
    });
    
    if (index !== -1) {
      products.splice(index, 1);
      saveLocalProducts(products);
    }

    // Sync to Supabase Database if configured (handles both text & numeric id columns)
    if (supabase) {
      try {
        await supabase.from('products').delete().eq('id', cleanId);
        if (!isNaN(Number(cleanId))) {
          await supabase.from('products').delete().eq('id', Number(cleanId));
        }
      } catch (supaErr) {
        console.warn("Supabase DELETE sync notice:", supaErr);
      }
    }
    
    return NextResponse.json({ success: true, deletedId: cleanId }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
      }
    });
  } catch (error: any) {
    console.error("DELETE Products Error: ", error);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
