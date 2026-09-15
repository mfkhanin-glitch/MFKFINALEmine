import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { getBlogs, persistBlogsSnapshot } from '@/lib/blogs-store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const blogs = await getBlogs();
  return NextResponse.json(blogs, {
    headers: {
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
      'Pragma': 'no-cache',
      'Expires': '0',
    }
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const blogs = await getBlogs();
    
    let slug = body.slug || (body.title ? body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') : `journal-${Date.now()}`);
    
    if (blogs.some((b: any) => b.slug === slug)) {
      slug = `${slug}-${Date.now()}`;
    }

    const imagesArray = body.images && body.images.length > 0 ? body.images : (body.image ? [body.image] : []);

    const newBlog = {
      ...body,
      id: String(Date.now()),
      slug,
      images: imagesArray,
      image: imagesArray[0] || '',
      createdAt: new Date().toISOString()
    };
    
    blogs.unshift(newBlog);
    await persistBlogsSnapshot(blogs);

    // Sync to Supabase Database if configured
    if (supabase) {
      try {
        await supabase.from('blogs').insert(newBlog);
      } catch (supaErr) {
        console.warn("Supabase POST blog sync notice:", supaErr);
      }
    }
    
    return NextResponse.json(newBlog, { 
      status: 201,
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
      }
    });
  } catch (error: any) {
    console.error("POST Blogs Error: ", error);
    return NextResponse.json({ error: 'Failed to add blog' }, { status: 500 });
  }
}
