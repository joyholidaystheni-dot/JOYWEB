import React, { useRef, useState } from 'react';
import { getOptimizedImageUrl, ResponsiveImage } from './ResponsiveImage';
import { ArrowLeft, ArrowRight, Compass, Film, MapPin, Play } from 'lucide-react';
import { CinematicVideoModal } from './BrandedVideoPlayer';

const VIDEO_CATEGORIES = [
  'All Videos',
  'Family Trip Videos',
  'College IV Videos',
  'School Trip Videos',
  'Sabarimala Journey Videos',
  'Kodaikanal Trip Videos',
  'Vagamon Travel Videos',
  'Kerala Journey Videos',
  'Tourist Bus Journey Videos',
  'Wonderla Group Trips',
  'Bangalore Trips',
];

const TRIP_VIDEOS = [
  {
    id: 'tv-1',
    category: 'Tourist Bus Journey Videos',
    src: '/media/hero-bus.mp4',
    poster: '/media/gallery-1.jpg',
    title: 'Mountain Highway Coach Ascent',
    destination: 'Western Ghats Route',
    sourceTag: 'Genuine Joy Holidays Footage',
  },
  {
    id: 'tv-2',
    category: 'Kerala Journey Videos',
    src: '/media/bus-journey.mp4',
    poster: '/media/gallery-3.jpg',
    title: 'Munnar & Kumily Valley Drive',
    destination: 'Munnar • Kerala',
    sourceTag: 'Genuine Joy Holidays Footage',
  },
  {
    id: 'tv-3',
    category: 'College IV Videos',
    src: '/media/6082271872706160623.mp4',
    poster: '/media/gallery-7.jpg',
    title: 'Evening Campus Tour Ambience',
    destination: 'Bangalore & Mysore IV',
    sourceTag: 'Genuine Joy Holidays Footage',
  },
  {
    id: 'tv-4',
    category: 'Kodaikanal Trip Videos',
    src: '/media/6082271872706160624.mp4',
    poster: '/media/gallery-4.jpg',
    title: 'Scenic Ghat Hairpin Cruise',
    destination: 'Kodaikanal & Megamalai',
    sourceTag: 'Genuine Joy Holidays Footage',
  },
  {
    id: 'tv-5',
    category: 'Family Trip Videos',
    src: '/media/review-1.mp4',
    poster: '/media/gallery-11.jpg',
    title: 'Family Group Journey Memories',
    destination: 'Theni Family Circuit',
    sourceTag: 'Genuine Customer Video',
  },
  {
    id: 'tv-6',
    category: 'School Trip Videos',
    src: '/media/review-2.mp4',
    poster: '/media/gallery-12.jpg',
    title: 'Student Excursion Highlights',
    destination: 'Wonderla & Hill Tour',
    sourceTag: 'Genuine Customer Video',
  },
  {
    id: 'tv-7',
    category: 'Vagamon Travel Videos',
    src: '/media/review-3.mp4',
    poster: '/media/gallery-2.jpg',
    title: 'Vagamon & Munnar Hill Feedback',
    destination: 'Vagamon, Kerala',
    sourceTag: 'Genuine Customer Video',
  },
  {
    id: 'tv-8',
    category: 'Sabarimala Journey Videos',
    src: '/media/review-4.mp4',
    poster: '/media/sabarimala-trip.jpg',
    title: 'Devotional & Family Tour Review',
    destination: 'Sabarimala & South India',
    sourceTag: 'Genuine Customer Video',
  },
  {
    id: 'tv-9',
    category: 'Wonderla Group Trips',
    src: '/media/6082271872706160737.mp4',
    poster: '/media/gallery-6.jpg',
    title: 'Sunrise Group Departure Reel',
    destination: 'Wonderla Kochi Route',
    sourceTag: 'Genuine Joy Holidays Footage',
  },
  {
    id: 'tv-10',
    category: 'Bangalore Trips',
    src: '/media/6082271872706160738.mp4',
    poster: '/media/gallery-13.jpg',
    title: 'Overnight Inter-State Coach',
    destination: 'Bangalore Corridor',
    sourceTag: 'Genuine Joy Holidays Footage',
  },
  {
    id: 'tv-11',
    category: 'Tourist Bus Journey Videos',
    src: '/media/joy-travel-reel-1.mp4',
    poster: '/media/gallery-joy-bus-side.jpg',
    title: 'JOY Holidays Trip Reel 1',
    destination: 'South India Journey',
    sourceTag: 'JOY Holidays Trip Footage',
  },
  {
    id: 'tv-12',
    category: 'Tourist Bus Journey Videos',
    src: '/media/joy-travel-reel-2.mp4',
    poster: '/media/gallery-joy-bus-hill-road.jpg',
    title: 'JOY Holidays Trip Reel 2',
    destination: 'South India Journey',
    sourceTag: 'JOY Holidays Trip Footage',
  },
  {
    id: 'tv-13',
    category: 'Tourist Bus Journey Videos',
    src: '/media/joy-travel-reel-3.mp4',
    poster: '/media/gallery-joy-bus-group.jpg',
    title: 'JOY Holidays Trip Reel 3',
    destination: 'South India Journey',
    sourceTag: 'JOY Holidays Trip Footage',
  },
  {
    id: 'tv-14',
    category: 'Tourist Bus Journey Videos',
    src: '/media/joy-travel-reel-4.mp4',
    poster: '/media/gallery-joy-bus-cliff.jpg',
    title: 'JOY Holidays Trip Reel 4',
    destination: 'South India Journey',
    sourceTag: 'JOY Holidays Trip Footage',
  },
  {
    id: 'tv-15',
    category: 'Tourist Bus Journey Videos',
    src: '/media/joy-travel-reel-5.mp4',
    poster: '/media/gallery-joy-bus-night-front.jpg',
    title: 'JOY Holidays Trip Reel 5',
    destination: 'South India Journey',
    sourceTag: 'JOY Holidays Trip Footage',
  },
];

