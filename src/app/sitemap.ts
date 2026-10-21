import type { MetadataRoute } from 'next';
import { getCatalogProducts, getJournalPosts } from '@/lib/catalog-content';
import { getLocalSeoRecords } from '@/lib/seo';
import { getProductPath, productImages } from '@/lib/product-seo';
import { absoluteUrl, canonicalUrl, getBlogPath, SITE_URL, validContentDate } from '@/lib/seo-config';

export const revalidate = 300;

// Only canonical, public landing pages belong in search results. The personal
// wishlist and tailoring form steps remain fully available through navigation.
const publicPages = [
  '/', '/wedding', '/wedding/designer-suits', '/wedding/indo-western',
  '/wedding/sherwani', '/wedding/pattu-dhoti', '/wedding/jodhpuri-suits',
  '/couture', '/groom', '/formals', '/formals/suits', '/formals/blazers',
  '/formals/shirts', '/custom-tailoring', '/heritage', '/measurements',
  '/measurements/sherwani', '/measurements/suit', '/blog',
  '/mfkhan-international-reviews', '/contact', '/privacy', '/terms',
];

const heritageImages = [
  '/images/archive/faizulla-khan.jpg',
  '/images/archive/ahmed-ali-khan.jpg',
  '/images/archive/generation-2-counter.jpg',
  '/images/archive/kapil-dev-1983-world-cup-mf-khan.jpg',
  '/images/archive/kapil-dev-candid-afternoon-mf-khan.jpg',
  '/images/archive/kapil-dev-chairman-ahmed-ali-khan.jpg',
  '/images/archive/mohammad-azharuddin-cricket-captain-mf-khan.jpg',
  '/images/archive/azharuddin-mf-khan-young-blood.jpg',
  '/images/archive/sir-clive-lloyd-west-indies-world-cup-mf-khan.jpg',
  '/images/archive/jackie-shroff-cinema-icon-mf-khan.jpg',
  '/images/archive/sunil-dutt-cancer-march-mf-khan-vizag.jpg',
  '/images/archive/vice-admiral-nadkarni-eastern-naval-command.jpg',
  '/images/archive/dr-k-parvathi-kumar-garu-felicitation-mf-khan.jpg',
  '/images/archive/van-heusen-launch-sports-delegation-vizag.jpg',
  '/images/archive/mf-khan-stadium-championship-address.jpg',
  '/images/archive/mf-khan-inter-school-trophy-presentation.jpg',
  '/images/archive/former-cm-kotla-vijaya-bhaskara-reddy-mf-khan.jpg',
  '/images/archive/distinguished-dignitaries-formal-reception.jpg',
  '/images/archive/international-visitors-vizag-showroom.jpg',
  '/images/archive/foreign-patrons-shopping-mf-khan.jpg',
  '/images/archive/kurupam-store.jpg',
  '/images/archive/iconic-kotharoad-flagship-storefront.jpg',
  '/images/archive/chairman-ahmed-ali-khan-scooter-khan-dresses-1960.jpg',
  '/images/archive/1984-mf-khan-mens-shop-reopening-invitation.jpg',
  '/images/archive/festive-season-rush-mf-khan-mens-shop.jpg',
  '/images/archive/festive-wedding-rush-kotharoad-vizag.jpg',
  '/images/archive/chairman-ahmed-ali-khan-showroom-opening.jpg',
  '/images/archive/grand-new-store-opening-ceremony.jpg',
  '/images/archive/ceremonial-ribbon-cutting-showroom-inauguration.jpg',
  '/images/archive/fabric-showroom-sales-consultants-ready.jpg',
  '/images/archive/generation-2-store.jpg',
  '/images/archive/digjam-exclusive-showroom-modern-interior.jpg',
  '/images/archive/reid-taylor-flagship-storefront-opening.jpg',
  '/images/archive/mf-khan-king-in-suitings-historic-billboard.jpg',
  '/images/archive/mf-khan-menswear-landmark-outdoor-billboard.jpg',
  '/images/archive/architectural-heritage-kotharoad-storefront.jpg',
  '/images/archive/gen-2-fabrics.jpg',
  '/images/archive/chairman-maak-diary-bangkok-emerald-buddha.jpg',
  '/images/archive/chairman-maak-diary-london-bespoke-expedition.jpg',
  '/images/archive/chairman-maak-diary-hotel-taipan-singapore.jpg',
  '/images/archive/chairman-maak-diary-sentosa-island.jpg',
  '/images/archive/digjam-luxury-textile-launch-vizag-1998.jpg',
  '/images/archive/reid-taylor-national-fabric-conference-2007.jpg',
  '/images/archive/reid-taylor-international-fashion-showcase.jpg',
  '/images/archive/ceo-akbar-khan-digjam-car-award.jpg',
  '/images/archive/ceo-akbar-khan-digjam-mill-inspection.jpg',
  '/images/archive/chairman-maak-personal-salesmanship-counter.jpg',
  '/images/archive/chairman-workshop-inspection-avn-college-road.jpg',
  '/images/archive/chairman-ahmed-ali-khan-cricket-pitch.jpg',
  '/images/archive/commemorative-house-gathering-associates.jpg',
  '/images/archive/archival-moment-mf-khan-atelier.jpg',
  '/images/archive/client-consultations-mf-khan-shop-floor.jpg',
  '/images/archive/archival-meeting-with-dignitaries.jpg',
  '/images/archive/archival-fellowship-senior-associates-vizag.jpg',
  '/images/archive/gen-3-akbar.jpg',
  '/images/heritage-interior-1.png',
  '/images/heritege-interior-2.png',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, posts] = await Promise.all([getCatalogProducts(), getJournalPosts()]);
  const localSeo = getLocalSeoRecords();
  const routes: MetadataRoute.Sitemap = publicPages.map(pagePath => ({
    url: canonicalUrl(pagePath),
    // Omit unknown modification dates instead of claiming every build changed the page.
    lastModified: validContentDate(localSeo.find(record => record.page_path === pagePath)?.updated_at),
    ...(pagePath === '/' ? { images: [absoluteUrl('/og-home.jpg')] } : {}),
    ...(pagePath === '/heritage' ? { images: heritageImages.map(absoluteUrl) } : {}),
  }));
  for (const post of posts) {
    const url = canonicalUrl(post.canonical_url || getBlogPath(post));
    if (new URL(url).origin !== SITE_URL) continue;
    routes.push({
      url, lastModified: validContentDate(post.updatedAt || post.updated_at || post.date || post.createdAt),
      images: (post.images?.length ? post.images : [post.image]).filter(Boolean).map(absoluteUrl),
    });
  }
  for (const product of products) {
    if (!product.id || (/^\d+$/.test(product.id) && Number(product.id) < 1000)) continue;
    routes.push({
      url: canonicalUrl(getProductPath(product)),
      lastModified: validContentDate(product.updatedAt || product.createdAt),
      images: productImages(product).map(absoluteUrl),
    });
  }
  return [...new Map(routes.map(route => [route.url, route])).values()];
}
