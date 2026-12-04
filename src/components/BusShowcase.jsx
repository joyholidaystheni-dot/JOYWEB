import React, { useEffect, useRef, useState } from 'react';
import { getOptimizedImageUrl } from './ResponsiveImage';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Maximize2,
  MessageCircle,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/joyData';
import { MagneticButton } from './MotionPrimitives';
import { CinematicVideoModal } from './BrandedVideoPlayer';

gsap.registerPlugin(ScrollTrigger);

const JOY_BUS_MODES = [
  {
    id: 'bus-collection',
    label: 'BUS COLLECTION',
    videoSrc: '/media/video2.mp4',
    poster: '/media/gallery-14.jpg',
    caption: 'Joy Holidays signature fleet showcase — smooth highway comfort, lighting & cabin craft.',
  },
  {
    id: 'lit-up',
    label: 'LIT UP AT NIGHT',
    videoSrc: '/media/6082271872706160623.mp4',
    poster: '/media/gallery-13.jpg',
    caption: 'Custom ambient LED lighting & concert-grade cabin sound for evening group milestones.',
  },
  {
    id: 'on-the-road',
    label: 'ON THE ROAD',
    videoSrc: '/media/video1.mp4',
    poster: '/media/gallery-11.jpg',
    caption: 'Smooth highway suspension & panoramic mountain windows across South India.',
  },
  {
    id: 'kodaikanal-run',
    label: 'THE KODAIKANAL RUN',
    videoSrc: '/media/6082271872706160624.mp4',
    poster: '/media/gallery-1.jpg',
    caption: 'Experienced ghat-road captains navigating misty hairpin bends from Cumbum & Theni.',
  },
];

const BUS_COLLECTION_REELS = [
  {
    id: 'reel-video2',
    title: 'Joy Bus Collection Showcase',
    tag: 'Featured Fleet Reel',
    videoSrc: '/media/video2.mp4',
    poster: '/media/gallery-14.jpg',
  },
  {
    id: 'reel-night',
    title: 'Night Cabin & Lighting',
    tag: 'College IV & Group Vibe',
    videoSrc: '/media/6082271872706160623.mp4',
    poster: '/media/gallery-13.jpg',
  },
  {
    id: 'reel-ghat',
    title: 'Scenic Ghat Cruiser',
    tag: 'Kodaikanal & Munnar Route',
    videoSrc: '/media/6082271872706160624.mp4',
    poster: '/media/gallery-1.jpg',
  },
  {
    id: 'reel-sunrise',
    title: 'Highway Sunrise Departure',
    tag: 'Theni & Cumbum Base',
    videoSrc: '/media/6082271872706160737.mp4',
    poster: '/media/gallery-11.jpg',
  },
  {
    id: 'reel-express',
    title: 'Long-Route Tourist Coach',
    tag: 'Bangalore & Kerala',
    videoSrc: '/media/6082271872706160738.mp4',
    poster: '/media/gallery-12.jpg',
  },
];

