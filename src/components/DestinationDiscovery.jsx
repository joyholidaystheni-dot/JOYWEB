import React, { useEffect, useRef, useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MapPin,
  Mountain,
  Sparkles,
  X,
} from 'lucide-react';
import { DESTINATIONS, buildWhatsAppUrl } from '../data/joyData';
import { MagneticButton, PerspectiveTiltCard } from './MotionPrimitives';

export function DestinationDiscovery({ onSelectDestination }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const stRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [expandedDest, setExpandedDest] = useState(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    let cancelled = false;
    let initializing = false;
    let mediaContext;
    let animationContext;

    const initializeAnimations = async () => {
      if (!desktopQuery.matches || initializing || mediaContext) return;
      initializing = true;
      let modules;
      try {
        modules = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      } finally {
        initializing = false;
      }

      const [{ default: gsap }, { ScrollTrigger }] = modules;
      if (cancelled || !desktopQuery.matches) return;

      gsap.registerPlugin(ScrollTrigger);
      mediaContext = gsap.matchMedia();
      animationContext = gsap.context(() => {
        mediaContext.add('(min-width: 1024px)', () => {
          const track = trackRef.current;
          const section = sectionRef.current;
          if (!track || !section) return;

          const getScrollDistance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth + 120);

          const tween = gsap.to(track, {
            x: () => -getScrollDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              pin: true,
              scrub: 0.85,
              start: 'top top',
              end: () => `+=${getScrollDistance()}`,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                setScrollPct(p * 100);
                const idx = Math.min(
                  DESTINATIONS.length - 1,
                  Math.max(0, Math.round(p * (DESTINATIONS.length - 1)))
                );
                setActiveIndex(idx);
              },
            },
          });

          stRef.current = tween.scrollTrigger;
        });
      }, sectionRef);
    };

    const handleViewportChange = () => {
      if (desktopQuery.matches) {
        initializeAnimations();
        return;
      }

      stRef.current = null;
      mediaContext?.revert();
      animationContext?.revert();
      mediaContext = undefined;
      animationContext = undefined;
    };

    desktopQuery.addEventListener('change', handleViewportChange);
    initializeAnimations();
    return () => {
      cancelled = true;
      desktopQuery.removeEventListener('change', handleViewportChange);
      stRef.current = null;
      mediaContext?.revert();
      animationContext?.revert();
    };
  }, []);

  // Desktop arrow click scrubs smoothly along the pinned ScrollTrigger; Mobile uses native horizontal scroll
  const stepToIndex = (targetIdx) => {
    const clamped = Math.max(0, Math.min(DESTINATIONS.length - 1, targetIdx));
    if (window.innerWidth >= 1024 && stRef.current) {
      const st = stRef.current;
      const ratio = clamped / (DESTINATIONS.length - 1);
      const targetY = st.start + ratio * (st.end - st.start);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else if (trackRef.current) {
      const cardW = 300;
      trackRef.current.scrollTo({ left: clamped * cardW, behavior: 'smooth' });
      setActiveIndex(clamped);
    }
  };

  const handleMobileScroll = () => {
    if (window.innerWidth >= 1024 || !trackRef.current) return;
    const el = trackRef.current;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    const p = el.scrollLeft / maxScroll;
    setScrollPct(p * 100);
    setActiveIndex(
      Math.min(DESTINATIONS.length - 1, Math.max(0, Math.round(p * (DESTINATIONS.length - 1))))
    );
  };

  return (
    <section
      id="destinations"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between py-20 sm:py-24 bg-[#06172D] text-white overflow-hidden"
    >
      {/* Top Editorial Header */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="text-[11px] uppercase tracking-[0.26em] text-[#FFC629] font-bold">
            DESTINATIONS • {DESTINATIONS.length} ESCAPES
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white">
            Where will{' '}
            <span className="font-editorial italic font-semibold text-[#FFC629]">
              joy take you?
            </span>
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => stepToIndex(activeIndex - 1)}
            aria-label="Previous destination"
            className="w-11 h-11 rounded-full bg-white/8 hover:bg-[#FFC629] hover:text-[#06172D] border border-white/15 flex items-center justify-center text-white transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => stepToIndex(activeIndex + 1)}
            aria-label="Next destination"
            className="w-11 h-11 rounded-full bg-white/8 hover:bg-[#FFC629] hover:text-[#06172D] border border-white/15 flex items-center justify-center text-white transition-all"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Card Track (GSAP Pinned on Desktop, Native Touch Swipe on Mobile) */}
      <div className="w-full overflow-x-auto snap-x snap-mandatory lg:snap-none lg:overflow-visible py-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div
          ref={trackRef}
          onScroll={handleMobileScroll}
          className="flex gap-6 px-4 sm:px-8 lg:px-14 w-max will-change-transform"
        >
          {DESTINATIONS.map((dest, idx) => {
            const isActive = idx === activeIndex;
            const isSabarimala = dest.id === 'sabarimala';
            const stateLabel = dest.region.split(',').pop()?.trim() || dest.region;

            return (
              <div
                key={dest.id}
                className="snap-start shrink-0 w-[78vw] sm:w-[320px] lg:w-[350px]"
              >
                <PerspectiveTiltCard maxTilt={4}>
                  <article
                    onClick={() => setExpandedDest(dest)}
                    data-cursor="VIEW"
                    className={`group relative h-[430px] sm:h-[470px] rounded-[1.75rem] overflow-hidden border transition-all duration-500 cursor-pointer ${
                      isSabarimala ? 'bg-[#1a140d]' : 'bg-[#092A4C]'
                    } ${
                      isActive
                        ? 'lg:scale-100 lg:opacity-100 border-[#FFC629]/70 shadow-[0_24px_60px_rgba(0,0,0,0.65)]'
                        : 'lg:scale-[0.92] lg:opacity-70 border-white/12 hover:opacity-100 hover:border-white/30'
                    }`}
                  >
                    <ResponsiveImage
                      src={dest.image}
                      alt={`${dest.name} — ${dest.tag}`}
                      loading="lazy"
                      sizes="(max-width: 640px) 78vw, (max-width: 1024px) 320px, 350px"
                      draggable={false}
                      className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                        isSabarimala ? 'sepia-[0.28] brightness-90 contrast-105' : ''
                      }`}
                    />
                    <div
                      className={`absolute inset-0 ${
                        isSabarimala
                          ? 'bg-gradient-to-t from-[#140e07] via-[#1a140d]/35 to-[#140e07]/45'
                          : 'bg-gradient-to-t from-[#06172D] via-[#06172D]/25 to-[#06172D]/35'
                      }`}
                    />

                    {/* Top Index + Region Pill */}
                    <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-white/80 font-semibold">
                        {String(idx + 1).padStart(2, '0')} / {String(DESTINATIONS.length).padStart(2, '0')}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md border text-[11px] font-medium ${
                          isSabarimala
                            ? 'bg-[#2a1f14]/85 border-amber-400/35 text-amber-200'
                            : 'bg-[#06172D]/70 border-white/15 text-white'
                        }`}
                      >
                        <MapPin className="w-3 h-3 text-[#FFC629]" />
                        <span>{isSabarimala ? 'Sacred Pilgrimage' : stateLabel}</span>
                      </span>
                    </div>

                    {/* Bottom Card Copy & Enquire Pill */}
                    <div className="absolute bottom-0 inset-x-0 p-6 space-y-2">
                      <div className="text-[10px] uppercase tracking-[0.22em] text-[#FFC629] font-bold">
                        {dest.tag}
                      </div>
                      <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-white transition-transform duration-300 group-hover:-translate-y-1">
                        {dest.name}
                      </h3>
                      <p className="font-editorial italic text-xs sm:text-sm text-[#EAF4FF]/85 line-clamp-2">
                        {dest.description}
                      </p>

                      <div className="pt-2">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#06172D] group-hover:bg-[#FFC629] font-bold text-[11px] uppercase tracking-[0.14em] transition-colors shadow">
                          <span>Enquire</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </article>
                </PerspectiveTiltCard>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Active Counter & Progress Line */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 lg:px-12 space-y-2">
        <div className="flex items-center justify-between text-xs font-mono text-white/60">
          <span className="text-[#FFC629] font-bold">
            {String(activeIndex + 1).padStart(2, '0')} • {DESTINATIONS[activeIndex]?.name}
          </span>
          <span>Scroll to glide across destinations</span>
        </div>
        <div className="w-full h-[2px] bg-white/15 rounded-full overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full bg-[#FFC629] transition-[width] duration-150"
            style={{ width: `${Math.max(8, scrollPct)}%` }}
          />
        </div>
      </div>

      {/* Expanded Destination Drawer Modal */}
      <AnimatePresence>
        {expandedDest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedDest(null)}
            className="fixed inset-0 z-[70] bg-[#06172D]/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl overflow-hidden bg-white text-[#10243B] shadow-2xl grid grid-cols-1 md:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setExpandedDest(null)}
                aria-label="Close destination details"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#06172D] text-white flex items-center justify-center hover:bg-[#FFC629] hover:text-[#06172D] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-64 md:h-auto">
                <ResponsiveImage
                  src={expandedDest.image}
                  alt={expandedDest.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-[#092A4C] font-bold">
                    {expandedDest.tag}
                  </div>
                  <h3 className="font-editorial text-3xl font-bold text-[#06172D]">
                    {expandedDest.name}
                  </h3>
                  <p className="text-sm text-[#10243B]/80 leading-relaxed">
                    {expandedDest.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                    <div className="p-3 rounded-xl bg-[#EAF4FF] border border-[#092A4C]/10">
                      <div className="text-[#092A4C] flex items-center gap-1.5 mb-1 font-semibold">
                        <Mountain className="w-3.5 h-3.5" />
                        <span>Elevation</span>
                      </div>
                      <div className="font-bold text-[#06172D]">{expandedDest.elevation}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#EAF4FF] border border-[#092A4C]/10">
                      <div className="text-[#092A4C] flex items-center gap-1.5 mb-1 font-semibold">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Duration</span>
                      </div>
                      <div className="font-bold text-[#06172D]">{expandedDest.duration}</div>
                    </div>
                  </div>

                  <ul className="space-y-1.5 pt-2">
                    {expandedDest.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs sm:text-sm text-[#10243B]">
                        <Sparkles className="w-3.5 h-3.5 text-[#092A4C] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <MagneticButton
                    onClick={() => {
                      const name = expandedDest.name;
                      setExpandedDest(null);
                      onSelectDestination?.(name);
                    }}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#06172D] hover:bg-[#092A4C] text-[#FFC629] font-bold text-xs uppercase tracking-[0.15em]"
                  >
                    Plan {expandedDest.name}
                  </MagneticButton>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello JOY HOLIDAYS! I would like package details for ${expandedDest.name} (${expandedDest.duration}) departing from Cumbum/Theni.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-[0.15em] transition-colors"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
