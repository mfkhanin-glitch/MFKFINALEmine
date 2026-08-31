import { NextResponse } from 'next/server';
import { getCategories, persistCategoryUpdate, CategoryItem } from '@/lib/categories-store';
import { getLocalProducts } from '@/lib/products-store';
import { supabase } from '@/lib/supabase/client';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const categories = await getCategories();
    
    // Attempt to load products from Supabase for live accurate product count
    let products: any[] = [];
    if (supabase) {
      try {
        const { data, error } = await supabase.from('products').select('id, categoryId, category');
        if (!error && data && data.length > 0) {
          products = data;
        }
      } catch (err) {}
    }
    if (products.length === 0) {
      products = getLocalProducts();
    }

    // Augment with actual product counts
    const augmentedCategories = categories.map(cat => {
      const count = products.filter(p => {
        const pCat = p.categoryId || p.category;
        if (pCat === cat.id) return true;
        if (cat.id === 'wedding/jodhpuri-suits' && pCat === 'wedding/designer-shirts') return true;
        return false;
      }).length;

      return {
        ...cat,
        productCount: count
      };
    });

    return NextResponse.json(augmentedCategories, {
      headers: {
        'Cache-Control': 'no-store, max-age=0'
      }
    });
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const updatedCategory = await request.json() as Partial<CategoryItem> & { id: string };

    if (!updatedCategory.id) {
      return NextResponse.json({ error: "Category ID is required" }, { status: 400 });
    }

    const result = await persistCategoryUpdate(updatedCategory);

    if (!result.success) {
      return NextResponse.json({ error: result.error || "Failed to update category" }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      category: result.category
    }, {
      headers: {
        'Cache-Control': 'no-store, max-age=0'
      }
    });
  } catch (error) {
    console.error("Error updating category:", error);
    return NextResponse.json({ error: "Failed to update category" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  return PUT(request);
}
