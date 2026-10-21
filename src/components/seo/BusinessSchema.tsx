import { getFooterData } from '@/lib/footer-store';
import { absoluteUrl, serializeJsonLd, SITE_NAME, SITE_URL } from '@/lib/seo-config';

const BRAND_NAMES = ['MF Khan', 'MF.Khan', 'MF Khan International', 'MFKhan International'];

export function BusinessSchema() {
  const footer = getFooterData();
  const schema = {
    '@context': 'https://schema.org', '@graph': [
      {
        '@type': 'Organization', '@id': `${SITE_URL}#organization`,
        name: SITE_NAME, alternateName: BRAND_NAMES,
        url: SITE_URL, logo: { '@type': 'ImageObject', url: absoluteUrl('/images/mfk-logo-transparent.png') },
        foundingDate: '1940', founder: { '@type': 'Person', name: 'Mohammed Faizulla Khan' },
        contactPoint: {
          '@type': 'ContactPoint', telephone: footer.phone, contactType: 'customer service',
          availableLanguage: ['English', 'Hindi', 'Telugu'],
        },
        sameAs: [footer.instagram, footer.facebook, footer.linkedin, footer.pinterest, footer.twitter, footer.youtube, footer.threads].filter(Boolean),
      },
      {
        '@type': 'ClothingStore', '@id': `${SITE_URL}#store`, name: SITE_NAME, alternateName: BRAND_NAMES, url: SITE_URL,
        parentOrganization: { '@id': `${SITE_URL}#organization` },
        description: footer.description, slogan: footer.tagline,
        telephone: footer.phone, image: absoluteUrl('/og-home.jpg'),
        logo: absoluteUrl('/images/mfk-logo-transparent.png'),
        address: {
          '@type': 'PostalAddress', streetAddress: footer.address.split(/\n/).slice(0, -1).join(' '),
          addressLocality: 'Visakhapatnam', addressRegion: 'Andhra Pradesh', postalCode: '530002', addressCountry: 'IN',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 17.7199676, longitude: 83.3040824 },
        hasMap: 'https://www.google.com/maps/dir//MF.Khan+International+Rednam+Gardens+Visakhapatnam/@17.7199676,83.3040824,17z',
        ...(footer.timings === '10AM - 9:30PM' ? { openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification', opens: '10:00', closes: '21:30',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        } } : {}),
        foundingDate: '1940', currenciesAccepted: 'INR',
      },
      {
        '@type': 'WebSite', '@id': `${SITE_URL}#website`, url: SITE_URL,
        name: SITE_NAME, alternateName: [...BRAND_NAMES, 'MF.Khan Vizag'], inLanguage: 'en-IN',
        publisher: { '@id': `${SITE_URL}#organization` },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />;
}
