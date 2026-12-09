import React, { useEffect, useRef, useState } from 'react';
import { getOptimizedImageUrl, ResponsiveImage } from './ResponsiveImage';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Compass,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BRAND, NAV_LINKS, buildWhatsAppUrl } from '../data/joyData';
import { MagneticButton } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function FinalCTAAndFooter({ onPlanJourney, onNavigate, onNavigatePath }) {
  const ctaRef = useRef(null);
  const videoRef = useRef(null);
  const [ctaInView, setCtaInView] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.final-cta-bg',
        { scale: 1.1 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.from('.final-cta-reveal', {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 74%',
          once: true,
        },
      });
    }, ctaRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = ctaRef.current;
    const vid = videoRef.current;
    if (!el || !vid) return;

    vid.defaultMuted = true;
    vid.muted = true;
    vid.playsInline = true;

    const io = new IntersectionObserver(
      ([entry]) => {
        setCtaInView(entry.isIntersecting);
        if (!entry.isIntersecting && !vid.paused) vid.pause();
      },
      { threshold: 0.05 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (ctaInView) videoRef.current?.play().catch(() => {});
  }, [ctaInView]);

  return (
    <div className="relative bg-[#06172D] text-white">
      <section
        ref={ctaRef}
        className="relative min-h-[82vh] flex items-center justify-center px-4 sm:px-8 lg:px-12 py-28 overflow-hidden"
      >
        <div className="final-cta-bg absolute inset-0 -z-0 overflow-hidden bg-[#06172D]">
          <video
            ref={videoRef}
            autoPlay={ctaInView}
            loop
            muted
            playsInline
            preload="none"
            poster={getOptimizedImageUrl('/media/gallery-4.jpg', 800)}
            width="1280"
            height="720"
            className="w-full h-full object-cover opacity-55"
          >
            {ctaInView && (
              <source src="/media/6082271872706160624.mp4" type="video/mp4" />
            )}
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#06172D]/80 via-[#092A4C]/55 to-[#06172D]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="final-cta-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-[11px] uppercase tracking-[0.24em] text-[#FFC629] font-bold">
            <Compass className="w-3.5 h-3.5 animate-spin [animation-duration:18s]" />
            <span>{BRAND.name} • {BRAND.shortLocation}</span>
          </div>

          <h2 className="final-cta-reveal font-editorial font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.02]">
            EVERY JOURNEY <span className="italic text-[#FFC629]">BEGINS WITH JOY.</span>
          </h2>

          <p className="final-cta-reveal max-w-2xl mx-auto text-base sm:text-xl text-[#EAF4FF]/90">
            Let Joy Holidays turn your travel dreams into beautiful memories across Tamil Nadu &amp; Kerala.
          </p>

          <div className="final-cta-reveal pt-4 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              onClick={onPlanJourney}
              className="px-8 py-4 rounded-full bg-[#FFC629] hover:bg-[#ffd35c] text-[#06172D] font-extrabold text-xs sm:text-sm uppercase tracking-[0.15em] gap-2.5 shadow-xl"
            >
              <span>Plan Your Journey</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              href={buildWhatsAppUrl(
                'Hello JOY HOLIDAYS! I am ready to plan my next journey. Please connect with me.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm uppercase tracking-[0.15em] gap-2.5 shadow-xl"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book Via WhatsApp</span>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Editorial Navy Footer */}
      <footer className="border-t border-white/10 bg-[#041122] pt-16 pb-24 sm:pb-12 px-4 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <ResponsiveImage
                src="/joy-logo.jpg"
                alt="JOY HOLIDAYS Theni Logo"
                className="w-12 h-12 rounded-full object-cover border border-[#FFC629]/60 shadow-lg"
              />
              <div>
                <div className="font-editorial font-bold text-xl tracking-[0.16em] text-white">
                  {BRAND.name}
                </div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#FFC629] font-semibold">
                  {BRAND.tagline}
                </div>
              </div>
            </div>
            <p className="text-sm text-[#EAF4FF]/75 max-w-md leading-relaxed">
              Premium tourist coach rentals, family holidays, school excursions, college IV tours,
              and sacred Sabarimala yatras departing from Cumbum, Theni District.
            </p>
            <div className="flex items-center gap-3 pt-1 text-xs">
              <a
                href={BRAND.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full bg-white/8 hover:bg-[#FFC629] hover:text-[#06172D] transition-colors"
              >
                Instagram ({BRAND.instagramHandle})
              </a>
              <a
                href={BRAND.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full bg-white/8 hover:bg-[#FFC629] hover:text-[#06172D] transition-colors"
              >
                Facebook
              </a>
              <a
                href={BRAND.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full bg-white/8 hover:bg-[#FFC629] hover:text-[#06172D] transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs uppercase tracking-[0.2em] text-[#FFC629] font-bold">
              Explore
            </div>
            <ul className="space-y-2 text-sm text-[#EAF4FF]/75">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate?.(item.id)}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs uppercase tracking-[0.2em] text-[#FFC629] font-bold">
              Services &amp; Hubs
            </div>
            <ul className="space-y-2 text-sm text-[#EAF4FF]/75">
              {[
                { label: 'About JOY Holidays', path: '/about' },
                { label: 'Tourist Bus Rentals', path: '/bus-rentals' },
                { label: 'Tour Packages', path: '/tour-packages' },
                { label: 'College IV Tours', path: '/college-iv-tours' },
                { label: 'School Tours', path: '/school-tours' },
                { label: 'Party & DJ Bus', path: '/party-bus' },
                { label: 'Jeep Safari', path: '/jeep-safari' },
                { label: 'Travel Agency Cumbum', path: '/travel-agency-cumbum' },
                { label: 'Contact Us', path: '/contact' },
              ].map((hub) => (
                <li key={hub.path}>
                  <a
                    href={hub.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigatePath?.(hub.path);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {hub.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs uppercase tracking-[0.2em] text-[#FFC629] font-bold">
              Theni Desk &amp; Reservations
            </div>
            <ul className="space-y-3 text-sm text-[#EAF4FF]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FFC629] shrink-0 mt-0.5" />
                <span>{BRAND.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#FFC629] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, '')}`} className="hover:text-white">
                    {BRAND.phoneDisplay}
                  </a>
                  <a
                    href={`tel:${BRAND.secondaryPhoneDisplay.replace(/\s+/g, '')}`}
                    className="hover:text-white"
                  >
                    {BRAND.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FFC629] shrink-0" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                  {BRAND.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EAF4FF]/50">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>{BRAND.location}</p>
        </div>
      </footer>
    </div>
  );
}
