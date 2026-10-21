import { canonicalUrl, serializeJsonLd, SITE_NAME, SITE_URL } from '@/lib/seo-config';

export function PageSchema({ pagePath, name, type = 'WebPage' }: {
  pagePath: string; name: string; type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
}) {
  const url = canonicalUrl(pagePath);
  const schema = { '@context': 'https://schema.org', '@graph': [{
    '@type': type, '@id': `${url}#webpage`, name, url, inLanguage: 'en-IN',
    isPartOf: { '@id': `${SITE_URL}#website` },
    about: { '@id': `${SITE_URL}#organization` },
    breadcrumb: { '@id': `${url}#breadcrumbs` },
  }, {
    '@type': 'BreadcrumbList', '@id': `${url}#breadcrumbs`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: SITE_URL },
      { '@type': 'ListItem', position: 2, name, item: url },
    ],
  }] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />;
}
