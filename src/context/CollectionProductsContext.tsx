'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { ProductItem } from '@/lib/products-store';

const CollectionProductsContext = createContext<{ category: string; products: ProductItem[] } | null>(null);

export function CollectionProductsProvider({ category, products, children }: {
  category: string; products: ProductItem[]; children: ReactNode;
}) {
  return <CollectionProductsContext.Provider value={{ category, products }}>{children}</CollectionProductsContext.Provider>;
}

export function useInitialCollectionProducts(category: string) {
  const initial = useContext(CollectionProductsContext);
  return initial?.category === category ? initial.products : undefined;
}
