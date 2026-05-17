import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { pricingHubs } from '../data/pricing';
import { shareImagePath, siteName, siteUrl } from '../data/localSeo';

interface SeoProps {
  title: string;
  description: string;
  pathname?: string;
  robots?: 'index,follow' | 'noindex,nofollow';
  imagePath?: string;
  type?: 'website' | 'article';
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
  includeDefaultLocalSchema?: boolean;
  locale?: 'fr_FR' | 'en_US' | 'ar';
  alternates?: Array<{ hrefLang: string; href: string }>;
}

function upsertMeta(name: string, content: string, attribute: 'name' | 'property' = 'name') {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }

  element.setAttribute('href', href);
}

function replaceJsonLd(schemas: Array<Record<string, unknown>>) {
  document.head.querySelectorAll('script[data-seo-managed="true"]').forEach((element) => element.remove());

  schemas.forEach((json, index) => {
    const element = document.createElement('script');
    element.type = 'application/ld+json';
    element.dataset.seoManaged = 'true';
    element.dataset.seo = String(index);
    element.textContent = JSON.stringify(json);
    document.head.appendChild(element);
  });
}

export function Seo({
  title,
  description,
  pathname,
  robots = 'index,follow',
  imagePath = shareImagePath,
  type = 'website',
  schema,
  includeDefaultLocalSchema = true,
  locale = 'fr_FR',
  alternates,
}: SeoProps) {
  const location = useLocation();
  const pagePath = pathname ?? location.pathname;
  const canonicalUrl = `${siteUrl}${pagePath === '/' ? '' : pagePath}`;
  const shareImageUrl = `${siteUrl}${imagePath}`;

  useEffect(() => {
    document.title = title;
    upsertMeta('description', description);
    upsertMeta('robots', robots);
    upsertMeta('og:title', title, 'property');
    upsertMeta('og:description', description, 'property');
    upsertMeta('og:type', type, 'property');
    upsertMeta('og:url', canonicalUrl, 'property');
    upsertMeta('og:image', shareImageUrl, 'property');
    upsertMeta('og:site_name', siteName, 'property');
    upsertMeta('og:locale', locale, 'property');
    upsertMeta('twitter:card', 'summary_large_image');
    upsertMeta('twitter:title', title);
    upsertMeta('twitter:description', description);
    upsertMeta('twitter:image', shareImageUrl);
    upsertLink('canonical', canonicalUrl);
    upsertLink('icon', '/favicons/favicon.ico');
    upsertLink('apple-touch-icon', '/favicons/apple-touch-icon.png');

    document.head
      .querySelectorAll('link[data-seo-alternate="true"]')
      .forEach((element) => element.remove());

    alternates?.forEach((alternate) => {
      const element = document.createElement('link');
      element.rel = 'alternate';
      element.hreflang = alternate.hrefLang;
      element.href = alternate.href;
      element.dataset.seoAlternate = 'true';
      document.head.appendChild(element);
    });

    const defaultLocalSchema =
      includeDefaultLocalSchema && robots === 'index,follow'
        ? [
            {
              '@context': 'https://schema.org',
              '@type': 'TaxiService',
              name: siteName,
              description,
              url: canonicalUrl,
              areaServed: ['Nice', 'Monaco', 'Cannes', 'Antibes', 'Saint-Tropez', 'Saint-Jean-Cap-Ferrat'],
              serviceType: ['Transfert aeroport', 'Chauffeur prive', 'Transfert business', 'Transfert evenement'],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Trajets publies',
                itemListElement: pricingHubs.flatMap((hub) =>
                  hub.routes.slice(0, 5).map((route) => ({
                    '@type': 'Offer',
                    name: `${hub.city} vers ${route.destination}`,
                    priceCurrency: 'EUR',
                    lowPrice: route.eClass,
                    highPrice: route.sClass,
                  })),
                ),
              },
            },
          ]
        : [];

    const customSchemas = Array.isArray(schema) ? schema : schema ? [schema] : [];
    replaceJsonLd([...defaultLocalSchema, ...customSchemas]);
  }, [alternates, canonicalUrl, description, includeDefaultLocalSchema, locale, robots, schema, shareImageUrl, title, type]);

  return null;
}
