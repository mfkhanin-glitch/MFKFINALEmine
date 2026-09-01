import { NextResponse } from 'next/server';
import { updateProduct, deleteProduct, getProducts } from '@/lib/products-store';

export const dynamic = 'force-dynamic';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const rawId = (await params).id;
    const cleanId = decodeURIComponent(rawId).trim();

    const products = await getProducts();
    const product = products.find(p => {
      const pid = String(p.id ?? '').trim();
      const pfid = String(p.fid ?? '').trim();
      return pid === cleanId || pfid === cleanId;
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json(product, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
      }
    });
  } catch (error: any) {
    console.error("GET Product [id] Error:", error);
    return NextResponse.json({ error: 'Failed to retrieve product' }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const rawId = (await params).id;
    const body = await request.json();

    const result = await updateProduct(rawId, body);

    if (!result.success) {
      return NextResponse.json({ error: result.error || 'Failed to update piece' }, { status: 400 });
    }

    return NextResponse.json(result.product, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
      }
    });
  } catch (error: any) {
    console.error("PUT Product [id] Error:", error);
    return NextResponse.json({ error: error?.message || 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const rawId = (await params).id;

    const result = await deleteProduct(rawId);

    if (!result.success) {
      return NextResponse.json({ error: result.error || 'Failed to delete piece' }, { status: 400 });
    }

    return NextResponse.json({ success: true, deletedId: result.deletedId }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
      }
    });
  } catch (error: any) {
    console.error("DELETE Product [id] Error:", error);
    return NextResponse.json({ error: error?.message || 'Failed to delete product' }, { status: 500 });
  }
}
