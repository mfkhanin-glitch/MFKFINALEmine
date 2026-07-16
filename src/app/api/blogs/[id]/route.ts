import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'blogs.json');

function getLocalBlogs() {
  try {
    if (!fs.existsSync(dataFilePath)) return [];
    const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
    const data = JSON.parse(fileContent);
    return data.blogs || [];
  } catch (error) {
    console.error("Error reading local blogs:", error);
    return [];
  }
}

function saveLocalBlogs(blogs: any[]) {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify({ blogs }, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error("Error writing local blogs:", error);
    return false;
  }
}

export async function DELETE(request: Request, context: any) {
  try {
    const { id } = await context.params;
    const blogs = getLocalBlogs();
    const index = blogs.findIndex((b: any) => b.id === id || b.slug === id);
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
    const blogs = getLocalBlogs();
    const index = blogs.findIndex((b: any) => b.id === id || b.slug === id);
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
