import React from 'react';
import { ResponsiveImage } from './ResponsiveImage';
import { ArrowRight, BookOpen, Compass, MapPin, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/joyData';
import { CORE_SEO_PAGES, SEO_LANDING_PAGES, TRAVEL_GUIDES } from '../data/seoData';

export function LocalGuidesBand({ onNavigatePath }) {
  const regionalPages = SEO_LANDING_PAGES.filter(
    (p) => !CORE_SEO_PAGES.some((c) => c.slug === p.slug)
  );

  return (
    <section
      aria-label="Travel Services in Theni, Regional Hubs and Travel Guides"
      className="relative py-20 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white text-[#10243B] border-t border-[#092A4C]/10"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Core Travel Services & Bus Rentals Directory (Theni & Cumbum) */}
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold">
                <Compass className="w-4 h-4 text-[#FFC629]" />
                <span>JOY Holidays • Theni &amp; Cumbum Travel Services</span>
              </div>
              <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-[#06172D] tracking-tight">
                Complete Travel Agency &amp;{' '}
                <span className="italic font-normal text-[#092A4C]">Bus Rentals in Theni</span>
              </h2>
              <p className="text-sm sm:text-base text-[#10243B]/80 leading-relaxed">
                Explore tourist bus rentals, domestic and international tour packages, college IV and industrial visits, school educational tours, family and group holidays, corporate travel, party and DJ buses, jeep safari adventure trips, and direct service coverage across Cumbum, Bodinayakanur, Periyakulam, Andipatti, Uthamapalayam, Chinnamanur, and Madurai.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                `Hello ${BRAND.name}! I would like to enquire about tour packages or bus rental in Theni / Cumbum.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#06172D] hover:bg-[#092A4C] text-[#FFC629] font-bold text-xs uppercase tracking-[0.16em] shrink-0 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORE_SEO_PAGES.map((page) => (
              <a
                key={page.slug}
                href={page.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath(page.path);
                }}
                className="group rounded-2xl overflow-hidden bg-[#EAF4FF]/45 hover:bg-[#06172D] border border-[#092A4C]/12 transition-all flex items-center gap-4 p-3.5"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#06172D] shrink-0">
                  <ResponsiveImage
                    src={page.heroImage}
                    alt={page.heroImageAlt || `${page.h1} — JOY Holidays Theni`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="text-[10px] uppercase tracking-widest text-[#092A4C] group-hover:text-[#FFC629] font-bold truncate">
                    {page.locationBadge}
                  </div>
                  <h3 className="font-editorial font-bold text-base text-[#06172D] group-hover:text-white leading-snug line-clamp-2">
                    {page.h1}
                  </h3>
                  <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#092A4C] group-hover:text-[#FFC629]">
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold">
                <MapPin className="w-4 h-4 text-[#FFC629]" />
                <span>Theni, Cumbum, Bodinayakanur, Periyakulam, Andipatti, Uthamapalayam, Chinnamanur &amp; Madurai</span>
              </div>
              <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-[#06172D] tracking-tight">
                Regional Circuits &amp; <span className="italic font-normal text-[#092A4C]">Local Pickups</span>
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#092A4C] font-bold">
              JOY HOLIDAYS – YOUR TRUSTED TRAVEL PARTNER IN THENI
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {regionalPages.map((page) => (
              <a
                key={page.slug}
                href={page.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath(page.path);
                }}
                className="group p-4 rounded-2xl bg-[#EAF4FF]/60 hover:bg-[#06172D] border border-[#092A4C]/12 transition-all flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-widest text-[#092A4C] group-hover:text-[#FFC629] font-bold truncate">
                    {page.locationBadge}
                  </div>
                  <div className="text-sm font-bold text-[#06172D] group-hover:text-white truncate mt-0.5">
                    {page.h1}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#092A4C] group-hover:text-[#FFC629] shrink-0 transition-colors" />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold">
                <BookOpen className="w-4 h-4 text-[#FFC629]" />
                <span>Local Travel Guides</span>
              </div>
              <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#06172D]">
                Plan Smarter From Theni &amp; Cumbum
              </h2>
            </div>
            <a
              href="/guides"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath('/guides');
              }}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#06172D] hover:text-[#092A4C] font-bold underline"
            >
              <span>View All 10 Guides</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {TRAVEL_GUIDES.slice(0, 5).map((guide) => (
              <a
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath(`/guides/${guide.slug}`);
                }}
                className="group rounded-2xl overflow-hidden bg-white border border-[#092A4C]/12 shadow-sm hover:shadow-editorial transition-all flex flex-col"
              >
                <div className="h-32 overflow-hidden bg-[#06172D]">
                  <ResponsiveImage
                    src={guide.image}
                    alt={`${guide.title} — JOY Holidays Theni`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
                  <div className="text-[10px] uppercase tracking-wider text-[#092A4C] font-bold">
                    {guide.category}
                  </div>
                  <div className="font-editorial font-bold text-sm text-[#06172D] leading-snug">
                    {guide.title}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
