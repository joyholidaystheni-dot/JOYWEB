import React, { useEffect, useRef, useState } from 'react';
import { getOptimizedImageUrl, ResponsiveImage } from './ResponsiveImage';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass, Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { MagneticButton } from './MotionPrimitives';
import { CinematicVideoModal } from './BrandedVideoPlayer';

gsap.registerPlugin(ScrollTrigger);

export function ScrollZoomVideoSection({ onExploreMegamalai }) {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const titleRef = useRef(null);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Desktop: smooth scroll-to-zoom expansion from rounded preview to fullscreen
      mm.add('(min-width: 1024px)', () => {
        gsap.fromTo(
          frameRef.current,
          { clipPath: 'inset(14% 16% 14% 16% round 2.5rem)', scale: 0.94 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0rem)',
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              end: 'center center',
              scrub: 0.7,
            },
          }
        );

        gsap.fromTo(
          titleRef.current,
          { clipPath: 'inset(0 100% 0 0)', opacity: 0.2 },
          {
            clipPath: 'inset(0 0% 0 0)',
            opacity: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 45%',
              end: 'center 45%',
              scrub: 0.5,
            },
          }
        );
      });

      // Mobile / Tablet: gentle clip-path reveal with native playback fallback
      mm.add('(max-width: 1023px)', () => {
        gsap.fromTo(
          frameRef.current,
          { clipPath: 'inset(6% 4% 6% 4% round 1.5rem)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 1.25rem)',
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  // Play while visible, pause when offscreen
  useEffect(() => {
    const el = sectionRef.current;
    const vid = videoRef.current;
    if (!el || !vid) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && isPlaying) {
          vid.play().catch(() => {});
        } else if (!entry.isIntersecting && !vid.paused) {
          vid.pause();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [isPlaying]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Scroll-to-Zoom Fullscreen Travel Film"
      className="relative py-10 sm:py-0 min-h-[60vh] lg:min-h-[95vh] bg-[#06172D] flex items-center justify-center overflow-hidden"
    >
      <div
        ref={frameRef}
        className="relative w-full h-[58vh] sm:h-[82vh] lg:h-[95vh] overflow-hidden bg-[#06172D]"
      >
        {/* Soft Ambient Poster Backdrop (prevents harsh edge cropping on portrait reels) */}
        <ResponsiveImage
          src="/media/megamalai-trip.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-35 pointer-events-none"
        />

        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="none"
          poster={getOptimizedImageUrl('/media/megamalai-trip.jpg', 800)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onClick={() => setModalOpen(true)}
          data-cursor="WATCH"
          className="relative z-[1] w-full h-full object-contain cursor-pointer"
        >
          <source src="/media/6082271872706160738.mp4" type="video/mp4" />
        </video>

        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#06172D] via-[#06172D]/20 to-[#06172D]/55" />

        {/* Subtle Branded Header (cleared safely below fixed floating Navbar) */}
        <div className="absolute top-20 sm:top-24 left-6 sm:left-12 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#06172D]/80 backdrop-blur-md border border-white/15">
          <ResponsiveImage
            src="/joy-logo.jpg"
            alt="JOY HOLIDAYS"
            className="w-5 h-5 rounded-full object-cover"
          />
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white">
            JOY HOLIDAYS • SIGNATURE FILM
          </span>
        </div>

        {/* Center-Bottom Clip-Path Destination Title */}
        <div className="absolute bottom-8 sm:bottom-14 inset-x-6 sm:inset-x-12 z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div ref={titleRef} className="max-w-3xl space-y-3">
            <div className="text-xs uppercase tracking-[0.26em] text-[#FFC629] font-bold">
              Cumbum • Bodimettu • Kumily Mountain Passes
            </div>
            <h2 className="font-editorial font-bold text-3xl sm:text-5xl lg:text-6xl text-white leading-tight">
              From Mist-Wrapped Ghats <span className="italic text-[#FFC629]">To Golden Horizons</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause film' : 'Play film'}
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-[#FFC629] text-white hover:text-[#06172D] backdrop-blur-md border border-white/20 flex items-center justify-center transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute film' : 'Mute film'}
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-[#FFC629] text-white hover:text-[#06172D] backdrop-blur-md border border-white/20 flex items-center justify-center transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              aria-label="Open fullscreen film"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-[#FFC629] text-white hover:text-[#06172D] backdrop-blur-md border border-white/20 flex items-center justify-center transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            <MagneticButton
              onClick={() => onExploreMegamalai?.('Megamalai')}
              className="px-6 py-3 rounded-full bg-[#FFC629] hover:bg-[#ffd35c] text-[#06172D] font-bold text-xs uppercase tracking-[0.15em] gap-2 shadow-xl"
            >
              <span>Plan This Route</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </div>

      <CinematicVideoModal
        item={
          modalOpen
            ? {
                src: '/media/6082271872706160738.mp4',
                poster: '/media/megamalai-trip.jpg',
                category: 'Joy Holidays Film',
                title: 'JOY HOLIDAYS — Scenic Coach Journey',
                location: 'Cumbum • Theni District • Tamil Nadu',
              }
            : null
        }
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
}
