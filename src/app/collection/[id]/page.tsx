import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import { ProductDetailsMain } from '@/components/sections/ProductDetailsMain';
import { extractIdFromSlug } from '@/lib/utils';
import { getCatalogProducts } from '@/lib/catalog-content';
import { getProductPath, productMetadata } from '@/lib/product-seo';

export const revalidate = 60;
interface Props { params: Promise<{ id: string }> }

async function resolveProduct(slug: string) {
  const id = extractIdFromSlug(slug);
  const numericId = parseInt(id, 10);
  if (!isNaN(numericId) && numericId < 1000) permanentRedirect('/wedding/sherwani');
  const products = await getCatalogProducts();
  const product = products.find(item => item.id === id);
  if (!product) notFound();
  return product;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return productMetadata(await resolveProduct((await params).id));
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = await resolveProduct(id);
  const path = getProductPath(product);
  if (`/collection/${id}` !== path) permanentRedirect(path);
  return <ProductDetailsMain key={product.id} id={id} initialProduct={product} />;
}
