import { Metadata } from 'next';
import { ProductDetailsMain } from '@/components/sections/ProductDetailsMain';
import { extractIdFromSlug, generateProductSlug } from '@/lib/utils';
import { getLocalProducts } from '@/lib/products-store';

interface Props {
  params: Promise<{ id: string }>;
}

// Next.js dynamic metadata generation
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id: slug } = await params;
  const id = extractIdFromSlug(slug);

  try {
    let products: any[] = [];
    try {
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
      if (baseUrl) {
        const res = await fetch(`${baseUrl}/api/products`, { next: { revalidate: 60 } });
        if (res.ok) {
          const json = await res.json();
          if (Array.isArray(json)) products = json;
        }
      }
    } catch {}

    if (products.length === 0) {
      products = getLocalProducts();
    }

    const product = products.find((p: any) => String(p.id) === id);

    if (!product) return { title: 'Product Not Found | MF Khan International' };

    const category = product.categoryId?.split('/')[0] || 'Luxury Wear';
    const title = `${product.name} | ${category} — MF Khan International Vizag`;
    const description = `${product.desc} Experience the finest ${category} in Visakhapatnam at the MFKhan flagship store. Quality conscious since 1940.`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        images: product.images?.[0] || product.image ? [product.images?.[0] || product.image] : [],
      },
      alternates: {
        canonical: `https://www.mfkhaninternational.com/collection/${generateProductSlug(product.name, id)}`,
      },
    };
  } catch (error) {
    return { title: 'Luxury Garment | MF Khan International' };
  }
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  return <ProductDetailsMain id={id} />;
}
