import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Compass, MapPin, MessageCircle } from 'lucide-react';
import { BRAND, DESTINATIONS, NAV_LINKS, buildWhatsAppUrl } from '../data/joyData';
import { PACKAGE_CATEGORIES } from '../data/packagesData';
import { MagneticButton } from './MotionPrimitives';
import { ResponsiveImage } from './ResponsiveImage';

export function Navbar({
  activeSection,
  onNavigate,
  onOpenPlanner,
  onSelectDestinationFilter,
  onSelectPackageCategory,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const sentinel = document.getElementById('scroll-top-sentinel');
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    onNavigate(id);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 pt-4 px-4 sm:px-8 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 relative">
          {/* Spacer on xl to help center the floating pill */}
          <div className="hidden xl:block w-52" />

          {/* Centered Floating Glass Pill Navigation */}
          <nav
            aria-label="Primary Navigation"
            onMouseLeave={() => setOpenDropdown(null)}
            className={`pointer-events-auto mx-auto transition-all duration-500 flex items-center justify-between gap-3 sm:gap-5 rounded-full px-3 sm:px-5 py-2 border shadow-[0_20px_50px_rgba(6,23,45,0.45)] ${scrolled
              ? 'bg-[#06172D]/92 backdrop-blur-xl border-white/15'
              : 'bg-[#06172D]/75 backdrop-blur-xl border-white/15'
              }`}
          >
            {/* Brand Logo */}
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2.5 text-left group focus:outline-none pr-1"
            >
              <motion.div
                whileHover={{ rotate: 12, scale: 1.06 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#FFC629]/60 shadow"
              >
                <ResponsiveImage
                  src="/joy-logo.jpg"
                  alt="JOY HOLIDAYS Theni Logo"
                  loading="eager"
                  sizes="36px"
                  className="w-full h-full rounded-full object-cover"
                />
              </motion.div>
              <span className="font-display font-extrabold text-xs sm:text-sm tracking-[0.08em] text-white whitespace-nowrap">
                JOY.HOLIDAYS
              </span>
            </button>

            {/* Desktop Links */}
            <ul className="hidden lg:flex items-center gap-0.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li
                    key={link.id}
                    className="relative"
                    onMouseEnter={() => link.hasDropdown && setOpenDropdown(link.id)}
                  >
                    <button
                      type="button"
                      onClick={() => handleNavClick(link.id)}
                      className={`relative px-3 py-1.5 text-xs font-medium transition-colors rounded-full inline-flex items-center gap-1 ${isActive ? 'text-white' : 'text-[#EAF4FF]/75 hover:text-white'
                        }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeNavPill"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-white/15 border border-white/15 -z-10"
                        />
                      )}
                      <span>{link.label}</span>
                      {link.hasDropdown && (
                        <ChevronDown
                          className={`w-3 h-3 transition-transform ${openDropdown === link.id ? 'rotate-180 text-[#FFC629]' : ''
                            }`}
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {link.hasDropdown && openDropdown === link.id && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.16 }}
                          className="absolute left-0 top-full mt-3 w-72 rounded-2xl bg-[#06172D]/95 backdrop-blur-xl border border-white/15 shadow-2xl p-3 z-50"
                        >
                          <div className="text-[10px] uppercase tracking-[0.22em] text-[#FFC629] font-bold px-2.5 pb-2 border-b border-white/10 mb-2">
                            {link.id === 'destinations' ? 'Top Destinations' : 'Tour Categories'}
                          </div>
                          <div className="grid grid-cols-2 gap-1 max-h-64 overflow-y-auto">
                            {link.id === 'destinations'
                              ? DESTINATIONS.map((d) => (
                                <button
                                  key={d.id}
                                  type="button"
                                  onClick={() => {
                                    setOpenDropdown(null);
                                    onSelectDestinationFilter?.(d.name);
                                  }}
                                  className="text-left px-2.5 py-1.5 rounded-lg text-xs text-[#EAF4FF] hover:bg-white/10 hover:text-[#FFC629] transition-colors truncate"
                                >
                                  {d.name}
                                </button>
                              ))
                              : PACKAGE_CATEGORIES.slice(1).map((cat) => (
                                <button
                                  key={cat}
                                  type="button"
                                  onClick={() => {
                                    setOpenDropdown(null);
                                    onSelectPackageCategory?.(cat);
                                  }}
                                  className="text-left px-2.5 py-1.5 rounded-lg text-xs text-[#EAF4FF] hover:bg-white/10 hover:text-[#FFC629] transition-colors truncate"
                                >
                                  {cat}
                                </button>
                              ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            {/* Inside-Pill BOOK A TRIP CTA */}
            <div className="flex items-center gap-2">
              <MagneticButton
                onClick={onOpenPlanner}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 hover:bg-[#FFC629] text-white hover:text-[#06172D] border border-white/20 hover:border-[#FFC629] text-[11px] font-bold uppercase tracking-[0.12em] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Book A Trip</span>
              </MagneticButton>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="lg:hidden relative w-9 h-9 rounded-full bg-white/10 border border-white/20 text-white flex flex-col items-center justify-center gap-1"
              >
                <motion.span
                  animate={mobileOpen ? { rotate: 45, y: 3 } : { rotate: 0, y: 0 }}
                  className="w-4 h-[1.5px] bg-white block origin-center"
                />
                <motion.span
                  animate={mobileOpen ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }}
                  className="w-4 h-[1.5px] bg-white block origin-center"
                />
              </button>
            </div>
          </nav>

          {/* Top-Right Location Badge */}
          <div className="pointer-events-auto hidden xl:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#06172D]/70 backdrop-blur-md border border-white/15 text-[11px] text-[#EAF4FF]/90 font-medium whitespace-nowrap">
            <MapPin className="w-3.5 h-3.5 text-[#FFC629]" />
            <span>Cumbum • Theni District • Tamil Nadu</span>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden bg-[#06172D] flex flex-col justify-between pt-24 pb-24 px-6 overflow-y-auto"
          >
            <div className="space-y-2">
              <div className="text-[11px] uppercase tracking-[0.28em] text-[#FFC629] font-bold mb-4">
                JOY HOLIDAYS • Cumbum &amp; Theni
              </div>
              {NAV_LINKS.map((link, idx) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full flex items-center justify-between py-3.5 border-b border-white/10 text-left ${activeSection === link.id ? 'text-[#FFC629]' : 'text-white'
                    }`}
                >
                  <span className="font-editorial text-2xl sm:text-3xl font-semibold">
                    {link.label}
                  </span>
                  <span className="text-xs font-mono text-white/40">0{idx + 1}</span>
                </motion.button>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#EAF4FF]/70">
                {BRAND.location}
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Hello JOY HOLIDAYS! I would like to plan a journey from Cumbum/Theni.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2.5"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
