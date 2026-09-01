import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'blogs.json');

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
    console.warn("Serverless read-only filesystem check: saved to memory cache instead of disk:", error);
    globalForBlogs.lastMtime = Date.now();
    return false;
  }
}
