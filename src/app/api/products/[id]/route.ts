import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'products.json');

// Memory cache to maintain edits during Vercel serverless session when read-only mode prevents disk writes
let memoryCacheProducts: any[] | null = null;

function getLocalProducts(): any[] {
  if (memoryCacheProducts !== null) return memoryCacheProducts;
  try {
    const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
    const data = JSON.parse(fileContent);
    memoryCacheProducts = data.products || [];
    return memoryCacheProducts || [];
  } catch (error) {
    console.error("Error reading local products:", error);
    return memoryCacheProducts || [];
  }
}

function saveLocalProducts(products: any[]) {
  memoryCacheProducts = products;
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify({ products }, null, 2), 'utf-8');
    return true;
  } catch (error) {
    // Vercel serverless read-only mode check
    console.warn("Vercel read-only filesystem check: saved to memory cache instead of disk:", error);
    return false;
  }
}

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
    const index = products.findIndex((p: any) => p.id === id || p.fid === id);
    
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
    const index = products.findIndex((p: any) => p.id === id || p.fid === id);
    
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
