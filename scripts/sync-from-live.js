/**
 * Synchronizes local JSON data stores (products.json, categories.json, blogs.json)
 * with the live production website (https://www.mfkhaninternational.com).
 * 
 * Run with: npm run sync-live
 */
const fs = require('fs');
const path = require('path');
const https = require('https');

const BASE_URL = 'https://www.mfkhaninternational.com';

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode < 200 || res.statusCode >= 300) {
        return reject(new Error(`Request failed with status code ${res.statusCode} for ${url}`));
      }
      let rawData = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => { rawData += chunk; });
      res.on('end', () => {
        try {
          const clean = rawData.replace(/^\uFEFF/, '');
          resolve(JSON.parse(clean));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', (err) => reject(err));
  });
}

async function sync() {
  console.log('🔄 Fetching live data from', BASE_URL, '...');
  const dataDir = path.join(__dirname, '..', 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  // 1. Sync Products
  try {
    const productsData = await fetchJson(`${BASE_URL}/api/products`);
    const products = Array.isArray(productsData) ? productsData : (productsData.products || []);
    const productsPath = path.join(dataDir, 'products.json');
    fs.writeFileSync(productsPath, JSON.stringify({ products }, null, 2), 'utf8');
    console.log(`✅ Synced ${products.length} products to data/products.json`);
  } catch (err) {
    console.error('❌ Failed to sync products:', err.message);
  }

  // 2. Sync Categories
  try {
    const categoriesData = await fetchJson(`${BASE_URL}/api/categories`);
    const categories = Array.isArray(categoriesData) ? categoriesData : (categoriesData.categories || []);
    const categoriesPath = path.join(dataDir, 'categories.json');
    fs.writeFileSync(categoriesPath, JSON.stringify({ categories }, null, 2), 'utf8');
    console.log(`✅ Synced ${categories.length} categories to data/categories.json`);
  } catch (err) {
    console.error('❌ Failed to sync categories:', err.message);
  }

  // 3. Sync Blogs
  try {
    const blogsData = await fetchJson(`${BASE_URL}/api/blogs`);
    const blogs = Array.isArray(blogsData) ? blogsData : (blogsData.blogs || []);
    const blogsPath = path.join(dataDir, 'blogs.json');
    fs.writeFileSync(blogsPath, JSON.stringify({ blogs }, null, 2), 'utf8');
    console.log(`✅ Synced ${blogs.length} blogs to data/blogs.json`);
  } catch (err) {
    console.error('❌ Failed to sync blogs:', err.message);
  }

  console.log('🎉 Live sync completed successfully!');
}

sync();
