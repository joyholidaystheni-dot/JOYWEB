import React, { useEffect, useRef, useState } from 'react';
import { getOptimizedImageUrl, ResponsiveImage } from './ResponsiveImage';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Expand, Play, Sparkles, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/joyData';

gsap.registerPlugin(ScrollTrigger);

export function GallerySection() {
  const sectionRef = useRef(null);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.gallery-tile').forEach((tile, idx) => {
        gsap.fromTo(
          tile,
          { clipPath: 'inset(10% 0% 10% 0% round 1.5rem)', opacity: 0, y: 24 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 1.5rem)',
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: (idx % 3) * 0.06,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: tile,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const imageStrip = GALLERY_ITEMS.filter((i) => i.type === 'image');

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#EAF4FF] text-[#10243B] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold">
            <Camera className="w-4 h-4 text-[#FFC629]" />
            <span>Moments Captured On The Road</span>
          </div>
          <h2 className="font-editorial font-bold text-3xl sm:text-5xl lg:text-6xl text-[#06172D] tracking-tight">
            Travel <span className="italic font-normal text-[#092A4C]">Gallery</span>
          </h2>
          <p className="text-sm sm:text-base text-[#10243B]/75">
            Authentic photographs and journey films from Joy Holidays departures across South India.
          </p>
        </div>

        {/* All 7 Gallery Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.12em] transition-all border ${
                  active
                    ? 'bg-[#06172D] text-[#FFC629] border-[#06172D] shadow-md'
                    : 'bg-white text-[#092A4C] border-[#092A4C]/12 hover:border-[#092A4C]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[220px] sm:auto-rows-[235px] gap-4 sm:gap-5">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onMouseEnter={(e) => {
                if (item.type !== 'video') return;
                const videoEl = e.currentTarget.querySelector('video');
                if (videoEl) {
                  videoEl.muted = true;
                  videoEl.play().catch(() => {});
                }
              }}
              onMouseLeave={(e) => {
                if (item.type !== 'video') return;
                const videoEl = e.currentTarget.querySelector('video');
                if (videoEl) videoEl.pause();
              }}
              onClick={() => setLightboxItem(item)}
              data-cursor={item.type === 'video' ? 'PLAY' : 'VIEW'}
              className={`gallery-tile group relative rounded-3xl overflow-hidden bg-[#06172D] border border-[#092A4C]/12 shadow-editorial text-left transition-transform duration-500 hover:scale-[1.03] hover:z-20 ${
                activeCategory === 'All' && item.span === 'col-span-2 row-span-2'
                  ? 'sm:col-span-2 sm:row-span-2'
                  : activeCategory === 'All' && item.span === 'col-span-2 row-span-1'
                  ? 'sm:col-span-2'
                  : activeCategory === 'All' && item.span === 'col-span-1 row-span-2'
                  ? 'sm:row-span-2'
                  : ''
              }`}
            >
              {item.type === 'video' ? (
                <video
                  src={item.src}
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster={getOptimizedImageUrl(item.poster, 800)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              ) : (
                <ResponsiveImage
                  src={item.src}
                  alt={`${item.title} — ${item.location}`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#06172D]/90 via-[#06172D]/15 to-transparent pointer-events-none" />

              {item.type === 'video' ? (
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#FFC629] text-[#06172D] flex items-center justify-center shadow-lg group-hover:opacity-0 transition-opacity duration-200 pointer-events-none">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </div>
              ) : (
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/85 text-[#06172D] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </div>
              )}

              <div className="absolute bottom-0 inset-x-0 p-5">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#FFC629] font-bold">
                  <Sparkles className="w-3 h-3" />
                  <span>{item.category}</span>
                </div>
                <div className="font-editorial font-bold text-lg text-white mt-0.5">
                  {item.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Moving Photo Strip */}
      <div className="mt-16 overflow-hidden py-4 border-y border-[#092A4C]/10 bg-white/60">
        <div className="animate-marquee flex gap-4">
          {[...imageStrip, ...imageStrip].map((stripItem, idx) => (
            <button
              key={`${stripItem.id}-${idx}`}
              type="button"
              onClick={() => setLightboxItem(stripItem)}
              className="w-56 h-36 rounded-2xl overflow-hidden shrink-0 border border-[#092A4C]/12 shadow-sm hover:scale-[1.03] transition-transform"
            >
              <ResponsiveImage
                src={stripItem.src}
                alt={stripItem.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[80] bg-[#06172D]/94 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close media viewer"
              className="fixed top-5 right-5 z-20 w-11 h-11 rounded-full bg-white text-[#06172D] hover:bg-[#FFC629] flex items-center justify-center transition-colors shadow-xl"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full space-y-4"
            >
              <div className="rounded-3xl overflow-hidden bg-black border border-white/15 max-h-[78vh] flex items-center justify-center">
                {lightboxItem.type === 'video' ? (
                  <video
                    controls
                    autoPlay
                    playsInline
                    preload="none"
                    poster={getOptimizedImageUrl(lightboxItem.poster, 800)}
                    className="w-full max-h-[78vh] object-contain"
                  >
                    <source src={lightboxItem.src} type="video/mp4" />
                  </video>
                ) : (
                  <ResponsiveImage
                    src={lightboxItem.src}
                    alt={lightboxItem.title}
                    className="w-full max-h-[78vh] object-contain"
                  />
                )}
              </div>
              <div className="px-2">
                <h3 className="font-editorial text-xl font-bold text-white">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] text-[#FFC629]">
                  {lightboxItem.location}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
