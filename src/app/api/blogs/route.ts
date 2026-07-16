import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'blogs.json');

// Memory cache to maintain edits during Vercel serverless session when read-only mode prevents disk writes
let memoryCacheBlogs: any[] | null = null;

function getLocalBlogs(): any[] {
  if (memoryCacheBlogs !== null) return memoryCacheBlogs;
  try {
    if (!fs.existsSync(dataFilePath)) {
      try { fs.writeFileSync(dataFilePath, JSON.stringify({ blogs: [] }, null, 2), 'utf-8'); } catch (e) {}
      memoryCacheBlogs = [];
      return memoryCacheBlogs || [];
    }
    const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
    const data = JSON.parse(fileContent);
    const blogs = data.blogs || [];
    blogs.sort((a: any, b: any) => new Date(b.date || b.createdAt || 0).getTime() - new Date(a.date || a.createdAt || 0).getTime());
    memoryCacheBlogs = blogs;
    return memoryCacheBlogs || [];
  } catch (error) {
    console.error("Error reading local blogs:", error);
    return memoryCacheBlogs || [];
  }
}

function saveLocalBlogs(blogs: any[]) {
  memoryCacheBlogs = blogs;
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify({ blogs }, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.warn("Vercel read-only filesystem check: saved to memory cache instead of disk:", error);
    return false;
  }
}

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
