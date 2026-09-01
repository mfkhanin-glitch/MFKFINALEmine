"use client";

import { useState, useEffect } from 'react';

// Global client-side memory cache across page navigations
const categoryProductsCache = new Map<string, any[]>();
const pendingFetches = new Map<string, Promise<any[]>>();

export function invalidateProductsCache(category?: string) {
  if (category) {
    categoryProductsCache.delete(category);
    pendingFetches.delete(category);
  } else {
    categoryProductsCache.clear();
    pendingFetches.clear();
  }
}

export function useCollectionProducts(category: string) {
  // Synchronously initialize with cached data to prevent back-navigation layout flash
  const cachedData = categoryProductsCache.get(category);
  const [items, setItems] = useState<any[]>(cachedData || []);
  const [loading, setLoading] = useState<boolean>(!cachedData);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    const handleProductsUpdated = () => {
      invalidateProductsCache(category);
      setRefreshTrigger(prev => prev + 1);
    };

    window.addEventListener('products-updated', handleProductsUpdated);
    return () => {
      window.removeEventListener('products-updated', handleProductsUpdated);
    };
  }, [category]);

  useEffect(() => {
    let isMounted = true;

    async function fetchProducts() {
      if (!categoryProductsCache.has(category)) {
        setLoading(true);
      }

      try {
        let fetchPromise = pendingFetches.get(category);
        if (!fetchPromise) {
          fetchPromise = fetch(`/api/products?category=${encodeURIComponent(category)}&t=${Date.now()}`, {
            cache: 'no-store',
            headers: {
              'Pragma': 'no-cache',
              'Cache-Control': 'no-cache'
            }
          })
            .then(async (res) => {
              if (!res.ok) throw new Error(`HTTP error ${res.status}`);
              return res.json();
            })
            .catch((err) => {
              console.warn(`[useCollectionProducts] Failed to fetch ${category}:`, err);
              return categoryProductsCache.get(category) || [];
            })
            .finally(() => {
              pendingFetches.delete(category);
            });
          pendingFetches.set(category, fetchPromise);
        }

        const data = await fetchPromise;
        if (isMounted) {
          if (Array.isArray(data)) {
            categoryProductsCache.set(category, data);
            setItems(data);
          }
          setLoading(false);
        }
      } catch {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, [category, refreshTrigger]);

  return { items, loading };
}

// Global cache for category metadata (titles, taglines, covers)
const categoriesInfoCache = new Map<string, any>();
let categoriesFetchPromise: Promise<any[]> | null = null;

export function invalidateCategoriesCache() {
  categoriesInfoCache.clear();
  categoriesFetchPromise = null;
}

export function useCategoryInfo(categoryId: string) {
  const [categoryInfo, setCategoryInfo] = useState<any>(categoriesInfoCache.get(categoryId) || null);
  const [catRefreshTrigger, setCatRefreshTrigger] = useState(0);

  useEffect(() => {
    const handleCategoriesUpdated = () => {
      invalidateCategoriesCache();
      setCatRefreshTrigger(prev => prev + 1);
    };

    window.addEventListener('categories-updated', handleCategoriesUpdated);
    return () => {
      window.removeEventListener('categories-updated', handleCategoriesUpdated);
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      if (categoriesInfoCache.has(categoryId) && catRefreshTrigger === 0) {
        setCategoryInfo(categoriesInfoCache.get(categoryId));
        return;
      }
      if (!categoriesFetchPromise) {
        categoriesFetchPromise = fetch(`/api/categories?t=${Date.now()}`, { cache: 'no-store' })
          .then(res => res.json())
          .then(list => {
            if (Array.isArray(list)) {
              list.forEach(c => categoriesInfoCache.set(c.id, c));
            }
            return list;
          })
          .catch(() => [])
          .finally(() => {
            categoriesFetchPromise = null;
          });
      }
      const list = await categoriesFetchPromise;
      if (isMounted && Array.isArray(list)) {
        const found = list.find(c => c.id === categoryId);
        if (found) setCategoryInfo(found);
      }
    }
    load();
    return () => { isMounted = false; };
  }, [categoryId, catRefreshTrigger]);

  return categoryInfo;
}

