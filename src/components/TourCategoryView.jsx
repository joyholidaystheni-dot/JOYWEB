import React, { useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Compass,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { ALL_TOUR_CATEGORIES } from '../data/allTourCategories';
import { BRAND, buildWhatsAppUrl } from '../data/joyData';
import { SEO_LANDING_PAGES } from '../data/seoData';
import { MagneticButton } from './MotionPrimitives';
import { TripPlannerPanel } from './TripPlannerPanel';

export function TourCategoryView({ category, onNavigatePath }) {
  const [openFaq, setOpenFaq] = useState(0);

  const siblingCategories = ALL_TOUR_CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 6);
  const regionalHubs = SEO_LANDING_PAGES.slice(0, 6);

  return (
    <div className="pt-28 pb-20 px-4 sm:px-8 lg:px-12 bg-white text-[#10243B] min-h-screen">
      <div className="max-w-6xl mx-auto space-y-14">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#10243B]/65 flex-wrap">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/');
            }}
            className="hover:text-[#06172D] font-semibold inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </a>
          <span>/</span>
          <span className="text-[#092A4C]">Tour Categories</span>
          <span>/</span>
          <span className="text-[#06172D] font-bold truncate">{category.name}</span>
        </nav>

        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAF4FF] border border-[#092A4C]/15 text-[11px] uppercase tracking-[0.22em] text-[#092A4C] font-bold">
              <Compass className="w-3.5 h-3.5 text-[#FFC629]" />
              <span>{category.shortTag}</span>
            </div>

            <h1 className="font-editorial font-bold text-3xl sm:text-5xl text-[#06172D] tracking-tight leading-[1.08]">
              {category.name}
            </h1>

            <p className="text-base sm:text-lg text-[#10243B]/80 leading-relaxed">{category.summary}</p>

            <div className="flex flex-wrap gap-2">
              {category.destinations.map((dest) => (
                <span
                  key={dest}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF4FF] border border-[#092A4C]/15 text-xs font-semibold text-[#06172D]"
                >
                  <MapPin className="w-3 h-3 text-[#FFC629]" />
                  {dest}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <MagneticButton
                href={buildWhatsAppUrl(
                  `Hello ${BRAND.name}! I am looking for "${category.name}" departing from Theni / Cumbum. Please share custom itinerary options.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-full bg-[#06172D] hover:bg-[#092A4C] text-[#FFC629] font-bold text-xs uppercase tracking-[0.16em] gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-[#092A4C]/15 aspect-[4/3] shadow-editorial bg-[#06172D]">
              <ResponsiveImage
                src={category.image}
                alt={`${category.name} organized by ${BRAND.name} in Theni & Cumbum`}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#EAF4FF] border border-[#092A4C]/12 space-y-6">
            <div className="space-y-3">
              <h2 className="font-editorial text-2xl font-bold text-[#06172D] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FFC629]" />
                <span>Sample Route Flow &amp; Highlights</span>
              </h2>
              <ul className="space-y-3">
                {category.itinerarySample.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-sm sm:text-base text-[#10243B]">
                    <span className="w-6 h-6 rounded-full bg-[#06172D] text-[#FFC629] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#092A4C]/10 space-y-3">
              <h3 className="text-xs uppercase tracking-[0.22em] text-[#092A4C] font-bold">
                Typical Package Support &amp; Inclusions
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {category.inclusions.map((inc) => (
                  <li key={inc} className="flex items-center gap-2 text-sm text-[#06172D] font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#092A4C]/10 flex flex-wrap gap-2">
              {regionalHubs.map((hub) => (
                <a
                  key={hub.slug}
                  href={hub.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(hub.path);
                  }}
                  className="px-3.5 py-2 rounded-full bg-white hover:bg-[#06172D] hover:text-white border border-[#092A4C]/15 text-xs font-semibold transition-all"
                >
                  {hub.h1}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5" id="trip-planner">
            <TripPlannerPanel
              initialDestination={category.destinations[0] || ''}
              initialCategory={category.name}
            />
          </div>
        </section>

        {category.faqs && category.faqs.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#06172D]">
              Frequently Asked Questions — {category.name}
            </h2>
            <div className="space-y-3">
              {category.faqs.map((item, idx) => (
                <div key={item.q} className="rounded-2xl border border-[#092A4C]/12 bg-[#EAF4FF]/45 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm sm:text-base text-[#06172D]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-4 text-sm text-[#10243B]/80 leading-relaxed">{item.a}</div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-5 pt-4 border-t border-[#092A4C]/10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-editorial text-2xl font-bold text-[#06172D]">
              Explore More Joy Holidays Tour Categories
            </h2>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath('/');
              }}
              className="text-xs font-bold uppercase tracking-[0.16em] text-[#092A4C] hover:underline"
            >
              Back to All 20 Categories
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {siblingCategories.map((sib) => (
              <a
                key={sib.slug}
                href={sib.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath(sib.path);
                }}
                className="p-4 rounded-2xl bg-[#EAF4FF]/55 hover:bg-[#06172D] border border-[#092A4C]/12 transition-all flex items-center justify-between gap-3 group"
              >
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-widest text-[#092A4C] group-hover:text-[#FFC629] font-bold truncate">
                    {sib.shortTag}
                  </div>
                  <div className="text-sm font-bold text-[#06172D] group-hover:text-white truncate mt-0.5">
                    {sib.name}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#092A4C] group-hover:text-[#FFC629] shrink-0" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
