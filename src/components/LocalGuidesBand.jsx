import React from 'react';
import { ArrowRight, BookOpen, MapPin } from 'lucide-react';
import { SEO_LANDING_PAGES, TRAVEL_GUIDES } from '../data/seoData';

export function LocalGuidesBand({ onNavigatePath }) {
  return (
    <section
      aria-label="Regional Tour Hubs and Travel Guides"
      className="relative py-20 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white text-[#10243B] border-t border-[#092A4C]/10"
    >
      <div className="max-w-7xl mx-auto space-y-14">
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold">
                <MapPin className="w-4 h-4 text-[#FFC629]" />
                <span>Theni, Cumbum, Bodinayakanur, Periyakulam, Andipatti, Uthamapalayam, Chinnamanur &amp; Madurai</span>
              </div>
              <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-[#06172D] tracking-tight">
                Regional Circuits &amp; <span className="italic font-normal text-[#092A4C]">Specialties</span>
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#092A4C] font-bold">
              JOY HOLIDAYS – YOUR TRUSTED TRAVEL PARTNER IN THENI
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SEO_LANDING_PAGES.map((page) => (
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
                  <img
                    src={guide.image}
                    alt={`${guide.title} — Joy Holidays`}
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
