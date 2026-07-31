import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'products.json');

const globalForProducts = globalThis as unknown as {
  productsCache: any[] | null;
};

export function getLocalProducts(): any[] {
  if (globalForProducts.productsCache && Array.isArray(globalForProducts.productsCache)) {
    return globalForProducts.productsCache;
  }
  try {
    if (fs.existsSync(dataFilePath)) {
      const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
      const data = JSON.parse(fileContent);
      globalForProducts.productsCache = data.products || [];
      return globalForProducts.productsCache || [];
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
    return true;
  } catch (error) {
    console.warn("Serverless read-only filesystem check: saved to memory cache instead of disk:", error);
    return false;
  }
}
