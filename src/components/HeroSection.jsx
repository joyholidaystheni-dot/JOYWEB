import React, { useEffect, useRef, useState } from 'react';
import { getOptimizedImageUrl, ResponsiveImage } from './ResponsiveImage';
import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { DESTINATIONS } from '../data/joyData';
import { MagneticButton } from './MotionPrimitives';

const HERO_BG_VIDEOS = ['/media/hero-brand-bg.mp4', '/media/hero-brand-intro-2.mp4'];
const HERO_BG_MOBILE_VIDEOS = [
  '/media/mobile/hero-brand-bg-mobile-994a67667d21.mp4',
  '/media/mobile/hero-brand-intro-mobile-162a8090891b.mp4',
];
const HERO_BG_POSTERS = ['/media/gallery-joy-bus-side.jpg', '/media/gallery-joy-bus-group.jpg'];
const HERO_FILM_VIDEO = '/media/6082271872706160624.mp4';
const HERO_FILM_MOBILE_VIDEO = '/media/mobile/joy-film-mobile-16924bed5195.mp4';

export function HeroSection({
  onExploreDestinations,
  onPlanJourney,
}) {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const bgVideoRef = useRef(null);
  const videoRef = useRef(null);
  const [isMobileViewport] = useState(() =>
    window.matchMedia('(max-width: 767px)').matches
  );
  const [bgIndex, setBgIndex] = useState(0);
  const [bgVideoReady, setBgVideoReady] = useState(false);
  const [shouldLoadBackgroundVideo, setShouldLoadBackgroundVideo] = useState(false);
  const [heroFilmReady, setHeroFilmReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (navigator.connection?.saveData) return;

    let timer;
    const loadBackgroundVideo = () => {
      const delay = window.matchMedia('(max-width: 767px)').matches ? 1200 : 3000;
      timer = window.setTimeout(() => setShouldLoadBackgroundVideo(true), delay);
    };

    if (document.readyState === 'complete') loadBackgroundVideo();
    else window.addEventListener('load', loadBackgroundVideo, { once: true });

    return () => {
      window.removeEventListener('load', loadBackgroundVideo);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(max-width: 767px)').matches
    ) {
      return;
    }

    let cancelled = false;
    let timer;
    let idleId;
    let animationContext;

    const initializeAnimations = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      animationContext = gsap.context(() => {
        const tl = gsap.timeline({ delay: 0.6 });

        tl.fromTo(
          bgRef.current,
          { scale: 1.08, opacity: 0.45 },
          { scale: 1, opacity: 1, duration: 1.5, ease: 'power3.out' },
          0
        )
          .fromTo(
            '.hero-eyebrow',
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
            0.15
          )
          .fromTo(
            '.hero-word-anim',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, stagger: 0.08, duration: 0.8, ease: 'power4.out' },
            0.25
          )
          .fromTo(
            '.hero-desc',
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
            0.8
          )
          .fromTo(
            '.hero-cta-btn',
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.12, duration: 0.65, ease: 'power3.out' },
            0.95
          )
          .fromTo(
            '.hero-reel-card',
            { y: 36, opacity: 0, rotate: 6 },
            { y: 0, opacity: 1, rotate: 2.5, duration: 1, ease: 'power3.out' },
            0.75
          )
          .fromTo(
            '.hero-stack-card',
            { x: -24, opacity: 0 },
            { x: 0, opacity: 1, stagger: 0.14, duration: 0.7, ease: 'power3.out' },
            1.1
          );

        gsap.to(bgRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }, heroRef);
    };

    const scheduleAnimations = () => {
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(initializeAnimations, { timeout: 1500 });
      } else {
        timer = window.setTimeout(initializeAnimations, 800);
      }
    };

    if (document.readyState === 'complete') scheduleAnimations();
    else window.addEventListener('load', scheduleAnimations, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener('load', scheduleAnimations);
      window.clearTimeout(timer);
      if (idleId) window.cancelIdleCallback(idleId);
      animationContext?.revert();
    };
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    const vid = videoRef.current;
    const bgVid = bgVideoRef.current;
    if (!el) return;

    if (bgVid && shouldLoadBackgroundVideo) {
      bgVid.defaultMuted = true;
      bgVid.muted = true;
      bgVid.playsInline = true;
      if (bgVid.readyState >= 2) setBgVideoReady(true);
      bgVid.play().then(() => setBgVideoReady(true)).catch(() => {});
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          if (vid && !vid.paused) vid.pause();
          if (bgVid && !bgVid.paused) bgVid.pause();
        } else {
          if (vid && isPlaying && vid.paused) vid.play().catch(() => { });
          if (bgVid && shouldLoadBackgroundVideo && bgVid.paused) {
            bgVid.muted = true;
            bgVid.play().catch(() => { });
          }
        }
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [isPlaying, bgIndex, shouldLoadBackgroundVideo]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => { });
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

  // Munnar, Kodaikanal, Megamalai floating cards overlapping the Joy Film reel
  const floatingDestinations = [
    DESTINATIONS.find((d) => d.id === 'munnar'),
    DESTINATIONS.find((d) => d.id === 'kodaikanal'),
    DESTINATIONS.find((d) => d.id === 'megamalai'),
  ].filter(Boolean);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100svh] bg-[#06172D] flex flex-col justify-between pt-28 pb-10 px-4 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Full-Bleed Alternating 1st & 2nd Brand Intro Background Videos */}
      <div ref={bgRef} className="absolute inset-0 -z-0 overflow-hidden bg-[#06172D]">
        <ResponsiveImage
          src={HERO_BG_POSTERS[bgIndex]}
          alt=""
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <video
          key={HERO_BG_VIDEOS[bgIndex]}
          ref={bgVideoRef}
          autoPlay={shouldLoadBackgroundVideo}
          muted
          playsInline
          preload="none"
          poster={getOptimizedImageUrl(HERO_BG_POSTERS[bgIndex], 800)}
          onLoadedData={() => setBgVideoReady(true)}
          onPlaying={() => setBgVideoReady(true)}
          onWaiting={() => setBgVideoReady(false)}
          onEnded={() => {
            setBgVideoReady(false);
            setBgIndex((prev) => (prev + 1) % HERO_BG_VIDEOS.length);
          }}
          onError={() => {
            setBgVideoReady(false);
            setBgIndex((prev) => (prev + 1 < HERO_BG_VIDEOS.length ? prev + 1 : prev));
          }}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
            bgVideoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {shouldLoadBackgroundVideo && (
            <source
              src={isMobileViewport ? HERO_BG_MOBILE_VIDEOS[bgIndex] : HERO_BG_VIDEOS[bgIndex]}
              type="video/mp4"
            />
          )}
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#06172D]/85 via-[#06172D]/45 to-[#06172D]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06172D] via-transparent to-[#06172D]/50" />
      </div>

      {/* Main Split Hero Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto flex-1 flex items-center py-6">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-7 space-y-5">
            <div className="hero-eyebrow flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] text-[#FFC629] font-bold">
              <span className="w-8 h-[1.5px] bg-[#FFC629]" />
              <span>EVERY JOURNEY BEGINS WITH JOY</span>
            </div>

            {/* SEO H1 preserved cleanly */}
            <h1 className="sr-only">
              JOY Holidays – Your Trusted Travel Partner in Theni
            </h1>

            <div className="space-y-1">
              <div className="font-display font-black text-5xl sm:text-7xl xl:text-[5.5rem] leading-[0.94] tracking-tight text-white uppercase">
                <span className="inline-block overflow-hidden">
                  <span className="hero-word-anim inline-block">THE WORLD</span>
                </span>
                <br />
                <span className="inline-block overflow-hidden">
                  <span className="hero-word-anim inline-block">IS WAITING.</span>
                </span>
              </div>

              <div className="inline-block overflow-hidden pt-1">
                <span className="hero-word-anim inline-block font-editorial italic font-semibold text-5xl sm:text-7xl xl:text-[5.2rem] leading-none text-[#FFC629]">
                  Let&apos;s go!
                </span>
              </div>
            </div>

            <p className="hero-desc max-w-lg text-sm sm:text-lg text-[#EAF4FF]/90 leading-relaxed font-normal">
              Unforgettable journeys, beautiful destinations and memories that last forever.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <div className="hero-cta-btn">
                <MagneticButton
                  onClick={onExploreDestinations}
                  className="px-6 py-3.5 rounded-full bg-[#FFC629] hover:bg-[#ffd35c] text-[#06172D] font-extrabold text-xs uppercase tracking-[0.14em] gap-2 shadow-xl"
                >
                  <span>Explore Destinations</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>
              </div>

              <div className="hero-cta-btn">
                <MagneticButton
                  onClick={onPlanJourney}
                  className="px-6 py-3.5 rounded-full bg-[#06172D]/70 hover:bg-[#06172D] backdrop-blur-md text-white border border-white/25 font-bold text-xs uppercase tracking-[0.14em] gap-2"
                >
                  <span>Plan Your Journey</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FFC629]" />
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Right: Tilted "THE JOY FILM" Reel Card + 3 Overlapping Destination Mini-Cards */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end pr-0 sm:pr-6">
            {/* Stacked Destination Cards Overlapping Left Edge */}
            <div className="hidden sm:flex flex-col gap-3 z-20 -mr-10 mt-20">
              {floatingDestinations.map((dest, idx) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={onExploreDestinations}
                  style={{ transform: `translateX(${idx === 1 ? '14px' : '0px'})` }}
                  className="hero-stack-card group flex items-center gap-3 p-2.5 pr-5 rounded-2xl bg-[#06172D]/80 hover:bg-[#06172D] backdrop-blur-xl border border-white/15 hover:border-[#FFC629]/60 shadow-2xl text-left transition-all"
                >
                  <ResponsiveImage
                    src={dest.image}
                    alt={dest.name}
                    className="w-11 h-11 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-[#FFC629] transition-colors">
                      {dest.name}
                    </div>
                    <div className="text-[11px] text-[#EAF4FF]/70">
                      {dest.region.split(',').pop()?.trim()}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Tilted Vertical Reel Frame */}
            <div className="hero-reel-card relative w-[240px] sm:w-[290px] h-[350px] sm:h-[450px] rounded-[2rem] overflow-hidden border-2 border-white/25 shadow-[0_30px_80px_rgba(6,23,45,0.8)] bg-[#06172D]">
              <ResponsiveImage
                src="/media/gallery-6.jpg"
                alt=""
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 640px) 240px, 290px"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <video
                ref={videoRef}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                preload="none"
                poster={getOptimizedImageUrl('/media/gallery-6.jpg', 800)}
                width="720"
                height="1280"
                onPlay={() => setIsPlaying(true)}
                onPlaying={() => setHeroFilmReady(true)}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                  heroFilmReady ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <source
                  src={isMobileViewport ? HERO_FILM_MOBILE_VIDEO : HERO_FILM_VIDEO}
                  type="video/mp4"
                />
              </video>

              <div className="absolute inset-0 bg-gradient-to-t from-[#06172D]/85 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="text-[10px] uppercase tracking-[0.22em] text-white/90 font-bold">
                  THE JOY FILM
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause hero film' : 'Play hero film'}
                    className="w-8 h-8 rounded-full bg-black/55 hover:bg-[#FFC629] text-white hover:text-[#06172D] backdrop-blur-md border border-white/20 flex items-center justify-center transition-colors"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute hero film' : 'Mute hero film'}
                    className="w-8 h-8 rounded-full bg-black/55 hover:bg-[#FFC629] text-white hover:text-[#06172D] backdrop-blur-md border border-white/20 flex items-center justify-center transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Far-Right Vertical Scroll Indicator */}
            <button
              type="button"
              onClick={onExploreDestinations}
              className="hidden md:flex flex-col items-center gap-2 ml-4 text-[10px] tracking-[0.28em] uppercase text-[#EAF4FF]/70 hover:text-[#FFC629] transition-colors"
              style={{ writingMode: 'vertical-rl' }}
            >
              <span>SCROLL</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