export function BusShowcase({ onBookBus }) {
  const sectionRef = useRef(null);
  const heroVideoRef = useRef(null);
  const [activeMode, setActiveMode] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [modalReel, setModalReel] = useState(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.bus-media-reveal',
        { clipPath: 'inset(8% 0% 8% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    const vid = heroVideoRef.current;
    if (!el || !vid) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && isPlaying) {
          vid.play().catch(() => {});
        } else if (!entry.isIntersecting && !vid.paused) {
          vid.pause();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [isPlaying, activeMode]);

  const togglePlay = () => {
    const vid = heroVideoRef.current;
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
    const vid = heroVideoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const currentMode = JOY_BUS_MODES[activeMode];

  return (
    <section
      ref={sectionRef}
      aria-label="The Joy Bus Showcase & Bus Collection"
      className="cv-auto relative bg-[#06172D] text-white overflow-hidden"
    >
      {/* Split-Screen Signature Joy Bus Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[78vh]">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 px-6 sm:px-12 lg:px-16 py-16 lg:py-24 flex flex-col justify-center space-y-6 bg-gradient-to-br from-[#06172D] via-[#071c36] to-[#092A4C]">
          <div className="text-[11px] uppercase tracking-[0.28em] text-[#FFC629] font-bold">
            THE JOY BUS COLLECTION
          </div>

          <div className="space-y-1">
            <h2 className="font-display font-black text-4xl sm:text-6xl xl:text-7xl leading-[0.94] tracking-tight text-white uppercase">
              NOT JUST
              <br />A RIDE.
            </h2>
            <div className="font-editorial italic font-semibold text-4xl sm:text-6xl text-[#FFC629] leading-tight pt-1">
              A party on wheels.
            </div>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#EAF4FF]/85 leading-relaxed">
            Our signature tourist bus is the trip before the trip — dressed in neon, music up and
            the whole gang on board. {currentMode.caption}
          </p>

          {/* Interactive Mode Switcher Pills */}
          <div className="flex flex-wrap gap-2 pt-1">
            {JOY_BUS_MODES.map((mode, idx) => {
              const active = idx === activeMode;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    setActiveMode(idx);
                    setIsPlaying(true);
                  }}
                  className={`px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-[0.14em] transition-all border ${
                    active
                      ? 'bg-white text-[#06172D] border-white shadow-lg'
                      : 'bg-white/8 text-[#EAF4FF] border-white/15 hover:border-white/40'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          <div className="pt-3 flex flex-wrap items-center gap-3">
            <MagneticButton
              onClick={() => onBookBus?.('Tourist Bus Rental')}
              className="px-7 py-3.5 rounded-full bg-[#FFC629] hover:bg-[#ffd35c] text-[#06172D] font-extrabold text-xs uppercase tracking-[0.14em] gap-2 shadow-xl"
            >
              <span>Book The Joy Bus</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <a
              href={buildWhatsAppUrl(
                `Hello JOY HOLIDAYS! I want to book The Joy Bus (${currentMode.label}) from Cumbum/Theni.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-full bg-white/10 hover:bg-emerald-500 text-white hover:text-slate-950 border border-white/20 font-bold text-xs uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Charter</span>
            </a>
          </div>
        </div>

        {/* Right Full-Bleed Real Bus Video Showcase (Defaulting to video2.mp4) */}
        <div className="lg:col-span-6 bus-media-reveal relative min-h-[380px] lg:min-h-full bg-black overflow-hidden">
          <video
            ref={heroVideoRef}
            key={currentMode.id}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="none"
            poster={getOptimizedImageUrl(currentMode.poster, 800)}
            className="w-full h-full object-cover"
          >
            <source src={currentMode.videoSrc} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-[#06172D]/60 via-transparent to-transparent lg:block hidden pointer-events-none" />

          {/* Video Controls */}
          <div className="absolute bottom-5 right-5 z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause bus video' : 'Play bus video'}
              className="w-9 h-9 rounded-full bg-[#06172D]/75 hover:bg-[#FFC629] text-white hover:text-[#06172D] backdrop-blur-md border border-white/20 flex items-center justify-center transition-colors"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute bus video' : 'Mute bus video'}
              className="w-9 h-9 rounded-full bg-[#06172D]/75 hover:bg-[#FFC629] text-white hover:text-[#06172D] backdrop-blur-md border border-white/20 flex items-center justify-center transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() =>
                setModalReel({
                  src: currentMode.videoSrc,
                  poster: currentMode.poster,
                  category: 'Joy Bus Collection',
                  title: currentMode.label,
                  location: 'JOY HOLIDAYS • Cumbum & Theni',
                })
              }
              aria-label="Open fullscreen bus video"
              className="w-9 h-9 rounded-full bg-[#06172D]/75 hover:bg-[#FFC629] text-white hover:text-[#06172D] backdrop-blur-md border border-white/20 flex items-center justify-center transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Bus Collection Video Strip (Including video2.mp4) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 space-y-5">
        <div className="flex items-center justify-between">
          <div className="text-xs uppercase tracking-[0.24em] text-[#FFC629] font-bold">
            Bus Collection Reels
          </div>
          <span className="text-xs text-[#EAF4FF]/65">Click any reel to play fullscreen</span>
        </div>

        <div className="flex gap-4 overflow-x-auto py-3 pb-2 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {BUS_COLLECTION_REELS.map((reel) => (
            <button
              key={reel.id}
              type="button"
              onMouseEnter={(e) => {
                const videoEl = e.currentTarget.querySelector('video');
                if (videoEl) {
                  videoEl.muted = true;
                  videoEl.play().catch(() => {});
                }
              }}
              onMouseLeave={(e) => {
                const videoEl = e.currentTarget.querySelector('video');
                if (videoEl) videoEl.pause();
              }}
              onClick={() =>
                setModalReel({
                  src: reel.videoSrc,
                  poster: reel.poster,
                  category: reel.tag,
                  title: reel.title,
                  location: 'JOY HOLIDAYS Fleet',
                })
              }
              data-cursor="PLAY"
              className="snap-start shrink-0 w-[74vw] sm:w-64 group relative rounded-2xl overflow-hidden bg-[#092A4C] border border-white/15 hover:border-[#FFC629] hover:scale-[1.04] hover:z-20 text-left transition-all duration-500"
            >
              <div className="relative h-44 overflow-hidden">
                <video
                  src={reel.videoSrc}
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster={getOptimizedImageUrl(reel.poster, 800)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06172D] via-[#06172D]/20 to-transparent pointer-events-none" />
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FFC629] text-[#06172D] flex items-center justify-center shadow group-hover:opacity-0 transition-opacity duration-200 pointer-events-none">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </div>
                <div className="absolute bottom-3 left-3 right-3 pointer-events-none">
                  <div className="text-[10px] uppercase tracking-wider text-[#FFC629] font-bold">
                    {reel.tag}
                  </div>
                  <div className="font-editorial font-bold text-sm text-white truncate">
                    {reel.title}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <CinematicVideoModal item={modalReel} onClose={() => setModalReel(null)} />
    </section>
  );
}
