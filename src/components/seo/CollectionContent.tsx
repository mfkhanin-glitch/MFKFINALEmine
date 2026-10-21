import type { ReactNode } from 'react';
import { CollectionProductsProvider } from '@/context/CollectionProductsContext';
import { getCatalogProducts } from '@/lib/catalog-content';
import { generateProductSlug } from '@/lib/utils';
import { canonicalUrl, serializeJsonLd } from '@/lib/seo-config';

export async function CollectionContent({ category, pagePath, name, children }: {
  category: string; pagePath: string; name: string; children: ReactNode;
}) {
  const products = await getCatalogProducts(category);
  const url = canonicalUrl(pagePath);
  const group = pagePath.split('/')[1];
  const breadcrumbs = [{ name: 'MF.Khan International', item: canonicalUrl('/') }];
  if (pagePath.split('/').length > 2) breadcrumbs.push({ name: group === 'wedding' ? 'Wedding Collections' : 'Formal Wear', item: canonicalUrl(`/${group}`) });
  breadcrumbs.push({ name, item: url });
  const schema = { '@context': 'https://schema.org', '@graph': [{
    '@type': 'CollectionPage', '@id': `${url}#webpage`, url, name,
    isPartOf: { '@id': `${canonicalUrl('/')}#website` },
    mainEntity: { '@id': `${url}#collection` },
    breadcrumb: { '@id': `${url}#breadcrumbs` },
  }, {
    '@type': 'BreadcrumbList', '@id': `${url}#breadcrumbs`,
    itemListElement: breadcrumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, ...crumb })),
  }, {
    '@type': 'ItemList', '@id': `${url}#collection`,
    url, numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem', position: index + 1, name: product.name,
      url: canonicalUrl(`/collection/${generateProductSlug(product.name, product.id)}`),
    })),
  }] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
    <CollectionProductsProvider category={category} products={products}>{children}</CollectionProductsProvider>
  </>;
}
