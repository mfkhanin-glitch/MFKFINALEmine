import fs from 'fs';
import path from 'path';
import { supabase } from '@/lib/supabase/client';

const dataFilePath = path.join(process.cwd(), 'data', 'blogs.json');
const STORAGE_BUCKET = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET || 'uploads';
const STORAGE_CONFIG_FILE = 'blogs-config.json';

const globalForBlogs = globalThis as unknown as {
  blogsCache: any[] | null;
  lastMtime: number;
};

export function getLocalBlogs(): any[] {
  try {
    if (fs.existsSync(dataFilePath)) {
      const stats = fs.statSync(dataFilePath);
      if (
        globalForBlogs.blogsCache && 
        Array.isArray(globalForBlogs.blogsCache) && 
        globalForBlogs.lastMtime && 
        stats.mtimeMs === globalForBlogs.lastMtime
      ) {
        return globalForBlogs.blogsCache;
      }

      const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
      const data = JSON.parse(fileContent);
      const blogs = Array.isArray(data.blogs) ? data.blogs : [];
      blogs.sort((a: any, b: any) => new Date(b.date || b.createdAt || 0).getTime() - new Date(a.date || a.createdAt || 0).getTime());
      globalForBlogs.blogsCache = blogs;
      globalForBlogs.lastMtime = stats.mtimeMs;
      return blogs;
    }
    globalForBlogs.blogsCache = [];
    return [];
  } catch (error) {
    console.error("Error reading local blogs file:", error);
    return globalForBlogs.blogsCache || [];
  }
}

export function saveLocalBlogs(blogs: any[]): boolean {
  globalForBlogs.blogsCache = blogs;
  try {
    const dir = path.dirname(dataFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dataFilePath, JSON.stringify({ blogs }, null, 2), 'utf-8');
    try {
      const stats = fs.statSync(dataFilePath);
      globalForBlogs.lastMtime = stats.mtimeMs;
    } catch {
      globalForBlogs.lastMtime = Date.now();
    }
    return true;
  } catch (error) {
    globalForBlogs.lastMtime = Date.now();
    return false;
  }
}

export async function getBlogs(): Promise<any[]> {
  const localList = getLocalBlogs();

  if (!supabase) {
    return localList;
  }

  // 1. Try Supabase Storage Snapshot
  try {
    const { data: fileData, error: storageErr } = await supabase.storage
      .from(STORAGE_BUCKET)
      .download(STORAGE_CONFIG_FILE);

    if (!storageErr && fileData) {
      const text = await fileData.text();
      const parsed = JSON.parse(text);
      const storageList = Array.isArray(parsed) ? parsed : (parsed.blogs || []);
      if (storageList && storageList.length > 0) {
        globalForBlogs.blogsCache = storageList;
        return storageList;
      }
    }
  } catch (storageErr) {
    // Storage fallback bypass
  }

  // 2. Try Supabase Database table
  try {
    const { data, error } = await supabase.from('blogs').select('*').order('created_at', { ascending: false });
    if (!error && data && data.length > 0) {
      globalForBlogs.blogsCache = data;
      return data;
    }
  } catch (dbErr) {
    // DB fallback bypass
  }

  return localList;
}

export async function persistBlogsSnapshot(blogs: any[]): Promise<boolean> {
  saveLocalBlogs(blogs);

  if (supabase) {
    try {
      const buffer = Buffer.from(JSON.stringify({ blogs }, null, 2), 'utf-8');
      await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(STORAGE_CONFIG_FILE, buffer, {
          contentType: 'application/json',
          upsert: true
        });
      return true;
    } catch (storageErr) {
      console.warn("Supabase Storage blogs-config exception:", storageErr);
    }
  }

  return true;
}
