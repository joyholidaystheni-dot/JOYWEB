import React, { useEffect, useRef } from 'react';
import { ResponsiveImage } from './ResponsiveImage';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { STORY_CHAPTERS } from '../data/joyData';
import { MagneticButton } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function ScrollStorytelling({ onSelectStoryDestination }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.story-chapter').forEach((chapter) => {
        const frame = chapter.querySelector('.story-mask-frame');
        const img = chapter.querySelector('.story-parallax-img');
        const title = chapter.querySelector('.story-big-title');
        const details = chapter.querySelector('.story-details-card');
        const cta = chapter.querySelector('.story-cta-box');

        gsap.fromTo(
          frame,
          { clipPath: 'inset(12% 8% 12% 8% round 2rem)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 1.75rem)',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: chapter,
              start: 'top 80%',
              end: 'top 25%',
              scrub: 0.7,
            },
          }
        );

        gsap.fromTo(
          img,
          { scale: 1.14, yPercent: -5 },
          {
            scale: 1,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: chapter,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          title,
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: chapter, start: 'top 55%', once: true },
          }
        );

        gsap.fromTo(
          details,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: chapter, start: 'top 46%', once: true },
          }
        );

        gsap.fromTo(
          cta,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: chapter, start: 'top 42%', once: true },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Editorial Scroll Storytelling"
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-[#06172D] text-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#FFC629] font-bold">
            <Compass className="w-4 h-4" />
            <span>Cinematic Scroll Storytelling</span>
          </div>
          <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-white tracking-tight">
            Where The Road <span className="italic font-normal text-[#FFC629]">Becomes Cinema</span>
          </h2>
          <p className="text-[#EAF4FF]/75 text-sm sm:text-base">
            Scroll through three signature corridors ascending from Cumbum Valley to clouds and sea.
          </p>
        </div>

        <div className="space-y-20 sm:space-y-28">
          {STORY_CHAPTERS.map((chap, idx) => (
            <article
              key={chap.id}
              className="story-chapter relative min-h-[74vh] sm:min-h-[82vh] flex items-end"
            >
              <div className="story-mask-frame absolute inset-0 overflow-hidden bg-[#092A4C] border border-white/15">
                <ResponsiveImage
                  src={chap.image}
                  alt={`${chap.location} — ${chap.subtitle}`}
                  loading="lazy"
                  className="story-parallax-img w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06172D] via-[#06172D]/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#06172D]/80 via-[#06172D]/20 to-transparent" />
              </div>

              <div className="relative z-10 w-full p-6 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[#FFC629] font-bold">
                    <span>{chap.chapter}</span>
                    <span className="w-8 h-[1px] bg-[#FFC629]/60" />
                    <span className="text-[#EAF4FF]/80">{chap.elevation}</span>
                  </div>

                  <h3 className="story-big-title font-editorial font-bold text-4xl sm:text-6xl lg:text-8xl tracking-tight text-white leading-[0.95]">
                    {chap.location}
                  </h3>

                  <p className="text-lg sm:text-2xl text-[#EAF4FF] font-normal">
                    {chap.subtitle}
                  </p>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <div className="story-details-card p-6 rounded-2xl bg-[#06172D]/85 backdrop-blur-xl border border-white/15 space-y-4">
                    <p className="text-sm sm:text-base text-[#EAF4FF]/90 leading-relaxed">
                      {chap.details}
                    </p>
                    <ul className="space-y-1.5 border-t border-white/10 pt-3">
                      {chap.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs text-[#EAF4FF]/85">
                          <Sparkles className="w-3.5 h-3.5 text-[#FFC629] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="story-cta-box flex items-center justify-between gap-4">
                    <MagneticButton
                      onClick={() =>
                        onSelectStoryDestination?.(
                          chap.location.charAt(0) + chap.location.slice(1).toLowerCase()
                        )
                      }
                      className="px-6 py-3.5 rounded-full bg-[#FFC629] hover:bg-[#ffd35c] text-[#06172D] font-bold text-xs uppercase tracking-[0.15em] gap-2 shadow-lg"
                    >
                      <span>{chap.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </MagneticButton>
                    <span className="text-xs font-mono text-white/50">
                      0{idx + 1} / 0{STORY_CHAPTERS.length}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
