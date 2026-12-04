import React, { useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/joyData';
import { SEO_LANDING_PAGES, TRAVEL_GUIDES } from '../data/seoData';
import { MagneticButton } from './MotionPrimitives';
import { TripPlannerPanel } from './TripPlannerPanel';

export function SeoLandingView({ page, onNavigatePath }) {
  const [openFaq, setOpenFaq] = useState(0);

  const siblingPages = SEO_LANDING_PAGES.filter((p) => p.slug !== page.slug).slice(0, 6);
  const relatedGuides = TRAVEL_GUIDES.slice(0, 3);

  return (
    <div className="pt-28 pb-20 px-4 sm:px-8 lg:px-12 bg-white text-[#10243B] min-h-screen">
      <div className="max-w-6xl mx-auto space-y-14">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#10243B]/65">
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
          <span className="text-[#06172D] font-bold truncate">{page.h1}</span>
        </nav>

        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAF4FF] border border-[#092A4C]/15 text-[11px] uppercase tracking-[0.22em] text-[#092A4C] font-bold">
              <MapPin className="w-3.5 h-3.5 text-[#FFC629]" />
              <span>{page.locationBadge}</span>
            </div>

            <h1 className="font-editorial font-bold text-3xl sm:text-5xl text-[#06172D] tracking-tight leading-[1.08]">
              {page.h1}
            </h1>

            <p className="text-base sm:text-lg text-[#10243B]/80 leading-relaxed">{page.intro}</p>

            <div className="text-xs uppercase tracking-[0.22em] text-[#092A4C] font-bold">
              {BRAND.trustLine}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <MagneticButton
                href={buildWhatsAppUrl(
                  `Hello JOY HOLIDAYS! I am enquiring from your "${page.h1}" page. Please share details and availability.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-full bg-[#06172D] hover:bg-[#092A4C] text-[#FFC629] font-bold text-xs uppercase tracking-[0.16em] gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Plan Your Next Journey With Joy Holidays</span>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-[#092A4C]/15 aspect-[4/3] shadow-editorial">
              <ResponsiveImage
                src={page.heroImage}
                alt={page.heroImageAlt || `${page.h1} — ${BRAND.name} Theni, Tamil Nadu`}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {Array.isArray(page.sections) && page.sections.length > 0 && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {page.sections.map((sec) => (
              <article
                key={sec.heading}
                className="p-6 sm:p-7 rounded-3xl bg-white border border-[#092A4C]/12 shadow-sm space-y-2.5"
              >
                <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#06172D]">
                  {sec.heading}
                </h2>
                {sec.subheading && (
                  <h3 className="text-xs uppercase tracking-[0.18em] text-[#092A4C] font-bold">
                    {sec.subheading}
                  </h3>
                )}
                <p className="text-sm sm:text-base text-[#10243B]/80 leading-relaxed">{sec.body}</p>
              </article>
            ))}
          </section>
        )}

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#EAF4FF] border border-[#092A4C]/12 space-y-5">
            <h2 className="font-editorial text-2xl font-bold text-[#06172D] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#FFC629]" />
              <span>Why Book This Circuit With Joy Holidays</span>
            </h2>
            <ul className="space-y-3">
              {page.highlights.map((hl) => (
                <li key={hl} className="flex items-start gap-3 text-sm sm:text-base text-[#10243B]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-[#06172D] text-white space-y-5">
            <h2 className="font-editorial text-xl font-bold text-[#FFC629]">
              Pickup &amp; Local Service Areas
            </h2>
            <p className="text-xs sm:text-sm text-[#EAF4FF]/80">
              Coordinated pickups and custom charter departures available across:
            </p>
            <div className="flex flex-wrap gap-2">
              {page.localAreas.map((area) => (
                <span
                  key={area}
                  className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#EAF4FF]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="text-center space-y-1">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#06172D]">
              Request Custom Quote &amp; Availability
            </h2>
            <p className="text-xs sm:text-sm text-[#10243B]/70">
              Send your trip details directly to our Cumbum &amp; Theni WhatsApp booking desk.
            </p>
          </div>
          <TripPlannerPanel />
        </section>

        <section className="space-y-5">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#06172D]">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {page.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-[#EAF4FF]/55 border border-[#092A4C]/12 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-display font-bold text-base text-[#06172D]">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#092A4C] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-[#10243B]/85 leading-relaxed border-t border-[#092A4C]/10 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-[#092A4C]/12">
          <div className="space-y-3">
            <h2 className="font-editorial text-lg font-bold text-[#06172D]">
              {(page.internalLinks && page.internalLinks.length > 0)
                ? 'Related Travel Services & Pages'
                : 'Explore More Regional & Package Pages'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(page.internalLinks && page.internalLinks.length > 0
                ? page.internalLinks.map((lnk) => ({ slug: lnk.path, path: lnk.path, h1: lnk.label }))
                : siblingPages
              ).map((sp) => (
                <a
                  key={sp.slug}
                  href={sp.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(sp.path);
                  }}
                  className="p-3 rounded-xl bg-[#EAF4FF]/60 hover:bg-[#06172D] hover:text-white border border-[#092A4C]/12 text-xs text-[#06172D] font-semibold flex items-center justify-between gap-2 transition-colors"
                >
                  <span className="truncate">{sp.h1}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-editorial text-lg font-bold text-[#06172D]">
              Helpful Local Travel Guides
            </h2>
            <div className="space-y-2.5">
              {relatedGuides.map((g) => (
                <a
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(`/guides/${g.slug}`);
                  }}
                  className="p-3 rounded-xl bg-[#EAF4FF]/60 hover:bg-[#06172D] hover:text-white border border-[#092A4C]/12 text-xs text-[#06172D] font-semibold flex items-center justify-between gap-2 transition-colors"
                >
                  <span className="truncate">{g.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
