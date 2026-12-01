import { SITE_ORIGIN } from '../data/seoData';

const DEFAULT_SEO = {
  title: 'Joy Holidays Theni | Family Tours, College IV & Holiday Packages',
  description:
    'Discover JOY HOLIDAYS in Theni for family holidays, honeymoon trips, college IV tours, school excursions, group travel, domestic and international tour packages. Every Journey Begins With Joy.',
  path: '/',
  image: `${SITE_ORIGIN}/media/gallery-1.jpg`,
};

function upsertMetaTag(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function upsertDynamicJsonLd(id, payload) {
  let script = document.getElementById(id);
  if (!payload) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  // Safe textContent assignment (never innerHTML)
  script.textContent = JSON.stringify(payload);
}

/**
 * Updates document title, meta description, canonical, Open Graph, BreadcrumbList, FAQPage, Service, and VideoObject schema.
 */
export function applyRouteSeo({
  title = DEFAULT_SEO.title,
  description = DEFAULT_SEO.description,
  path = DEFAULT_SEO.path,
  image = DEFAULT_SEO.image,
  breadcrumbs = [],
  faqs = [],
  service = null,
  video = null,
} = {}) {
  const canonicalUrl = `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
  const resolvedImage = image.startsWith('http') ? image : `${SITE_ORIGIN}${image}`;

  document.title = title;
  upsertMetaTag('name', 'description', description);
  upsertCanonical(canonicalUrl);

  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:image', resolvedImage);

  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);
  upsertMetaTag('name', 'twitter:image', resolvedImage);

  if (breadcrumbs.length > 0) {
    upsertDynamicJsonLd('joy-breadcrumb-schema', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: `${SITE_ORIGIN}${crumb.path}`,
      })),
    });
  } else {
    upsertDynamicJsonLd('joy-breadcrumb-schema', null);
  }

  if (faqs.length > 0) {
    upsertDynamicJsonLd('joy-faq-schema', {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  } else {
    upsertDynamicJsonLd('joy-faq-schema', null);
  }

  if (service) {
    upsertDynamicJsonLd('joy-service-schema', {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.name,
      serviceType: service.serviceType || service.name,
      description: service.description || description,
      url: canonicalUrl,
      provider: {
        '@type': 'TravelAgency',
        '@id': `${SITE_ORIGIN}/#travelagency`,
        name: 'JOY HOLIDAYS',
        telephone: '+91-85260-61799',
        email: 'joyholidaystheni@gmail.com',
      },
      areaServed: service.areaServed || ['Theni', 'Cumbum', 'Tamil Nadu', 'South India'],
    });
  } else {
    upsertDynamicJsonLd('joy-service-schema', null);
  }

  if (video) {
    upsertDynamicJsonLd('joy-video-schema', {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: video.name,
      description: video.description || description,
      thumbnailUrl: video.thumbnailUrl || resolvedImage,
      contentUrl: video.contentUrl,
      uploadDate: video.uploadDate || '2026-01-01T00:00:00+05:30',
      publisher: {
        '@id': `${SITE_ORIGIN}/#organization`,
      },
    });
  } else {
    upsertDynamicJsonLd('joy-video-schema', null);
  }
}

/**
 * Initializes Google Analytics 4 only if VITE_GA4_MEASUREMENT_ID is explicitly provided in environment.
 */
export function initGA4IfConfigured() {
  const measurementId = import.meta.env.VITE_GA4_MEASUREMENT_ID;
  if (!measurementId || !/^G-[A-Z0-9]+$/i.test(measurementId)) return;
  if (document.getElementById('joy-ga4-script')) return;

  const script = document.createElement('script');
  script.id = 'joy-ga4-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);
}
