/**
 * Post-build script: generates static HTML files for each route with
 * correct meta tags, so social bots and non-JS crawlers get proper
 * title/description/OG data for every URL.
 *
 * Run after `vite build`:  node scripts/generate-meta-html.mjs
 * Or add to package.json:  "postbuild": "node scripts/generate-meta-html.mjs"
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_ORIGIN, SEO_LANDING_PAGES, TRAVEL_GUIDES } from '../src/data/seoData.js';
import { ALL_TOUR_CATEGORIES } from '../src/data/allTourCategories.js';
import { TOUR_PACKAGES } from '../src/data/packagesData.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(__dirname, '../dist');
const BASE_HTML = resolve(DIST, 'index.html');
const MEDIA_MANIFEST = JSON.parse(
  readFileSync(resolve(__dirname, '../src/data/mediaDimensions.generated.json'), 'utf8')
);
const HOME_LCP_IMAGE = '/media/gallery-6.jpg';

if (!existsSync(BASE_HTML)) {
  console.error('❌  dist/index.html not found. Run `npm run build` first.');
  process.exit(1);
}

const baseHtml = readFileSync(BASE_HTML, 'utf8');

function imagePreload(src, responsive = true) {
  const image = MEDIA_MANIFEST[src];
  if (!image) {
    return `<link rel="preload" as="image" href="${src}" fetchpriority="high" />`;
  }

  const fallback =
    image.variants.find((variant) => variant.width >= 800) ||
    image.variants[image.variants.length - 1];
  if (!responsive) {
    return `<link rel="preload" as="image" href="${fallback.url}" fetchpriority="high" />`;
  }

  const srcSet = image.variants
    .map((variant) => `${variant.url} ${variant.width}w`)
    .join(', ');

  return `<link rel="preload" as="image" href="${fallback.url}" imagesrcset="${srcSet}" imagesizes="100vw" fetchpriority="high" />`;
}

/** Escape special XML/HTML characters in meta content values */
function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Inject per-route meta tags into the base HTML.
 * Replaces the static homepage title/description/OG/canonical with route-specific values.
 */
function buildRouteHtml({
  title,
  description,
  canonicalPath,
  image,
  imageAlt,
  lcpImage = image || HOME_LCP_IMAGE,
}) {
  const url = `${SITE_ORIGIN}${canonicalPath}`;
  const resolvedImage = image
    ? image.startsWith('http')
      ? image
      : `${SITE_ORIGIN}${image}`
    : `${SITE_ORIGIN}/media/gallery-1.jpg`;
  const alt = imageAlt || `${title} — JOY Holidays Theni`;

  let html = baseHtml;
  html = html.replace('<!-- LCP_IMAGE_PRELOAD -->', lcpImage ? imagePreload(lcpImage) : '');

  // Title
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);

  // Description
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${esc(description)}" />`
  );

  // Canonical
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${esc(url)}" />`
  );

  // OG
  html = html.replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/,  `$1${esc(title)}$2`);
  html = html.replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/,  `$1${esc(description)}$2`);
  html = html.replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/,  `$1${esc(url)}$2`);
  html = html.replace(/(<meta\s+property="og:image"\s+content=")[^"]*(")/,  `$1${esc(resolvedImage)}$2`);
  html = html.replace(/(<meta\s+property="og:image:alt"\s+content=")[^"]*(")/,  `$1${esc(alt)}$2`);

  // Twitter
  html = html.replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/,  `$1${esc(title)}$2`);
  html = html.replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/,  `$1${esc(description)}$2`);
  html = html.replace(/(<meta\s+name="twitter:image"\s+content=")[^"]*(")/,  `$1${esc(resolvedImage)}$2`);
  html = html.replace(/(<meta\s+name="twitter:image:alt"\s+content=")[^"]*(")/,  `$1${esc(alt)}$2`);

  return html;
}

/** Write an HTML file at the given route path in dist */
function writeRouteHtml(routePath, html) {
  // /best-travel-agency-theni → dist/best-travel-agency-theni/index.html
  const dir = resolve(DIST, ...routePath.replace(/^\//, '').split('/'));
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, 'index.html'), html, 'utf8');
}

// ── Build route list ──────────────────────────────────────────────────────────

const routes = [
  // SEO landing pages
  ...SEO_LANDING_PAGES.map((p) => ({
    path: p.path,
    title: p.title,
    description: p.metaDescription,
    image: p.heroImage,
    imageAlt: `${p.h1} — JOY Holidays Theni`,
  })),

  // Tour category pages
  ...ALL_TOUR_CATEGORIES.map((c) => ({
    path: c.path,
    title: c.seoTitle,
    description: c.seoDescription,
    image: c.image,
    imageAlt: `${c.name} from Theni — JOY Holidays`,
  })),

  // Package detail pages
  ...TOUR_PACKAGES.map((p) => ({
    path: `/packages/${p.slug}`,
    title: `${p.title} | Joy Holidays Theni & Cumbum`,
    description: p.description,
    image: p.image,
    imageAlt: `${p.title} — JOY Holidays Tour Package`,
  })),

  // Travel guides hub
  {
    path: '/guides',
    title: 'Theni & Cumbum Travel Guides | Joy Holidays Blog & Route Tips',
    description:
      'Explore complete travel guides for Theni District, Cumbum, Kodaikanal, Vagamon, Munnar, Sabarimala, and school/family tours by Joy Holidays.',
    image: '/media/gallery-1.jpg',
    lcpImage: null,
    imageAlt: 'Travel Guides — JOY Holidays Theni',
  },

  // Travel guide articles
  ...TRAVEL_GUIDES.map((g) => ({
    path: `/guides/${g.slug}`,
    title: `${g.title} | Joy Holidays Theni & Cumbum`,
    description: g.excerpt,
    image: g.image,
    imageAlt: `${g.title} — JOY Holidays Travel Guide`,
  })),
];

let count = 0;
for (const route of routes) {
  const html = buildRouteHtml({
    title: route.title,
    description: route.description,
    canonicalPath: route.path,
    image: route.image,
    imageAlt: route.imageAlt,
    lcpImage: route.lcpImage,
  });
  writeRouteHtml(route.path, html);
  count++;
}

writeFileSync(
  BASE_HTML,
  baseHtml.replace('<!-- LCP_IMAGE_PRELOAD -->', imagePreload(HOME_LCP_IMAGE, false)),
  'utf8'
);

console.log(`✅  Generated ${count} static route HTML files in dist/ for SEO meta injection.`);
console.log(`    Social bots and non-JS crawlers will now receive correct meta tags per route.`);