function formatDuration(sec) {
  if (!Number.isFinite(sec) || sec <= 0) return 'HD Reel';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function TripVideoShowcase() {
  const trackRef = useRef(null);
  const [activeCat, setActiveCat] = useState('All Videos');
  const [durations, setDurations] = useState({});
  const [hoveredId, setHoveredId] = useState(null);
  const [modalVideo, setModalVideo] = useState(null);

  const visibleVideos =
    activeCat === 'All Videos'
      ? TRIP_VIDEOS
      : TRIP_VIDEOS.filter((v) => v.category === activeCat);

  const scrollTrack = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Travel Trip Video Showcase"
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-[#06172D] text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#FFC629] font-bold">
              <Film className="w-4 h-4" />
              <span>Authentic Joy Holidays Reels</span>
            </div>
            <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Travel Trip <span className="italic font-normal text-[#FFC629]">Video Showcase</span>
            </h2>
            <p className="text-sm sm:text-base text-[#EAF4FF]/80">
              Hover on desktop to preview or click any film to launch the fullscreen branded player.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll videos left"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#FFC629] hover:text-[#06172D] border border-white/15 flex items-center justify-center text-white transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll videos right"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#FFC629] hover:text-[#06172D] border border-white/15 flex items-center justify-center text-white transition-all"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 10 Video Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {VIDEO_CATEGORIES.map((cat) => {
            const active = activeCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.12em] transition-all border ${
                  active
                    ? 'bg-[#FFC629] text-[#06172D] border-[#FFC629]'
                    : 'bg-white/8 text-[#EAF4FF] border-white/15 hover:border-white/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Horizontal Scrolling Video Gallery */}
        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto py-4 pb-6 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {visibleVideos.map((vid) => {
            const isHovered = hoveredId === vid.id;
            return (
              <button
                key={vid.id}
                type="button"
                onMouseEnter={(e) => {
                  setHoveredId(vid.id);
                  const videoEl = e.currentTarget.querySelector('video');
                  if (videoEl) {
                    videoEl.muted = true;
                    videoEl.play().catch(() => {});
                  }
                }}
                onMouseLeave={(e) => {
                  setHoveredId(null);
                  const videoEl = e.currentTarget.querySelector('video');
                  if (videoEl) {
                    videoEl.pause();
                  }
                }}
                onClick={() =>
                  setModalVideo({
                    src: vid.src,
                    poster: vid.poster,
                    category: vid.category,
                    title: vid.title,
                    location: vid.destination,
                    note: vid.sourceTag,
                  })
                }
                data-cursor="PLAY"
                className={`snap-start shrink-0 w-[82vw] sm:w-[340px] lg:w-[380px] group relative rounded-[2rem] overflow-hidden bg-[#092A4C] border text-left transition-all duration-500 shadow-navy origin-center ${
                  isHovered
                    ? 'scale-[1.04] border-[#FFC629] z-20 shadow-[0_28px_70px_rgba(255,198,41,0.22)]'
                    : 'scale-100 border-white/15 hover:border-[#FFC629]'
                }`}
              >
                <div className="relative h-[430px] overflow-hidden">
                  <video
                    src={vid.src}
                    muted
                    loop
                    playsInline
                    preload="none"
                    poster={getOptimizedImageUrl(vid.poster, 800)}
                    onLoadedMetadata={(e) => {
                      const dur = e.currentTarget.duration;
                      setDurations((prev) => ({ ...prev, [vid.id]: formatDuration(dur) }));
                    }}
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                      isHovered ? 'scale-110' : 'scale-100'
                    }`}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#06172D] via-[#06172D]/20 to-[#06172D]/35 pointer-events-none" />

                  {/* Top Branded + Duration Labels */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#06172D]/75 backdrop-blur-md border border-white/15 text-[10px] uppercase tracking-[0.18em] text-white font-bold">
                      <ResponsiveImage
                        src="/joy-logo.jpg"
                        alt="JOY HOLIDAYS"
                        className="w-4 h-4 rounded-full object-cover"
                      />
                      <span>JOY HOLIDAYS</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#FFC629] text-[#06172D] text-[10px] font-bold uppercase tracking-wider">
                      {isHovered ? 'Playing' : durations[vid.id] || 'HD Reel'}
                    </span>
                  </div>

                  {/* Golden Play Trigger (fades out while video zooms & plays on hover) */}
                  <div
                    className={`absolute inset-0 flex items-center justify-center transition-all duration-300 pointer-events-none ${
                      isHovered ? 'opacity-0 scale-125' : 'opacity-100 scale-100'
                    }`}
                  >
                    <span className="w-16 h-16 rounded-full bg-[#FFC629] text-[#06172D] flex items-center justify-center shadow-2xl">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </div>

                  {/* Bottom Destination Info */}
                  <div className="absolute bottom-0 inset-x-0 p-6 space-y-1.5 pointer-events-none">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#FFC629] font-bold">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{vid.destination}</span>
                    </div>
                    <h3 className="font-editorial font-bold text-xl sm:text-2xl text-white leading-snug">
                      {vid.title}
                    </h3>
                    <div className="text-[11px] text-[#EAF4FF]/70">{vid.sourceTag}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <CinematicVideoModal item={modalVideo} onClose={() => setModalVideo(null)} />
    </section>
  );
}
