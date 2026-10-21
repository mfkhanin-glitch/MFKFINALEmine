import type { Metadata } from 'next';
import type { ProductItem } from './products-store';
import { generateProductSlug } from './utils';
import { absoluteUrl, buildPageMetadata, canonicalUrl, SITE_NAME, SITE_URL } from './seo-config';

export function getProductPath(product: ProductItem): string {
  return `/collection/${generateProductSlug(product.name, product.id)}`;
}

export function productImages(product: ProductItem): string[] {
  return [...new Set((product.images?.length ? product.images : [product.image]).filter((image): image is string => typeof image === 'string' && !!image.trim()))];
}

export function productMetadata(product: ProductItem): Metadata {
  const garment = productCategoryLabel(product.categoryId || product.category || '');
  // Earlier imports gave different garments the same fabric-based title.
  // Retain custom CMS titles, but make those known generic titles descriptive.
  const genericTitle = !product.seoTitle || /\| Luxury Menswear — MF Khan International Vizag$/.test(product.seoTitle);
  const title = genericTitle ? `${product.name} | ${garment} — MF.Khan Vizag` : product.seoTitle;
  const description = product.seoDescription || product.desc || `${product.name}: ${garment.toLowerCase()} at MF.Khan International in Visakhapatnam. Enquire about your fit. Quality conscious since 1940.`;
  const images = productImages(product).map((url, index) => ({ url: absoluteUrl(url), alt: product.imagesAlt?.[index] || product.imageAlt || product.name }));
  return buildPageMetadata(getProductPath(product), null, {
    title, description, keywords: product.seoKeywords,
    openGraph: { images }, twitter: { images: images.map(image => image.url) },
  });
}

function productCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    'custom-tailoring/suit': 'Two-Piece Suit',
    'custom-tailoring/tuxedo': 'Tuxedo',
    'custom-tailoring/three-piece': 'Three-Piece Suit',
    'custom-tailoring/double-breasted': 'Double-Breasted Suit',
    'custom-tailoring/indo-western-3pc': 'Three-Piece Indo-Western',
    'custom-tailoring/indo-western-classic': 'Classic Indo-Western',
  };
  return labels[category] || category.split('/').pop()?.replace(/-/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase()) || 'Bespoke Tailoring';
}

export function productSchema(product: ProductItem) {
  const url = canonicalUrl(getProductPath(product));
  const category = product.categoryId || product.category || '';
  const categoryPath = category.startsWith('custom-tailoring/') ? '/custom-tailoring' : `/${category}`;
  const label = categoryPath.split('/').filter(Boolean).pop()?.replace(/-/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase()) || 'Collections';
  return { '@context': 'https://schema.org', '@graph': [{
    '@type': 'Product', '@id': `${url}#product`, url,
    name: product.name, description: product.desc || product.seoDescription,
    image: productImages(product).map(absoluteUrl), sku: `MFK-${product.id}`,
    category: label, brand: { '@type': 'Brand', name: SITE_NAME },
    // Enquiry-only garments do not publish a price or confirmed stock status.
    // An Offer without a visible price would misrepresent this page to search engines.
    mainEntityOfPage: { '@id': `${url}#webpage` },
  }, {
    '@type': 'WebPage', '@id': `${url}#webpage`, url, name: product.name,
    isPartOf: { '@id': `${SITE_URL}#website` }, mainEntity: { '@id': `${url}#product` },
    breadcrumb: { '@id': `${url}#breadcrumbs` },
  }, {
    '@type': 'BreadcrumbList', '@id': `${url}#breadcrumbs`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: label, item: canonicalUrl(categoryPath) },
      { '@type': 'ListItem', position: 3, name: product.name, item: url },
    ],
  }] };
}
