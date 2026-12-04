import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_ORIGIN, SEO_LANDING_PAGES, TRAVEL_GUIDES } from '../src/data/seoData.js';
import { ALL_TOUR_CATEGORIES } from '../src/data/allTourCategories.js';
import { TOUR_PACKAGES } from '../src/data/packagesData.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = resolve(__dirname, '../public/sitemap.xml');
const TODAY = new Date().toISOString().slice(0, 10);

function escapeXml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

const entries = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  ...ALL_TOUR_CATEGORIES.map((cat) => ({
    path: cat.path,
    changefreq: 'weekly',
    priority: '0.9',
  })),
  ...SEO_LANDING_PAGES.map((page) => ({
    path: page.path,
    changefreq: 'weekly',
    priority: '0.9',
  })),
  ...TOUR_PACKAGES.map((pkg) => ({
    path: `/packages/${pkg.slug}`,
    changefreq: 'weekly',
    priority: '0.85',
  })),
  { path: '/guides', changefreq: 'weekly', priority: '0.8' },
  ...TRAVEL_GUIDES.map((guide) => ({
    path: `/guides/${guide.slug}`,
    changefreq: 'monthly',
    priority: '0.75',
  })),
];

const seen = new Set();
const uniqueEntries = entries.filter((entry) => {
  if (seen.has(entry.path)) return false;
  seen.add(entry.path);
  return true;
});

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniqueEntries.map(
    ({ path, changefreq, priority }) => `  <url>
    <loc>${escapeXml(`${SITE_ORIGIN}${path}`)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  ),
  '</urlset>',
  '',
].join('\n');

writeFileSync(OUTPUT_PATH, xml, 'utf8');
console.log(`Generated ${OUTPUT_PATH} with ${uniqueEntries.length} URLs for ${SITE_ORIGIN}.`);
