"use client";

import { useState, useEffect } from 'react';

// Global client-side memory cache across page navigations
const categoryProductsCache = new Map<string, any[]>();
const pendingFetches = new Map<string, Promise<any[]>>();

export function useCollectionProducts(category: string) {
  // Synchronously initialize with cached data to prevent back-navigation layout flash
  const cachedData = categoryProductsCache.get(category);
  const [items, setItems] = useState<any[]>(cachedData || []);
  const [loading, setLoading] = useState<boolean>(!cachedData);

  useEffect(() => {
    let isMounted = true;

    async function fetchProducts() {
      // Only show loading spinner if we have no cached data at all
      if (!categoryProductsCache.has(category)) {
        setLoading(true);
      }

      try {
        let fetchPromise = pendingFetches.get(category);
        if (!fetchPromise) {
          fetchPromise = fetch(`/api/products?category=${encodeURIComponent(category)}`)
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
  }, [category]);

  return { items, loading };
}

// Global cache for category metadata (titles, taglines, covers)
const categoriesInfoCache = new Map<string, any>();
let categoriesFetchPromise: Promise<any[]> | null = null;

export function useCategoryInfo(categoryId: string) {
  const [categoryInfo, setCategoryInfo] = useState<any>(categoriesInfoCache.get(categoryId) || null);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      if (categoriesInfoCache.has(categoryId)) {
        setCategoryInfo(categoriesInfoCache.get(categoryId));
        return;
      }
      if (!categoriesFetchPromise) {
        categoriesFetchPromise = fetch(`/api/categories?t=${Date.now()}`)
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
  }, [categoryId]);

  return categoryInfo;
}

