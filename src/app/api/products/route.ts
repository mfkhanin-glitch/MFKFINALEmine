import { NextResponse } from 'next/server';
import { getProducts, addProduct } from '@/lib/products-store';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryParam = searchParams.get('category') || undefined;

    const products = await getProducts(categoryParam);

    return NextResponse.json(products, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0, s-maxage=0',
        'Pragma': 'no-cache',
        'Expires': '0',
      },
    });
  } catch (error: any) {
    console.error("GET Products Error:", error);
    return NextResponse.json({ error: 'Failed to retrieve products' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = await addProduct(body);

    if (!result.success) {
      return NextResponse.json({ error: result.error || 'Failed to add piece' }, { status: 400 });
    }

    return NextResponse.json(result.product, {
      status: 201,
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
      },
    });
  } catch (error: any) {
    console.error("POST Products Error: ", error);
    return NextResponse.json({ error: error?.message || 'Failed to add product' }, { status: 500 });
  }
}
