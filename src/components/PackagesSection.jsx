import React, { useEffect, useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage';
import { ArrowRight, Clock, MessageCircle, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/joyData';
import { PACKAGE_CATEGORIES, TOUR_PACKAGES } from '../data/packagesData';
import { MagneticButton, PerspectiveTiltCard } from './MotionPrimitives';

export function PackagesSection({
  activeCategory = 'All Packages',
  onOpenPackageDetail,
}) {
  const [selectedCat, setSelectedCat] = useState(activeCategory);

  useEffect(() => {
    if (activeCategory) setSelectedCat(activeCategory);
  }, [activeCategory]);

  const filteredPackages =
    selectedCat === 'All Packages'
      ? TOUR_PACKAGES
      : TOUR_PACKAGES.filter((pkg) => pkg.category === selectedCat);

  return (
    <section
      id="packages"
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-white text-[#10243B]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold">
              <Sparkles className="w-4 h-4 text-[#FFC629]" />
              <span>10 Tailored Package Categories</span>
            </div>
            <h2 className="font-editorial font-bold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-[#06172D]">
              Curated Tour <span className="italic font-normal text-[#092A4C]">Packages</span>
            </h2>
            <p className="text-sm sm:text-base text-[#10243B]/75 leading-relaxed">
              Every package is customized around your group size, pickup location, and travel dates.
              Click any package to view full day-wise itineraries and inclusions.
            </p>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {PACKAGE_CATEGORIES.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.12em] transition-all border ${
                  active
                    ? 'bg-[#06172D] text-[#FFC629] border-[#06172D] shadow-md'
                    : 'bg-[#EAF4FF] text-[#092A4C] border-[#092A4C]/10 hover:border-[#092A4C]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Package Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredPackages.map((pkg) => (
            <PerspectiveTiltCard key={pkg.id} maxTilt={4}>
              <article className="group h-full rounded-[2rem] overflow-hidden bg-white border border-[#092A4C]/12 shadow-editorial hover:border-[#092A4C]/40 transition-all flex flex-col justify-between">
                <div>
                  <div className="relative h-60 overflow-hidden bg-[#06172D]">
                    <ResponsiveImage
                      src={pkg.image}
                      alt={`${pkg.title} — Joy Holidays`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06172D]/80 group-hover:from-[#06172D]/95 via-transparent to-transparent transition-colors duration-300" />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-white/95 text-[#06172D] text-[10px] uppercase tracking-[0.16em] font-bold">
                        {pkg.category}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#06172D]/85 text-[#FFC629] text-[10px] uppercase tracking-[0.14em] font-bold inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{pkg.duration}</span>
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 text-xs font-bold uppercase tracking-[0.18em] text-[#FFC629]">
                      {pkg.priceLabel}
                    </div>
                  </div>

                  <div className="p-6 space-y-2.5">
                    <h3 className="font-editorial font-bold text-2xl text-[#06172D] leading-snug transition-transform duration-300 group-hover:-translate-y-1">
                      {pkg.title}
                    </h3>
                    <p className="text-sm text-[#10243B]/75 leading-relaxed line-clamp-3">
                      {pkg.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#092A4C]/10 flex items-center gap-3">
                  <MagneticButton
                    onClick={() => onOpenPackageDetail?.(pkg.slug)}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#06172D] hover:bg-[#092A4C] text-[#FFC629] font-bold text-[11px] uppercase tracking-[0.15em] gap-1.5"
                  >
                    <span>Explore Package</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </MagneticButton>

                  <a
                    href={buildWhatsAppUrl(
                      `Hello JOY HOLIDAYS! I'd like to enquire about "${pkg.title}" (${pkg.duration}) departing from Cumbum/Theni.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] uppercase tracking-[0.14em] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            </PerspectiveTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
