import React, { useEffect, useRef, useState } from 'react';
import { getOptimizedImageUrl, ResponsiveImage } from './ResponsiveImage';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Compass,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

/**
 * Reusable Branded HTML5 Video Player with Midnight Navy, Golden Yellow, and White UI:
 * - Offscreen auto-pause via IntersectionObserver
 * - Lazy metadata loading & poster fallback
 * - Progress bar, Play/Pause, Click-to-Unmute, and Fullscreen trigger
 */
export function BrandedVideoPlayer({
  src,
  poster,
  title,
  subtitle,
  autoPlay = false,
  loop = true,
  className = '',
  aspectClass = 'aspect-video',
  onOpenFullscreen,
  showBadge = true,
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    const vid = videoRef.current;
    if (!el || !vid) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (!entry.isIntersecting && !vid.paused) {
          vid.pause();
          setIsPlaying(false);
        } else if (entry.isIntersecting && autoPlay && vid.paused) {
          vid.play().then(() => setIsPlaying(true)).catch(() => {});
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [autoPlay]);

  const togglePlay = (e) => {
    e?.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e?.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    setProgress((vid.currentTime / vid.duration) * 100);
  };

  const handleSeek = (e) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    vid.currentTime = pct * vid.duration;
    setProgress(pct * 100);
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#06172D] group ${aspectClass} ${className}`}
    >
      {!isLoaded && (
        <div className="absolute inset-0 bg-[#092A4C]/40 animate-pulse pointer-events-none" />
      )}

      <video
        ref={videoRef}
        src={src}
        poster={getOptimizedImageUrl(poster, 800)}
        autoPlay={autoPlay && isInView}
        loop={loop}
        muted={isMuted}
        playsInline
        preload="none"
        width="1280"
        height="720"
        onLoadedData={() => setIsLoaded(true)}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => !loop && setIsPlaying(false)}
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#06172D]/85 via-transparent to-[#06172D]/30 pointer-events-none" />

      {/* Subtle Corner Branded Badge */}
      {showBadge && (
        <div className="absolute top-4 left-4 flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#06172D]/75 backdrop-blur-md border border-white/15 pointer-events-none">
          <ResponsiveImage
            src="/joy-logo.jpg"
            alt="JOY HOLIDAYS"
            className="w-5 h-5 rounded-full object-cover"
          />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">
            JOY HOLIDAYS
          </span>
        </div>
      )}

      {/* Center Play Overlay when Paused */}
      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Play ${title || 'video'}`}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="w-16 h-16 rounded-full bg-[#FFC629] text-[#06172D] flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110">
            <Play className="w-6 h-6 fill-current ml-0.5" />
          </span>
        </button>
      )}

      {/* Bottom Controls Bar */}
      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 space-y-2.5 z-10">
        {(title || subtitle) && (
          <div className="pointer-events-none">
            {subtitle && (
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#FFC629] font-bold">
                {subtitle}
              </div>
            )}
            {title && (
              <div className="font-editorial font-bold text-lg sm:text-xl text-white">
                {title}
              </div>
            )}
          </div>
        )}

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-[#FFC629] text-white hover:text-[#06172D] flex items-center justify-center transition-colors shrink-0"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          {/* Progress Bar */}
          <div
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            onClick={handleSeek}
            className="flex-1 h-1.5 rounded-full bg-white/25 cursor-pointer overflow-hidden"
          >
            <div
              className="h-full bg-[#FFC629] transition-[width] duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-[#FFC629] text-white hover:text-[#06172D] flex items-center justify-center transition-colors shrink-0"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>

          {onOpenFullscreen && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenFullscreen();
              }}
              aria-label="Open fullscreen video player"
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-[#FFC629] text-white hover:text-[#06172D] flex items-center justify-center transition-colors shrink-0"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Fullscreen Cinematic Video Player Modal shared by Owner Intro & Travel Trip Showcase
 */
export function CinematicVideoModal({ item, onClose }) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-[#06172D]/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen video player"
            className="fixed top-5 right-5 z-20 w-11 h-11 rounded-full bg-white text-[#06172D] hover:bg-[#FFC629] flex items-center justify-center shadow-2xl transition-colors"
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
            <div className="flex items-center justify-between px-1">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#FFC629] font-bold">
                <Compass className="w-4 h-4" />
                <span>JOY HOLIDAYS • {item.category || 'Cinematic Film'}</span>
              </div>
              {item.note && (
                <span className="text-[11px] text-[#EAF4FF]/70">{item.note}</span>
              )}
            </div>

            <div className="rounded-3xl overflow-hidden bg-black border border-white/15 shadow-2xl">
              <video
                src={item.src}
                poster={getOptimizedImageUrl(item.poster, 800)}
                controls
                autoPlay
                playsInline
                preload="none"
                width="1280"
                height="720"
                className="w-full max-h-[75vh] object-contain"
              />
            </div>

            <div className="px-1">
              <h3 className="font-editorial text-2xl font-bold text-white">{item.title}</h3>
              {item.location && (
                <p className="text-xs uppercase tracking-[0.18em] text-[#FFC629] mt-0.5">
                  {item.location}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
