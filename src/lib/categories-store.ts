import fs from 'fs';
import path from 'path';

export interface CategoryItem {
  id: string; // e.g. 'wedding/designer-suits'
  slug: string;
  section: 'wedding' | 'formals' | 'custom' | 'heritage';
  sectionLabel: string;
  title: string;
  subtitle: string;
  badge?: string;
  href: string;
  coverImage: string; // Primary hero / catalog card image
  hubImage?: string; // Card image on hub page (/wedding or /formals)
  desc?: string;
  displayOrder?: number;
  productCount?: number;
}

const dataFilePath = path.join(process.cwd(), 'data', 'categories.json');

const globalForCategories = globalThis as unknown as {
  categoriesCache: CategoryItem[] | null;
};

export function getLocalCategories(): CategoryItem[] {
  if (globalForCategories.categoriesCache && Array.isArray(globalForCategories.categoriesCache)) {
    return globalForCategories.categoriesCache;
  }
  try {
    if (fs.existsSync(dataFilePath)) {
      const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
      const data = JSON.parse(fileContent);
      globalForCategories.categoriesCache = data.categories || [];
      return globalForCategories.categoriesCache || [];
    }
    globalForCategories.categoriesCache = [];
    return [];
  } catch (error) {
    console.error("Error reading local categories file:", error);
    return globalForCategories.categoriesCache || [];
  }
}

export function saveLocalCategories(categories: CategoryItem[]): boolean {
  globalForCategories.categoriesCache = categories;
  try {
    const dir = path.dirname(dataFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dataFilePath, JSON.stringify({ categories }, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.warn("Serverless read-only filesystem check: saved to memory cache:", error);
    return false;
  }
}

export function getCategoryConfig(categoryId: string): CategoryItem | undefined {
  const all = getLocalCategories();
  return all.find(c => c.id === categoryId || c.slug === categoryId || c.href === categoryId);
}
