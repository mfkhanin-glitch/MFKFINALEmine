import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { getLocalProducts, saveLocalProducts } from '@/lib/products-store';

export const dynamic = 'force-dynamic';

const categoryPrefixes: Record<string, string> = {
  'wedding/designer-suits': '10',
  'wedding/indo-western': '11',
  'wedding/sherwani': '12',
  'wedding/pattu-dhoti': '14',
  'wedding/designer-shirts': '13',
  'wedding/jodhpuri-suits': '13',
  'formals/business-suits': '20',
  'formals/blazers': '21',
  'formals/shirts': '22',
  'custom-tailoring/international-fabrics': '30'
};

const isCategoryMatch = (pCat: string | undefined, queryCat: string) => {
  if (!pCat) return false;
  if (pCat === queryCat) return true;
  if (queryCat === 'wedding/jodhpuri-suits' && pCat === 'wedding/designer-shirts') return true;
  if (queryCat === 'wedding/designer-shirts' && pCat === 'wedding/jodhpuri-suits') return true;
  return false;
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categoryParam = searchParams.get('category');

  // 1. Try Supabase Database if configured
  if (supabase) {
    try {
      let query = supabase.from('products').select('*');
      if (categoryParam) {
        query = query.eq('categoryId', categoryParam);
      }
      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        const filteredData = categoryParam 
          ? data.filter(p => isCategoryMatch(p.categoryId || p.category, categoryParam))
          : data;
        return NextResponse.json(filteredData, {
          headers: {
            'Cache-Control': 'public, max-age=60, stale-while-revalidate=600',
          },
        });
      }
    } catch (supaErr) {
      console.warn("Supabase GET products error:", supaErr);
    }
  }

  const products = getLocalProducts();
  const filteredProducts = categoryParam 
    ? products.filter(p => isCategoryMatch(p.categoryId || p.category, categoryParam))
    : products;

  return NextResponse.json(filteredProducts, {
    headers: {
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=600',
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const products = getLocalProducts();
    
    let proposedId = body.id || body.styleCode || '';
    
    if (!proposedId) {
      const category = body.category || 'wedding/designer-suits';
      const prefix = categoryPrefixes[category] || '99';
      
      let maxNum = 0;
      products.forEach((p: any) => {
        if (typeof p.id === 'string' && p.id.startsWith(prefix)) {
          const numPart = parseInt(p.id.slice(prefix.length), 10);
          if (!isNaN(numPart) && numPart > maxNum) {
            maxNum = numPart;
          }
        }
      });
      
      const nextNum = maxNum + 1;
      proposedId = `${prefix}${String(nextNum).padStart(2, '0')}`;
    }

    if (products.some((p: any) => p.id === proposedId)) {
      return NextResponse.json({ error: 'A piece with this Unique Style Code already exists. Please choose a different code.' }, { status: 400 });
    }
    
    const imagesArray = body.images && body.images.length > 0 ? body.images : (body.image ? [body.image] : []);

    const newProduct = {
      ...body,
      id: proposedId,
      images: imagesArray,
      image: imagesArray[0] || '', 
      createdAt: new Date().toISOString()
    };
    
    // 1. Try Supabase Database if configured
    if (supabase) {
      try {
        const { data, error } = await supabase.from('products').insert(newProduct).select().single();
        if (!error && data) {
          return NextResponse.json({ ...data, fid: data.id }, { status: 201 });
        }
      } catch (supaErr) {
        console.warn("Supabase POST error:", supaErr);
      }
    }

    products.push(newProduct);
    saveLocalProducts(products);
    
    return NextResponse.json({ ...newProduct, fid: newProduct.id }, { status: 201 });
  } catch (error: any) {
    console.error("POST Products Error: ", error);
    return NextResponse.json({ error: 'Failed to add product' }, { status: 500 });
  }
}
