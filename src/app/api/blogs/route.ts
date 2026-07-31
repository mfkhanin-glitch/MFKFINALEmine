import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { getLocalBlogs, saveLocalBlogs } from '@/lib/blogs-store';

export const dynamic = 'force-dynamic';

export async function GET() {
  // 1. Try Supabase Database if configured
  if (supabase) {
    try {
      const { data, error } = await supabase.from('blogs').select('*').order('created_at', { ascending: false });
      if (!error && data && data.length > 0) {
        return NextResponse.json(data);
      }
    } catch (supaErr) {
      console.warn("Supabase GET blogs error:", supaErr);
    }
  }

  const blogs = getLocalBlogs();
  return NextResponse.json(blogs);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const blogs = getLocalBlogs();
    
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
    
    // 1. Try Supabase Database if configured
    if (supabase) {
      try {
        const { data, error } = await supabase.from('blogs').insert(newBlog).select().single();
        if (!error && data) {
          return NextResponse.json(data, { status: 201 });
        }
      } catch (supaErr) {
        console.warn("Supabase POST blog error:", supaErr);
      }
    }

    blogs.push(newBlog);
    saveLocalBlogs(blogs);
    
    return NextResponse.json(newBlog, { status: 201 });
  } catch (error: any) {
    console.error("POST Blogs Error: ", error);
    return NextResponse.json({ error: 'Failed to add blog' }, { status: 500 });
  }
}
