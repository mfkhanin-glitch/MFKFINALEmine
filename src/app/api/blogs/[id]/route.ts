import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';
import { getLocalBlogs, saveLocalBlogs } from '@/lib/blogs-store';

export const dynamic = 'force-dynamic';

export async function DELETE(request: Request, context: any) {
  try {
    const { id } = await context.params;

    if (supabase) {
      try {
        await supabase.from('blogs').delete().eq('id', id);
      } catch (supaErr) {
        console.warn("Supabase DELETE blog error:", supaErr);
      }
    }

    const blogs = getLocalBlogs();
    const index = blogs.findIndex((b: any) => String(b.id) === String(id) || String(b.slug) === String(id));
    if (index === -1) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }
    blogs.splice(index, 1);
    saveLocalBlogs(blogs);
    return NextResponse.json({ message: 'Deleted successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to delete blog' }, { status: 500 });
  }
}

export async function PUT(request: Request, context: any) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('blogs')
          .upsert({ id, ...body, updated_at: new Date().toISOString() })
          .select()
          .single();
        if (!error && data) {
          return NextResponse.json({ message: 'Updated successfully', ...data });
        }
      } catch (supaErr) {
        console.warn("Supabase PUT blog error:", supaErr);
      }
    }

    const blogs = getLocalBlogs();
    const index = blogs.findIndex((b: any) => String(b.id) === String(id) || String(b.slug) === String(id));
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
    
    blogs[index] = updatedBlog;
    saveLocalBlogs(blogs);
    return NextResponse.json({ message: 'Updated successfully', ...updatedBlog });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to update blog' }, { status: 500 });
  }
}
