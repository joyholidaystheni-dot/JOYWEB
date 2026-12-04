import React from 'react';
import { ArrowRight, Compass, MessageCircle } from 'lucide-react';
import { ALL_TOUR_CATEGORIES } from '../data/allTourCategories';
import { BRAND, buildWhatsAppUrl } from '../data/joyData';

export function TourCategoriesBand({ onNavigatePath }) {
  return (
    <section
      id="tour-categories"
      aria-label="All 20 Tour Categories by Joy Holidays Theni"
      className="relative py-20 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#EAF4FF]/55 text-[#10243B] border-t border-[#092A4C]/10"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold">
              <Compass className="w-4 h-4 text-[#FFC629]" />
              <span>All-In-One Travel Directory • {BRAND.location}</span>
            </div>
            <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-[#06172D] tracking-tight leading-tight">
              20 Specialized <span className="italic font-normal text-[#092A4C]">Tour Categories</span>
            </h2>
            <p className="text-sm sm:text-base text-[#10243B]/80 leading-relaxed">
              From family vacations and college IV tours to Kerala backwaters, Sabarimala yatras, corporate retreats, and international getaways—explore every dedicated tour circuit from Theni District.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              `Hello ${BRAND.name}! I would like guidance choosing the right tour category from Theni / Cumbum.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#06172D] hover:bg-[#092A4C] text-[#FFC629] font-bold text-xs uppercase tracking-[0.16em] shrink-0 transition-all shadow-md"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Custom Tour Enquiry</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ALL_TOUR_CATEGORIES.map((category) => (
            <article
              key={category.slug}
              className="group rounded-2xl bg-white border border-[#092A4C]/12 shadow-sm hover:shadow-editorial hover:border-[#092A4C]/30 transition-all flex flex-col justify-between p-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#092A4C] font-bold">
                    {category.shortTag}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#FFC629] shrink-0" />
                </div>

                <h3 className="font-editorial font-bold text-xl text-[#06172D] leading-snug">
                  <a
                    href={category.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePath(category.path);
                    }}
                    className="hover:text-[#092A4C] transition-colors"
                  >
                    {category.name}
                  </a>
                </h3>

                <p className="text-xs sm:text-sm text-[#10243B]/75 leading-relaxed line-clamp-3">
                  {category.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {category.destinations.slice(0, 3).map((dest) => (
                    <span
                      key={dest}
                      className="px-2.5 py-0.5 rounded-full bg-[#EAF4FF] text-[#092A4C] text-[10px] font-semibold"
                    >
                      {dest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-[#092A4C]/10 flex items-center justify-between gap-2">
                <a
                  href={category.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(category.path);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#06172D] hover:text-[#092A4C]"
                >
                  <span>Explore Category</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <a
                  href={buildWhatsAppUrl(
                    `Hello ${BRAND.name}! I am interested in "${category.name}". Please share options from Theni / Cumbum.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${category.name} on WhatsApp`}
                  className="p-2 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-500 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
