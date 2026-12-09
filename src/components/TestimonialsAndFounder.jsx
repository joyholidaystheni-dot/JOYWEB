import React, { useEffect, useRef, useState } from 'react';
import { getOptimizedImageUrl, ResponsiveImage } from './ResponsiveImage';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Quote,
  UserCheck,
} from 'lucide-react';
import {
  BRAND,
  MANAGING_DIRECTOR,
  OWNER_PROFILE,
  VIDEO_REVIEWS,
  buildWhatsAppUrl,
} from '../data/joyData';
import { MagneticButton } from './MotionPrimitives';
import { CinematicVideoModal } from './BrandedVideoPlayer';

gsap.registerPlugin(ScrollTrigger);

export function TestimonialsAndFounder() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [playingId, setPlayingId] = useState(null);
  const [ownerVideoOpen, setOwnerVideoOpen] = useState(false);
  const videoRefs = useRef({});
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.owner-portrait-reveal',
        { clipPath: 'inset(14% 0% 14% 0% round 2rem)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 2rem)',
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#about',
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.owner-portrait-img',
        { scale: 1.12 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.from('.owner-text-left', {
        x: -32,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#about', start: 'top 75%', once: true },
      });

      gsap.from('.owner-text-right', {
        x: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#about', start: 'top 75%', once: true },
      });

      gsap.fromTo(
        '.owner-gold-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '#about', start: 'top 72%', once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleReviewPlay = (id) => {
    const currentVideo = videoRefs.current[id];
    if (!currentVideo) return;

    Object.entries(videoRefs.current).forEach(([key, vid]) => {
      if (key !== id && vid && !vid.paused) vid.pause();
    });

    if (currentVideo.paused) {
      currentVideo.play().catch(() => {});
      setPlayingId(id);
    } else {
      currentVideo.pause();
      setPlayingId(null);
    }
  };

  const scrollTrack = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  const onMouseDown = (e) => {
    if (window.innerWidth < 768) return;
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
    };
  };

  const onMouseMove = (e) => {
    if (!dragState.current.isDown) return;
    const track = trackRef.current;
    if (!track) return;
    const x = e.pageX - track.offsetLeft;
    track.scrollLeft = dragState.current.scrollLeft - (x - dragState.current.startX) * 1.3;
  };

  const onMouseUp = () => {
    dragState.current.isDown = false;
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-white text-[#10243B] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-28">
        {/* Verified Customer Video Testimonials */}
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold">
                <Quote className="w-4 h-4 text-[#FFC629]" />
                <span>Verified Traveller Stories</span>
              </div>
              <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-[#06172D] tracking-tight">
                Real <span className="italic font-normal text-[#092A4C]">Video Reviews</span>
              </h2>
              <p className="max-w-xl text-[#10243B]/75 text-sm sm:text-base">
                Watch genuine video feedback shared by families, students, and group travellers
                returning from Joy Holidays journeys.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrack(-1)}
                aria-label="Scroll reviews left"
                className="w-11 h-11 rounded-full bg-[#EAF4FF] hover:bg-[#06172D] hover:text-[#FFC629] border border-[#092A4C]/15 flex items-center justify-center text-[#06172D] transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(1)}
                aria-label="Scroll reviews right"
                className="w-11 h-11 rounded-full bg-[#EAF4FF] hover:bg-[#06172D] hover:text-[#FFC629] border border-[#092A4C]/15 flex items-center justify-center text-[#06172D] transition-all"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            data-cursor="DRAG"
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory select-none cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {VIDEO_REVIEWS.map((rev) => {
              const isPlaying = playingId === rev.id;
              return (
                <article
                  key={rev.id}
                  onMouseEnter={() => {
                    const vid = videoRefs.current[rev.id];
                    if (vid && playingId !== rev.id) {
                      vid.muted = true;
                      vid.play().catch(() => {});
                    }
                  }}
                  onMouseLeave={() => {
                    const vid = videoRefs.current[rev.id];
                    if (vid && playingId !== rev.id) {
                      vid.pause();
                    }
                  }}
                  className="snap-start shrink-0 w-[82vw] sm:w-[320px] lg:w-[340px] group rounded-3xl overflow-hidden bg-[#EAF4FF] border border-[#092A4C]/12 shadow-editorial transition-transform duration-500 hover:scale-[1.03] hover:z-20 flex flex-col"
                >
                  <div className="relative h-[390px] bg-[#06172D] overflow-hidden">
                    <video
                      ref={(el) => {
                        videoRefs.current[rev.id] = el;
                      }}
                      src={rev.videoSrc}
                      playsInline
                      preload="none"
                      poster={getOptimizedImageUrl(rev.poster, 800)}
                      onEnded={() => setPlayingId(null)}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06172D]/70 via-transparent to-transparent pointer-events-none" />

                    <button
                      type="button"
                      onClick={() => {
                        const vid = videoRefs.current[rev.id];
                        if (vid) vid.muted = false;
                        toggleReviewPlay(rev.id);
                      }}
                      aria-label={isPlaying ? `Pause ${rev.tripType} review` : `Play ${rev.tripType} review`}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span
                        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-2xl ${
                          isPlaying
                            ? 'bg-[#06172D]/70 text-white opacity-0 group-hover:opacity-100'
                            : 'bg-[#FFC629] text-[#06172D] group-hover:opacity-0 group-hover:scale-125'
                        }`}
                      >
                        {isPlaying ? (
                          <Pause className="w-5 h-5" />
                        ) : (
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        )}
                      </span>
                    </button>
                  </div>

                  <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="text-[11px] uppercase tracking-[0.2em] text-[#092A4C] font-bold">
                        {rev.tripType}
                      </div>
                      <p className="text-sm text-[#10243B] italic leading-relaxed">
                        “{rev.quote}”
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#092A4C]/10 text-xs text-[#10243B]/65 font-medium">
                      {rev.route}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Owner / Founder Introduction (Matching Dark Editorial Layout) */}
        <div
          id="about"
          className="rounded-[2.25rem] bg-[#06172D] text-white p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center shadow-navy"
        >
          <div className="lg:col-span-5 relative">
            <div className="owner-portrait-reveal relative rounded-[1.75rem] overflow-hidden border border-white/15 bg-[#092A4C] aspect-[4/5] shadow-2xl group">
              <ResponsiveImage
                src={OWNER_PROFILE.portrait}
                alt={`${OWNER_PROFILE.name} — Founder of Joy Holidays Cumbum`}
                loading="lazy"
                className="owner-portrait-img w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06172D]/60 via-transparent to-transparent" />

              {/* Play Preview Button */}
              <button
                type="button"
                onClick={() => setOwnerVideoOpen(true)}
                aria-label="Play Joy Holidays Journey Preview"
                className="absolute bottom-5 left-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/15 hover:bg-[#FFC629] text-white hover:text-[#06172D] backdrop-blur-md border border-white/25 font-bold text-[11px] uppercase tracking-[0.14em] transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Journey Reel</span>
              </button>
            </div>

            {/* Overlapping Circular Official Brand Seal */}
            <ResponsiveImage
              src="/joy-logo.jpg"
              alt="JOY HOLIDAYS Theni Official Emblem"
              className="hidden sm:block absolute -bottom-5 -right-5 w-24 h-24 rounded-full object-cover border-4 border-[#06172D] shadow-2xl"
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="owner-text-left inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#FFC629] font-bold">
              <UserCheck className="w-4 h-4" />
              <span>ABOUT • MEET THE FOUNDER</span>
            </div>

            <h2 className="owner-text-right font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-[1.05]">
              The face behind{' '}
              <span className="font-editorial italic font-semibold text-[#FFC629]">
                every journey.
              </span>
            </h2>

            <div className="owner-text-left space-y-1 pt-1">
              <div className="font-display font-bold text-2xl sm:text-3xl text-white">
                {OWNER_PROFILE.name}
              </div>
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#FFC629] font-semibold">
                {OWNER_PROFILE.editableNote}
              </div>
              <div className="text-xs text-emerald-400 font-semibold pt-0.5">
                {OWNER_PROFILE.experienceHighlight}
              </div>
            </div>

            <div className="owner-gold-line h-[2px] w-20 origin-left bg-[#FFC629]" />

            <p className="owner-text-right text-sm sm:text-base text-[#EAF4FF]/85 leading-relaxed">
              {OWNER_PROFILE.intro}
            </p>

            <blockquote className="owner-text-right pl-5 py-1 border-l-2 border-[#FFC629] text-white/95 font-editorial italic text-lg sm:text-xl leading-relaxed">
              {OWNER_PROFILE.philosophy}
            </blockquote>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <MagneticButton
                href={`tel:${OWNER_PROFILE.phoneDisplay.replace(/\s+/g, '')}`}
                className="px-6 py-3.5 rounded-full bg-[#FFC629] hover:bg-[#ffd35c] text-[#06172D] font-extrabold text-xs uppercase tracking-[0.14em] gap-2 shadow-xl"
              >
                <Phone className="w-4 h-4" />
                <span>Call {OWNER_PROFILE.phoneDisplay}</span>
              </MagneticButton>

              <MagneticButton
                href={`https://wa.me/${OWNER_PROFILE.whatsappNumber}?text=${encodeURIComponent(
                  `Hello ${OWNER_PROFILE.name} & ${BRAND.name} team! I would like to plan a trip from Theni / Cumbum.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs uppercase tracking-[0.16em] gap-2 shadow-xl"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Talk To The Founder ↗</span>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Managing Director Card Below Founder */}
        <div className="rounded-[2.25rem] bg-[#EAF4FF] text-[#10243B] border border-[#092A4C]/12 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center shadow-editorial">
          <div className="lg:col-span-4 relative">
            <div className="relative rounded-[1.75rem] overflow-hidden border border-[#092A4C]/15 bg-[#06172D] aspect-[4/5] shadow-xl">
              <ResponsiveImage
                src={MANAGING_DIRECTOR.portrait}
                alt={`${MANAGING_DIRECTOR.name} — Managing Director of JOY Holidays Theni`}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#092A4C] font-bold">
              <UserCheck className="w-4 h-4 text-[#FFC629]" />
              <span>LEADERSHIP • {MANAGING_DIRECTOR.role}</span>
            </div>

            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-[#06172D] tracking-tight">
                {MANAGING_DIRECTOR.name}
              </h3>
              <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#092A4C]">
                Managing Director • JOY Holidays
              </div>
            </div>

            <div className="h-[2px] w-16 bg-[#FFC629]" />

            <p className="text-sm sm:text-base text-[#10243B]/80 leading-relaxed max-w-2xl">
              {MANAGING_DIRECTOR.intro}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <MagneticButton
                href={buildWhatsAppUrl(
                  `Hello ${MANAGING_DIRECTOR.name} & ${BRAND.name} team! I would like to enquire about tour packages or bus rental.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs uppercase tracking-[0.14em] gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Connect With Our Desk ↗</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      <CinematicVideoModal
        item={
          ownerVideoOpen
            ? {
                src: '/media/hero-bus.mp4',
                poster: OWNER_PROFILE.portrait,
                category: 'Company Journey Preview',
                title: `${OWNER_PROFILE.name} — ${BRAND.name}`,
                location: BRAND.location,
                note: 'Official Founder introduction video coming soon — showcasing Joy Holidays journey reel',
              }
            : null
        }
        onClose={() => setOwnerVideoOpen(false)}
      />
    </section>
  );
}
