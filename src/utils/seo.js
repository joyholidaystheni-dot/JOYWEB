import { SITE_ORIGIN } from '../data/seoData';

const DEFAULT_SEO = {
  title: 'JOY Holidays | Best Travel Agency in Theni',
  description:
    'Looking for the best travel agency in Theni? Explore family tours, college IV trips, school tours, Sabarimala, domestic and international holiday packages with JOY Holidays.',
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

function removeMetaTag(attrName, attrValue) {
  const el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (el) el.remove();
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
 * Updates document title, meta description, canonical, Open Graph, Twitter Card,
 * BreadcrumbList, FAQPage, Service, Article, and VideoObject schema.
 *
 * @param {object} options
 * @param {string}  options.title
 * @param {string}  options.description
 * @param {string}  options.path
 * @param {string}  options.image
 * @param {string}  [options.imageAlt]
 * @param {Array}   [options.breadcrumbs]
 * @param {Array}   [options.faqs]
 * @param {object}  [options.service]
 * @param {object}  [options.article]        — pass for travel guide pages
 * @param {object}  [options.video]
 */
export function applyRouteSeo({
  title = DEFAULT_SEO.title,
  description = DEFAULT_SEO.description,
  path = DEFAULT_SEO.path,
  image = DEFAULT_SEO.image,
  imageAlt = 'JOY Holidays — Best Travel Agency in Theni, Tamil Nadu',
  breadcrumbs = [],
  faqs = [],
  service = null,
  article = null,
  video = null,
} = {}) {
  const canonicalUrl = `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
  const resolvedImage = image && image.startsWith('http') ? image : `${SITE_ORIGIN}${image || '/media/gallery-1.jpg'}`;

  // ── Core ────────────────────────────────────────────────────────────────
  document.title = title;
  upsertMetaTag('name', 'description', description);
  upsertCanonical(canonicalUrl);
  upsertMetaTag('name', 'robots', 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');

  // ── Open Graph ──────────────────────────────────────────────────────────
  upsertMetaTag('property', 'og:type', article ? 'article' : 'website');
  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:image', resolvedImage);
  upsertMetaTag('property', 'og:image:alt', imageAlt);
  upsertMetaTag('property', 'og:image:width', '1200');
  upsertMetaTag('property', 'og:image:height', '630');
  upsertMetaTag('property', 'og:site_name', 'JOY HOLIDAYS');
  upsertMetaTag('property', 'og:locale', 'en_IN');

  // article-specific OG
  if (article) {
    upsertMetaTag('property', 'article:publisher', 'https://www.facebook.com/joyholidaystheni');
    if (article.publishedTime) upsertMetaTag('property', 'article:published_time', article.publishedTime);
    if (article.modifiedTime) upsertMetaTag('property', 'article:modified_time', article.modifiedTime);
    if (article.section) upsertMetaTag('property', 'article:section', article.section);
    if (article.tags) {
      article.tags.forEach((tag, i) => {
        // create individual tag metas - use a unique approach
        let el = document.head.querySelector(`meta[property="article:tag"][data-idx="${i}"]`);
        if (!el) {
          el = document.createElement('meta');
          el.setAttribute('property', 'article:tag');
          el.setAttribute('data-idx', i);
          document.head.appendChild(el);
        }
        el.setAttribute('content', tag);
      });
    }
  } else {
    removeMetaTag('property', 'article:publisher');
    removeMetaTag('property', 'article:published_time');
    removeMetaTag('property', 'article:modified_time');
    removeMetaTag('property', 'article:section');
    // remove article tag metas
    document.head.querySelectorAll('meta[property="article:tag"]').forEach((el) => el.remove());
  }

  // ── Twitter Card ────────────────────────────────────────────────────────
  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:site', '@joyholidaystheni');
  upsertMetaTag('name', 'twitter:creator', '@joyholidaystheni');
  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);
  upsertMetaTag('name', 'twitter:image', resolvedImage);
  upsertMetaTag('name', 'twitter:image:alt', imageAlt);

  // ── Structured Data: BreadcrumbList ─────────────────────────────────────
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

  // ── Structured Data: FAQPage ─────────────────────────────────────────────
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

  // ── Structured Data: Service ─────────────────────────────────────────────
  if (service) {
    upsertDynamicJsonLd('joy-service-schema', {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.name,
      serviceType: service.serviceType || service.name,
      description: service.description || description,
      url: canonicalUrl,
      image: resolvedImage,
      provider: {
        '@type': 'TravelAgency',
        '@id': `${SITE_ORIGIN}/#travelagency`,
        name: 'JOY HOLIDAYS',
        telephone: '+91-85260-61799',
        email: 'joyholidaystheni@gmail.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Cumbum',
          addressLocality: 'Theni District',
          addressRegion: 'TN',
          postalCode: '625516',
          addressCountry: 'IN',
        },
      },
      areaServed: service.areaServed || ['Theni', 'Cumbum', 'Tamil Nadu', 'South India'],
    });
  } else {
    upsertDynamicJsonLd('joy-service-schema', null);
  }

  // ── Structured Data: Article (Travel Guides) ─────────────────────────────
  if (article) {
    upsertDynamicJsonLd('joy-article-schema', {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description: description,
      image: resolvedImage,
      url: canonicalUrl,
      datePublished: article.publishedTime || '2026-01-01T00:00:00+05:30',
      dateModified: article.modifiedTime || article.publishedTime || '2026-12-02T00:00:00+05:30',
      author: {
        '@type': 'Organization',
        '@id': `${SITE_ORIGIN}/#organization`,
        name: 'JOY HOLIDAYS',
      },
      publisher: {
        '@type': 'Organization',
        '@id': `${SITE_ORIGIN}/#organization`,
        name: 'JOY HOLIDAYS',
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_ORIGIN}/joy-logo.jpg`,
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      about: {
        '@id': `${SITE_ORIGIN}/#travelagency`,
      },
      keywords: article.keywords || 'Joy Holidays, travel agency Theni, tour packages Theni',
      articleSection: article.section || 'Travel Guide',
      inLanguage: 'en-IN',
    });
  } else {
    upsertDynamicJsonLd('joy-article-schema', null);
  }

  // ── Structured Data: VideoObject ─────────────────────────────────────────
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
 * Track a GA4 event safely (no-op if GA4 is not initialized).
 * @param {string} eventName
 * @param {object} [params]
 */
export function trackEvent(eventName, params = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  } catch (_) {
    // silent fail — never break UX for analytics
  }
}

/**
 * Initializes Google Analytics 4 only if VITE_GA4_MEASUREMENT_ID is explicitly provided in environment.
 * Sets up automatic tracking for WhatsApp clicks, phone clicks, and page views.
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
  window.gtag('config', measurementId, {
    send_page_view: true,
    anonymize_ip: true,
  });

  // Auto-track WhatsApp and phone clicks
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.includes('wa.me') || href.includes('whatsapp')) {
      trackEvent('whatsapp_click', { event_category: 'engagement', event_label: document.title });
    } else if (href.startsWith('tel:')) {
      trackEvent('phone_click', { event_category: 'engagement', event_label: href });
    }
  });
}
