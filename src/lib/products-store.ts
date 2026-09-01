import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'products.json');

const globalForProducts = globalThis as unknown as {
  productsCache: any[] | null;
  lastMtime: number;
};

export function getLocalProducts(): any[] {
  try {
    if (fs.existsSync(dataFilePath)) {
      const stats = fs.statSync(dataFilePath);
      if (
        globalForProducts.productsCache && 
        Array.isArray(globalForProducts.productsCache) && 
        globalForProducts.lastMtime && 
        stats.mtimeMs === globalForProducts.lastMtime
      ) {
        return globalForProducts.productsCache;
      }

      const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
      const data = JSON.parse(fileContent);
      const items = Array.isArray(data.products) ? data.products : [];
      globalForProducts.productsCache = items;
      globalForProducts.lastMtime = stats.mtimeMs;
      return items;
    }
    globalForProducts.productsCache = [];
    return [];
  } catch (error) {
    console.error("Error reading local products file:", error);
    return globalForProducts.productsCache || [];
  }
}

export function saveLocalProducts(products: any[]): boolean {
  globalForProducts.productsCache = products;
  try {
    const dir = path.dirname(dataFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dataFilePath, JSON.stringify({ products }, null, 2), 'utf-8');
    try {
      const stats = fs.statSync(dataFilePath);
      globalForProducts.lastMtime = stats.mtimeMs;
    } catch {
      globalForProducts.lastMtime = Date.now();
    }
    return true;
  } catch (error) {
    console.warn("Serverless read-only filesystem check: saved to memory cache instead of disk:", error);
    globalForProducts.lastMtime = Date.now();
    return false;
  }
}
