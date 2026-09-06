import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getProducts, persistProductsSnapshot } from '@/lib/products-store';
import { getCategories } from '@/lib/categories-store';
import { getLocalFabrics, saveLocalFabrics } from '@/lib/fabrics-store';
import { getLocalSeoRecords, saveLocalSeoRecords } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const products = await getProducts();
    const categories = await getCategories();
    const fabrics = getLocalFabrics();
    const seo = getLocalSeoRecords();

    let blogs = [];
    const blogsPath = path.join(process.cwd(), 'data/blogs.json');
    if (fs.existsSync(blogsPath)) {
      try {
        blogs = JSON.parse(fs.readFileSync(blogsPath, 'utf8'));
      } catch (e) {
        blogs = [];
      }
    }

    const backupData = {
      brand: 'MF.Khan International',
      version: '2.0',
      timestamp: new Date().toISOString(),
      counts: {
        products: products.length,
        categories: categories.length,
        fabrics: fabrics.length,
        blogs: blogs.length,
        seoRecords: seo.length
      },
      data: {
        products,
        categories,
        fabrics,
        seo,
        blogs
      }
    };

    const dateStr = new Date().toISOString().split('T')[0];
    const filename = `mfkhan-master-backup-${dateStr}.json`;

    return new NextResponse(JSON.stringify(backupData, null, 2), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Content-Disposition': `attachment; filename="${filename}"`
      }
    });
  } catch (err: any) {
    console.error('Backup creation error:', err);
    return NextResponse.json({ error: err.message || 'Failed to generate backup' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = body.data || body;

    let restoredItems = [];

    // 1. Restore Products
    if (Array.isArray(payload.products) && payload.products.length > 0) {
      await persistProductsSnapshot(payload.products);
      restoredItems.push(`${payload.products.length} Products`);
    }

    // 2. Restore Fabrics
    if (Array.isArray(payload.fabrics) && payload.fabrics.length > 0) {
      saveLocalFabrics(payload.fabrics);
      restoredItems.push(`${payload.fabrics.length} Fabrics`);
    }

    // 3. Restore Categories
    if (Array.isArray(payload.categories) && payload.categories.length > 0) {
      const catPath = path.join(process.cwd(), 'data/categories.json');
      fs.writeFileSync(catPath, JSON.stringify(payload.categories, null, 2), 'utf8');
      restoredItems.push(`${payload.categories.length} Categories`);
    }

    // 4. Restore SEO
    if (Array.isArray(payload.seo) && payload.seo.length > 0) {
      saveLocalSeoRecords(payload.seo);
      restoredItems.push(`${payload.seo.length} SEO Records`);
    }

    // 5. Restore Blogs
    if (Array.isArray(payload.blogs) && payload.blogs.length > 0) {
      const blogsPath = path.join(process.cwd(), 'data/blogs.json');
      fs.writeFileSync(blogsPath, JSON.stringify(payload.blogs, null, 2), 'utf8');
      restoredItems.push(`${payload.blogs.length} Blogs`);
    }

    return NextResponse.json({
      success: true,
      message: `Successfully restored: ${restoredItems.join(', ')}`,
      restoredItems
    });
  } catch (err: any) {
    console.error('Restore error:', err);
    return NextResponse.json({ error: err.message || 'Failed to restore backup' }, { status: 500 });
  }
}
