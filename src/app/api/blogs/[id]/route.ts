import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { getLocalBlogs, saveLocalBlogs } from '@/lib/blogs-store';

export const dynamic = 'force-dynamic';

export async function DELETE(request: Request, context: any) {
  try {
    const { id: rawId } = await context.params;
    const id = decodeURIComponent(rawId);

    const blogs = getLocalBlogs();
    const index = blogs.findIndex((b: any) => 
      String(b.id) === String(id) || 
      String(b.slug) === String(id) ||
      String(b.id) === String(rawId) || 
      String(b.slug) === String(rawId)
    );
    if (index === -1) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }
    
    blogs.splice(index, 1);
    saveLocalBlogs(blogs);

    if (supabase) {
      try {
        await supabase.from('blogs').delete().eq('id', id);
      } catch (supaErr) {
        console.warn("Supabase DELETE blog error:", supaErr);
      }
    }

    return NextResponse.json({ message: 'Deleted successfully' }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to delete blog' }, { status: 500 });
  }
}

export async function PUT(request: Request, context: any) {
  try {
    const { id: rawId } = await context.params;
    const id = decodeURIComponent(rawId);
    const body = await request.json();

    const blogs = getLocalBlogs();
    const index = blogs.findIndex((b: any) => 
      String(b.id) === String(id) || 
      String(b.slug) === String(id) ||
      String(b.id) === String(rawId) || 
      String(b.slug) === String(rawId)
    );
    if (index === -1) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }
    
    const imagesArray = body.images && body.images.length > 0 ? body.images : (body.image ? [body.image] : []);
    const updatedBlog = {
      ...blogs[index],
      ...body,
      id: blogs[index].id,
      images: imagesArray,
      image: imagesArray[0] || blogs[index].image || '',
      updatedAt: new Date().toISOString()
    };
    
    // Always persist to local disk
    blogs[index] = updatedBlog;
    saveLocalBlogs(blogs);

    // Sync to Supabase Database if configured
    if (supabase) {
      try {
        await supabase
          .from('blogs')
          .upsert({ id: updatedBlog.id, ...updatedBlog, updated_at: updatedBlog.updatedAt });
      } catch (supaErr) {
        console.warn("Supabase PUT blog error:", supaErr);
      }
    }

    return NextResponse.json({ message: 'Updated successfully', ...updatedBlog }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to update blog' }, { status: 500 });
  }
}
