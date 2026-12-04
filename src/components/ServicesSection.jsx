import React, { useEffect, useRef } from 'react';
import { ResponsiveImage } from './ResponsiveImage';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/joyData';
import { MagneticButton } from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function ServicesSection({ onSelectCategory }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.split-service-row').forEach((row) => {
        const mask = row.querySelector('.split-service-mask');
        const textItems = row.querySelectorAll('.split-service-stagger');

        if (mask) {
          gsap.fromTo(
            mask,
            { clipPath: 'inset(10% 0% 10% 0% round 2rem)', opacity: 0.4 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 2rem)',
              opacity: 1,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 80%',
                once: true,
              },
            }
          );
        }

        if (textItems.length) {
          gsap.from(textItems, {
            y: 24,
            opacity: 0,
            stagger: 0.08,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 78%',
              once: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-[#EAF4FF] text-[#10243B]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold">
            <Sparkles className="w-4 h-4 text-[#FFC629]" />
            <span>Editorial Service Showcase</span>
          </div>
          <h2 className="font-editorial font-bold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-[#06172D]">
            Crafted For <span className="italic font-normal text-[#092A4C]">Every Traveller</span>
          </h2>
          <p className="text-[#10243B]/75 text-sm sm:text-base leading-relaxed">
            Alternating comfort-first group formats designed for families, schools, college IV
            batches, Sabarimala devotees, and private coach charters.
          </p>
        </div>

        {/* Dedicated 5 Trip-Type Horizontal Rail (Touch Scroll-Snap on Mobile) */}
        <div className="flex gap-4 overflow-x-auto pb-8 mb-10 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[
            { label: 'Family Trips', cat: 'Family Tours', img: '/media/family-trip.jpg', tag: 'Comfort' },
            { label: 'College IV', cat: 'College IV Tours', img: '/media/college-iv-trip.jpg', tag: 'Campus' },
            { label: 'School Trips', cat: 'School Trips', img: '/media/school-trip.jpg', tag: 'Safety First' },
            { label: 'Pilgrimage Tours', cat: 'Sabarimala Trips', img: '/media/sabarimala-trip.jpg', tag: 'Sacred Yatra' },
            { label: 'Tourist Bus Experiences', cat: 'Tourist Bus Rental', img: '/media/joy-bus-night.jpg', tag: 'Charter' },
          ].map((rail) => (
            <button
              key={rail.label}
              type="button"
              onClick={() => onSelectCategory?.(rail.cat)}
              className="snap-start shrink-0 w-[68vw] sm:w-56 p-3 rounded-2xl bg-white border border-[#092A4C]/12 hover:border-[#092A4C] shadow-sm text-left flex items-center gap-3 group transition-all"
            >
              <ResponsiveImage
                src={rail.img}
                alt={rail.label}
                loading="lazy"
                className="w-12 h-12 rounded-xl object-cover shrink-0 group-hover:scale-105 transition-transform"
              />
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-wider text-[#092A4C] font-bold">
                  {rail.tag}
                </div>
                <div className="font-display font-bold text-xs sm:text-sm text-[#06172D] truncate">
                  {rail.label}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Alternating Split-Screen Editorial Service Showcases */}
        <div className="space-y-16 sm:space-y-24">
          {SERVICES.map((service, idx) => {
            const imageFirst = idx % 2 === 0;
            return (
              <article
                key={service.id}
                className="split-service-row grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Image Half */}
                <div
                  className={`lg:col-span-6 ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="split-service-mask relative rounded-[2rem] overflow-hidden shadow-editorial aspect-[16/11] bg-[#06172D] group">
                    <ResponsiveImage
                      src={service.image}
                      alt={`${service.title} — Joy Holidays Cumbum`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-5 left-5 px-4 py-1.5 rounded-full bg-white/92 text-[#06172D] text-[10px] uppercase tracking-[0.2em] font-bold shadow">
                      {service.tag}
                    </div>
                  </div>
                </div>

                {/* Content Half */}
                <div
                  className={`lg:col-span-6 space-y-5 ${imageFirst ? 'lg:order-2 lg:pl-6' : 'lg:order-1 lg:pr-6'
                    }`}
                >
                  <div className="split-service-stagger flex items-center gap-3 text-xs font-mono text-[#092A4C] font-bold">
                    <span className="px-2.5 py-1 rounded-full bg-white border border-[#092A4C]/15">
                      0{idx + 1}
                    </span>
                    <span className="uppercase tracking-[0.22em]">{service.subtitle}</span>
                  </div>

                  <h3 className="split-service-stagger font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#06172D]">
                    {service.title}
                  </h3>

                  <p className="split-service-stagger text-sm sm:text-base text-[#10243B]/80 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="split-service-stagger space-y-2 pt-2">
                    {service.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-center gap-2.5 text-sm text-[#10243B] font-medium"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#06172D] text-[#FFC629] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="split-service-stagger pt-3 flex flex-wrap items-center gap-3">
                    <MagneticButton
                      onClick={() => onSelectCategory?.(service.categoryLink)}
                      className="px-6 py-3.5 rounded-full bg-[#06172D] hover:bg-[#092A4C] text-[#FFC629] font-bold text-xs uppercase tracking-[0.15em] gap-2 shadow-lg"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </MagneticButton>

                    <a
                      href={buildWhatsAppUrl(
                        `Hello JOY HOLIDAYS! I am interested in ${service.title} packages departing from Cumbum/Theni.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 rounded-full bg-white hover:bg-[#06172D] text-[#06172D] hover:text-white border border-[#092A4C]/20 font-bold text-xs uppercase tracking-[0.15em] transition-colors"
                    >
                      WhatsApp Enquiry
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
