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

const isCategoryMatch = (pCat: string | undefined, queryCat: string) => {
  if (!pCat) return false;
  if (pCat === queryCat) return true;
  if (queryCat === 'wedding/jodhpuri-suits' && pCat === 'wedding/designer-shirts') return true;
  if (queryCat === 'wedding/designer-shirts' && pCat === 'wedding/jodhpuri-suits') return true;
  
  // Custom tailoring sub-model category aliases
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
            'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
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
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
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
    
    // Always persist to local disk first
    products.push(newProduct);
    saveLocalProducts(products);

    // Sync to Supabase Database if configured
    if (supabase) {
      try {
        await supabase.from('products').insert(newProduct);
      } catch (supaErr) {
        console.warn("Supabase POST sync notice:", supaErr);
      }
    }
    
    return NextResponse.json({ ...newProduct, fid: newProduct.id }, { 
      status: 201,
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
      }
    });
  } catch (error: any) {
    console.error("POST Products Error: ", error);
    return NextResponse.json({ error: 'Failed to add product' }, { status: 500 });
  }
}
