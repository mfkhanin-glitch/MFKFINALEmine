import { MetadataRoute } from 'next';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.mfkhaninternational.com';

  // Base routes
  const routes = [
    {
      url: `${baseUrl}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly' as const,
      priority: 1,
      images: [
        `${baseUrl}/og-home.jpg`,
        `${baseUrl}/og-image.jpg`,
        `${baseUrl}/finalfav.png`
      ]
    },
    {
      url: `${baseUrl}/heritage`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
      images: [
        `${baseUrl}/images/archive/faizulla-khan.jpg`,
        `${baseUrl}/images/archive/ahmed-ali-khan.jpg`,
        `${baseUrl}/images/archive/generation-2-counter.jpg`,
        `${baseUrl}/images/archive/kapil-dev-1983-world-cup-mf-khan.jpg`,
        `${baseUrl}/images/archive/kapil-dev-candid-afternoon-mf-khan.jpg`,
        `${baseUrl}/images/archive/kapil-dev-chairman-ahmed-ali-khan.jpg`,
        `${baseUrl}/images/archive/mohammad-azharuddin-cricket-captain-mf-khan.jpg`,
        `${baseUrl}/images/archive/azharuddin-mf-khan-young-blood.jpg`,
        `${baseUrl}/images/archive/sir-clive-lloyd-west-indies-world-cup-mf-khan.jpg`,
        `${baseUrl}/images/archive/jackie-shroff-cinema-icon-mf-khan.jpg`,
        `${baseUrl}/images/archive/sunil-dutt-cancer-march-mf-khan-vizag.jpg`,
        `${baseUrl}/images/archive/vice-admiral-nadkarni-eastern-naval-command.jpg`,
        `${baseUrl}/images/archive/dr-k-parvathi-kumar-garu-felicitation-mf-khan.jpg`,
        `${baseUrl}/images/archive/van-heusen-launch-sports-delegation-vizag.jpg`,
        `${baseUrl}/images/archive/mf-khan-stadium-championship-address.jpg`,
        `${baseUrl}/images/archive/mf-khan-inter-school-trophy-presentation.jpg`,
        `${baseUrl}/images/archive/former-cm-kotla-vijaya-bhaskara-reddy-mf-khan.jpg`,
        `${baseUrl}/images/archive/distinguished-dignitaries-formal-reception.jpg`,
        `${baseUrl}/images/archive/international-visitors-vizag-showroom.jpg`,
        `${baseUrl}/images/archive/foreign-patrons-shopping-mf-khan.jpg`,
        `${baseUrl}/images/archive/kurupam-store.jpg`,
        `${baseUrl}/images/archive/iconic-kotharoad-flagship-storefront.jpg`,
        `${baseUrl}/images/archive/chairman-ahmed-ali-khan-scooter-khan-dresses-1960.jpg`,
        `${baseUrl}/images/archive/1984-mf-khan-mens-shop-reopening-invitation.jpg`,
        `${baseUrl}/images/archive/festive-season-rush-mf-khan-mens-shop.jpg`,
        `${baseUrl}/images/archive/festive-wedding-rush-kotharoad-vizag.jpg`,
        `${baseUrl}/images/archive/chairman-ahmed-ali-khan-showroom-opening.jpg`,
        `${baseUrl}/images/archive/grand-new-store-opening-ceremony.jpg`,
        `${baseUrl}/images/archive/ceremonial-ribbon-cutting-showroom-inauguration.jpg`,
        `${baseUrl}/images/archive/fabric-showroom-sales-consultants-ready.jpg`,
        `${baseUrl}/images/archive/generation-2-store.jpg`,
        `${baseUrl}/images/archive/digjam-exclusive-showroom-modern-interior.jpg`,
        `${baseUrl}/images/archive/reid-taylor-flagship-storefront-opening.jpg`,
        `${baseUrl}/images/archive/mf-khan-king-in-suitings-historic-billboard.jpg`,
        `${baseUrl}/images/archive/mf-khan-menswear-landmark-outdoor-billboard.jpg`,
        `${baseUrl}/images/archive/architectural-heritage-kotharoad-storefront.jpg`,
        `${baseUrl}/images/archive/gen-2-fabrics.jpg`,
        `${baseUrl}/images/archive/chairman-maak-diary-bangkok-emerald-buddha.jpg`,
        `${baseUrl}/images/archive/chairman-maak-diary-london-bespoke-expedition.jpg`,
        `${baseUrl}/images/archive/chairman-maak-diary-hotel-taipan-singapore.jpg`,
        `${baseUrl}/images/archive/chairman-maak-diary-sentosa-island.jpg`,
        `${baseUrl}/images/archive/digjam-luxury-textile-launch-vizag-1998.jpg`,
        `${baseUrl}/images/archive/reid-taylor-national-fabric-conference-2007.jpg`,
        `${baseUrl}/images/archive/reid-taylor-international-fashion-showcase.jpg`,
        `${baseUrl}/images/archive/ceo-akbar-khan-digjam-car-award.jpg`,
        `${baseUrl}/images/archive/ceo-akbar-khan-digjam-mill-inspection.jpg`,
        `${baseUrl}/images/archive/chairman-maak-personal-salesmanship-counter.jpg`,
        `${baseUrl}/images/archive/chairman-workshop-inspection-avn-college-road.jpg`,
        `${baseUrl}/images/archive/chairman-ahmed-ali-khan-cricket-pitch.jpg`,
        `${baseUrl}/images/archive/commemorative-house-gathering-associates.jpg`,
        `${baseUrl}/images/archive/archival-moment-mf-khan-atelier.jpg`,
        `${baseUrl}/images/archive/client-consultations-mf-khan-shop-floor.jpg`,
        `${baseUrl}/images/archive/archival-meeting-with-dignitaries.jpg`,
        `${baseUrl}/images/archive/archival-fellowship-senior-associates-vizag.jpg`,
        `${baseUrl}/images/archive/gen-3-akbar.jpg`,
        `${baseUrl}/images/heritage-interior-1.png`,
        `${baseUrl}/images/heritege-interior-2.png`
      ]
    },
    ...[
      '/wedding',
      '/wedding/designer-suits',
      '/wedding/indo-western',
      '/wedding/sherwani',
      '/wedding/pattu-dhoti',
      '/wedding/jodhpuri-suits',
      '/formals',
      '/formals/business-suits',
      '/formals/blazers',
      '/formals/shirts',
      '/custom-tailoring',
      '/custom-tailoring/models',
      '/custom-tailoring/fabrics',
      '/custom-tailoring/customise',
      '/custom-tailoring/measurements',
      '/custom-tailoring/tuxedos',
      '/custom-tailoring/three-piece-suits',
      '/custom-tailoring/double-breasted-suits',
      '/custom-tailoring/custom-blazers',
      '/custom-tailoring/sherwanis',
      '/custom-tailoring/indo-western',
      '/custom-tailoring/bandhgalas',
      '/custom-tailoring/custom-shirts',
      '/custom-tailoring/custom-trousers',
      '/contact',
      '/privacy',
      '/terms',
      '/wishlist'
    ].map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date().toISOString(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))
  ];

  let productRoutes: any[] = [];
  try {
    const productsSnapshot = await getDocs(collection(db, 'products'));
    productsSnapshot.forEach((doc) => {
      const product = doc.data();
      productRoutes.push({
        url: `${baseUrl}/collection/${product.id}`,
        lastModified: product.updatedAt ? new Date(product.updatedAt).toISOString() : new Date(product.createdAt || new Date()).toISOString(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      });
    });
  } catch (err) {
    console.error("Sitemap Generation Error:", err);
  }

  return [...routes, ...productRoutes];
}
