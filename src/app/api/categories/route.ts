import { NextResponse } from 'next/server';
import { getLocalCategories, saveLocalCategories, CategoryItem } from '@/lib/categories-store';
import { getLocalProducts } from '@/lib/products-store';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const categories = getLocalCategories();
    const products = getLocalProducts();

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

    const categories = getLocalCategories();
    const index = categories.findIndex(c => c.id === updatedCategory.id);

    if (index === -1) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    // Merge changes
    categories[index] = {
      ...categories[index],
      ...updatedCategory,
      // If hubImage was not provided, sync with coverImage
      hubImage: updatedCategory.hubImage || updatedCategory.coverImage || categories[index].hubImage || categories[index].coverImage
    };

    saveLocalCategories(categories);

    return NextResponse.json({
      success: true,
      category: categories[index]
    });
  } catch (error) {
    console.error("Error updating category:", error);
    return NextResponse.json({ error: "Failed to update category" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  return PUT(request);
}
