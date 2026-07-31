import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { getLocalProducts, saveLocalProducts } from '@/lib/products-store';

export const dynamic = 'force-dynamic';

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const id = (await params).id;
    const body = await request.json();
    
    // 1. Try Supabase Database if configured
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('products')
          .upsert({ id, ...body, updated_at: new Date().toISOString() })
          .select()
          .single();
        if (!error && data) {
          return NextResponse.json({ ...data, fid: data.id });
        }
      } catch (supaErr) {
        console.warn("Supabase PUT error, using fallback:", supaErr);
      }
    }

    const products = getLocalProducts();
    const index = products.findIndex((p: any) => String(p.id) === String(id) || String(p.fid) === String(id));
    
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
    
    products[index] = updatedProduct;
    saveLocalProducts(products);
    
    return NextResponse.json({ ...updatedProduct, fid: updatedProduct.id });
  } catch (error: any) {
    console.error("PUT Products Error: ", error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const id = (await params).id;

    // 1. Try Supabase Database if configured
    if (supabase) {
      try {
        await supabase.from('products').delete().eq('id', id);
      } catch (supaErr) {
        console.warn("Supabase DELETE error:", supaErr);
      }
    }

    const products = getLocalProducts();
    const index = products.findIndex((p: any) => String(p.id) === String(id) || String(p.fid) === String(id));
    
    if (index === -1) {
       return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    
    products.splice(index, 1);
    saveLocalProducts(products);
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("DELETE Products Error: ", error);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
