import type { Metadata } from 'next';

export const SITE_URL = 'https://www.mfkhaninternational.com';
export const SITE_NAME = 'MF.Khan International';
export const DEFAULT_SOCIAL_IMAGE = '/og-image.jpg';

const aliases: Record<string, string> = {
  '/couture/bridal-lehenga': '/couture',
  '/formals/business-suits': '/formals/suits',
  '/reviews': '/mfkhan-international-reviews',
  '/blog/bridal-lehengas-vizag': '/bridal-lehengas-vizag',
};

export function absoluteUrl(value: string): string {
  return new URL(value, `${SITE_URL}/`).href;
}

export function canonicalUrl(value: string): string {
  const url = new URL(value || '/', `${SITE_URL}/`);
  if (url.hostname === 'mfkhaninternational.com' || url.hostname === 'www.mfkhaninternational.com') {
    url.protocol = 'https:';
    url.host = new URL(SITE_URL).host;
    const pathname = url.pathname.replace(/\/+$/, '') || '/';
    url.pathname = aliases[pathname] || pathname;
  }
  url.search = '';
  url.hash = '';
  return url.href.replace(/\/$/, '');
}

export function isUtilityPage(pagePath: string): boolean {
  return pagePath === '/wishlist' || pagePath.startsWith('/admin') || [
    '/custom-tailoring/models', '/custom-tailoring/fabrics', '/custom-tailoring/customise',
    '/custom-tailoring/measurements', '/custom-tailoring/confirmation',
  ].includes(pagePath);
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export function validContentDate(value?: string | null): string | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.getTime() <= Date.now() ? date.toISOString() : undefined;
}

export function getBlogPath(post: { slug: string; canonical_url?: string }): string {
  const url = new URL(canonicalUrl(post.canonical_url || `/blog/${post.slug}`));
  return url.origin === SITE_URL ? url.pathname : `/blog/${post.slug}`;
}

type SeoFields = {
  meta_title?: string; meta_description?: string; keywords?: string[] | string;
  og_title?: string; og_description?: string; og_image?: string; canonical_url?: string;
};

export function buildPageMetadata(pagePath: string, seo?: SeoFields | null, fallback: Metadata = {}): Metadata {
  const pathName = pagePath.split('/').filter(Boolean).pop()?.replace(/-/g, ' ');
  const fallbackTitle = typeof fallback.title === 'string' ? fallback.title
    : fallback.title && 'absolute' in fallback.title ? fallback.title.absolute : undefined;
  const title = seo?.meta_title || fallbackTitle || (pathName
    ? `${pathName.replace(/\b\w/g, letter => letter.toUpperCase())} | ${SITE_NAME}, Vizag`
    : `${SITE_NAME} | Wedding Suits & Sherwanis, Vizag`);
  const description = seo?.meta_description || fallback.description ||
    `Explore ${pathName || 'wedding wear and bespoke tailoring'} at MF.Khan International in Visakhapatnam. Quality conscious since 1940. Visit our Rednam Gardens showroom.`;
  const canonical = canonicalUrl(seo?.canonical_url || String(fallback.alternates?.canonical || pagePath));
  const keywords = Array.isArray(seo?.keywords) ? seo.keywords : seo?.keywords?.split(',').map(word => word.trim()).filter(Boolean);
  const images = seo?.og_image ? [{ url: absoluteUrl(seo.og_image), alt: seo.og_title || title }]
    : fallback.openGraph?.images || [{ url: absoluteUrl(DEFAULT_SOCIAL_IMAGE), alt: 'MF.Khan International — quality conscious since 1940' }];
  return {
    ...fallback,
    title: { absolute: title },
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { ...fallback.alternates, canonical },
    ...(isUtilityPage(pagePath) ? { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } } : {}),
    openGraph: {
      type: 'website', ...fallback.openGraph,
      title: seo?.og_title || title, description: seo?.og_description || description,
      url: canonical, siteName: SITE_NAME, locale: 'en_IN', images,
    },
    twitter: {
      card: 'summary_large_image', ...fallback.twitter,
      title: seo?.og_title || title, description: seo?.og_description || description,
      images: seo?.og_image ? [absoluteUrl(seo.og_image)] : fallback.twitter?.images || [absoluteUrl(DEFAULT_SOCIAL_IMAGE)],
    },
  };
}
