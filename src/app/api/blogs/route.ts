import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'blogs.json');

function getLocalBlogs() {
  try {
    if (!fs.existsSync(dataFilePath)) {
      fs.writeFileSync(dataFilePath, JSON.stringify({ blogs: [] }, null, 2), 'utf-8');
      return [];
    }
    const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
    const data = JSON.parse(fileContent);
    const blogs = data.blogs || [];
    blogs.sort((a: any, b: any) => new Date(b.date || b.createdAt || 0).getTime() - new Date(a.date || a.createdAt || 0).getTime());
    return blogs;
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

export async function GET() {
  try {
    const blogs = getLocalBlogs();
    return NextResponse.json(blogs);
  } catch (error: any) {
    console.error("GET Blogs Error: ", error);
    return NextResponse.json({ error: 'Failed to fetch blogs from local data' }, { status: 500 });
  }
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
    
    blogs.push(newBlog);
    const saved = saveLocalBlogs(blogs);
    
    if (!saved) {
      throw new Error("Failed to save to local file");
    }
    
    return NextResponse.json(newBlog, { status: 201 });
  } catch (error: any) {
    console.error("POST Blogs Error: ", error);
    return NextResponse.json({ error: 'Failed to add blog to local data' }, { status: 500 });
  }
}
