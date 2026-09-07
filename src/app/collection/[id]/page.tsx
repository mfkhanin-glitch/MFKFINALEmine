import { redirect } from 'next/navigation';
import { Metadata } from 'next';
import { ProductDetailsMain } from '@/components/sections/ProductDetailsMain';
import { extractIdFromSlug, generateProductSlug } from '@/lib/utils';
import { getProducts } from '@/lib/products-store';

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
      products = await getProducts();
    }

    const product = products.find((p: any) => String(p.id) === id);

    if (!product) return { title: 'Product Not Found | MF Khan International' };

    const category = product.categoryId?.split('/')[0] || 'Luxury Wear';
    const title = product.seoTitle || `${product.name} | ${category} — MF Khan International Vizag`;
    const description = product.seoDescription || `${product.desc} Experience the finest ${category} in Visakhapatnam at the MFKhan flagship store. Quality conscious since 1940.`;

    const mainImg = product.image || product.images?.[0];
    const imageList = (product.images && product.images.length > 0 ? product.images : [mainImg]).filter(Boolean);
    const ogImages = imageList.map((img: string, idx: number) => ({
      url: img.startsWith('http') ? img : `https://www.mfkhaninternational.com${img}`,
      width: 1400,
      height: 2100,
      alt: product.imagesAlt?.[idx] || product.imageAlt || `${product.name} - MF Khan International Vizag`,
    }));

    return {
      title,
      description,
      keywords: product.seoKeywords || ['mf khan', 'mf khan vizag', 'tailoring visakhapatnam'],
      openGraph: {
        title,
        description,
        url: `https://www.mfkhaninternational.com/collection/${generateProductSlug(product.name, id)}`,
        siteName: 'MF Khan International',
        images: ogImages,
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: ogImages.length > 0 ? [ogImages[0].url] : [],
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
  const numericId = parseInt(extractIdFromSlug(id), 10);
  
  // Gracefully redirect any old deleted product cards (e.g. 1-24) to active collection
  if (!isNaN(numericId) && numericId < 1000) {
    redirect('/wedding/sherwani');
  }
  
  return <ProductDetailsMain id={id} />;
}
