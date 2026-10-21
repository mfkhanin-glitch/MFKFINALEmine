import { cache } from 'react';
import { getProducts } from './products-store';
import { getBlogs } from './blogs-store';

// Request-scoped deduplication: metadata and HTML always use the same snapshot.
// Client refreshes and the existing admin updates keep their current behavior.
export const getCatalogProducts = cache(getProducts);
export const getJournalPosts = cache(getBlogs);
