"use client";

import { useState, useEffect } from 'react';
import { useInitialCollectionProducts } from '@/context/CollectionProductsContext';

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
  const initialProducts = useInitialCollectionProducts(category);
  // Synchronously initialize with cached data to prevent back-navigation layout flash
  const cachedData = categoryProductsCache.get(category);
  const [items, setItems] = useState<any[]>(initialProducts || cachedData || []);
  const [loading, setLoading] = useState<boolean>(!initialProducts && !cachedData);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    const handleProductsUpdated = () => {
      invalidateProductsCache(category);
      setRefreshTrigger(prev => prev + 1);
    };

    window.addEventListener('products-updated', handleProductsUpdated);
    window.addEventListener('storage', handleProductsUpdated);
    return () => {
      window.removeEventListener('products-updated', handleProductsUpdated);
      window.removeEventListener('storage', handleProductsUpdated);
    };
  }, [category]);

  useEffect(() => {
    let isMounted = true;

    async function fetchProducts() {
      if (!categoryProductsCache.has(category) && !initialProducts) {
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
              return categoryProductsCache.get(category) || initialProducts || [];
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

// Built-in initial category metadata for instant synchronous first-render without text flicker
const DEFAULT_CATEGORIES: Record<string, { title: string; subtitle: string; badge?: string }> = {
  "couture/bridal-lehenga": { title: "Bridal Lehenga", subtitle: "Regal Zardozi, Pure Handloom Silks & Fine Velvet by MFK Couture.", badge: "MFK Couture" },
  "couture": { title: "MFK Couture", subtitle: "Explore our Exquisite Lehenga Collection for her", badge: "MFK Couture" },
  "wedding/designer-suits": { title: "Designer Suits", subtitle: "Impeccable modern tailoring for the contemporary groom.", badge: "Wedding" },
  "wedding/indo-western": { title: "Indo-Western", subtitle: "Seamless blend of eastern tradition and western structure.", badge: "Wedding" },
  "wedding/sherwani": { title: "Sherwani", subtitle: "The pinnacle of traditional elegance.", badge: "Wedding" },
  "wedding/pattu-dhoti": { title: "Pattu-Dhoti", subtitle: "Traditional South Indian ceremonial silk attire.", badge: "Wedding" },
  "wedding/jodhpuri-suits": { title: "Jodhpuri Suits", subtitle: "Regal bandhgala tailoring commanding royalty.", badge: "Wedding" },
  "formals/suits": { title: "Formal Suits", subtitle: "Engineered for executive presence and sharp silhouette.", badge: "Formal" },
  "formals/business-suits": { title: "Formal Suits", subtitle: "Engineered for executive presence and sharp silhouette.", badge: "Formal" },
  "formals/blazers": { title: "Blazers", subtitle: "Versatile sophistication for smart formal & cocktail wear.", badge: "Formal" },
  "formals/shirts": { title: "Shirts", subtitle: "Pure Egyptian and Giza cotton tailored to precision.", badge: "Formal" },
  "custom-tailoring": { title: "Custom Tailoring", subtitle: "Choose what inspires you. We tailor the rest since 1940.", badge: "Flagship Hub" },
  "custom-tailoring/suits": { title: "Suits & Tuxedos", subtitle: "Tuxedo, Two-Piece, Three-Piece & Double Breasted cuts.", badge: "Primary Choice" },
  "custom-tailoring/sherwani": { title: "Royal Sherwani", subtitle: "Ceremonial Wedding & Groom Attire in pure silk and velvet.", badge: "Primary Choice" },
  "custom-tailoring/indo-western": { title: "Indo-Western", subtitle: "Contemporary Ceremonial Fusion Attire.", badge: "Primary Choice" },
  "custom-tailoring/bandhgala": { title: "Bandhgala / Jodhpuri Suit", subtitle: "Royal Heritage Closed-Neck Attire in Biella barathea.", badge: "Primary Choice" },
  "custom-tailoring/tuxedo": { title: "Tuxedo", subtitle: "Midnight Silk Barathea & Satin Peaked Dinner Jackets.", badge: "Suits Model" },
  "custom-tailoring/suit": { title: "Two Piece Suit", subtitle: "Clean, versatile and timeless single-breasted 2-piece tailored suit.", badge: "Suits Model" },
  "custom-tailoring/three-piece": { title: "Three Piece Suit", subtitle: "Complete formal silhouette with tailored waistcoat and trousers.", badge: "Suits Model" },
  "custom-tailoring/double-breasted": { title: "Double Breasted Suit", subtitle: "Structured, masculine and distinctive crossover jacket.", badge: "Suits Model" },
  "custom-tailoring/custom-blazers": { title: "Custom Blazers", subtitle: "Handcrafted blazers tailored to precision.", badge: "Wardrobe" },
  "custom-tailoring/custom-shirts": { title: "Custom Shirts", subtitle: "Pure Egyptian and Giza cotton tailored to precision.", badge: "Wardrobe" },
  "custom-tailoring/custom-trousers": { title: "Custom Trousers", subtitle: "Sartorial trousers crafted for all-day comfort.", badge: "Wardrobe" },
};

// Global cache for category metadata (titles, taglines, covers)
const categoriesInfoCache = new Map<string, any>(Object.entries(DEFAULT_CATEGORIES));
let categoriesFetchPromise: Promise<any[]> | null = null;

export function invalidateCategoriesCache() {
  categoriesInfoCache.clear();
  Object.entries(DEFAULT_CATEGORIES).forEach(([k, v]) => categoriesInfoCache.set(k, v));
  categoriesFetchPromise = null;
}

export function useCategoryInfo(categoryId: string) {
  const [categoryInfo, setCategoryInfo] = useState<any>(() => categoriesInfoCache.get(categoryId) || DEFAULT_CATEGORIES[categoryId] || null);
  const [catRefreshTrigger, setCatRefreshTrigger] = useState(0);

  useEffect(() => {
    const handleCategoriesUpdated = () => {
      invalidateCategoriesCache();
      setCatRefreshTrigger(prev => prev + 1);
    };

    window.addEventListener('categories-updated', handleCategoriesUpdated);
    window.addEventListener('storage', handleCategoriesUpdated);
    return () => {
      window.removeEventListener('categories-updated', handleCategoriesUpdated);
      window.removeEventListener('storage', handleCategoriesUpdated);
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

