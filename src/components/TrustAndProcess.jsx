import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, Compass, Shield } from 'lucide-react';
import { PROCESS_STEPS, TRUST_PILLARS } from '../data/joyData';

gsap.registerPlugin(ScrollTrigger);

export function TrustAndProcess() {
  const sectionRef = useRef(null);
  const progressLineRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.verified-count-num').forEach((el) => {
        const target = parseInt(el.dataset.target || '0', 10);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.3,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.val));
          },
        });
      });

      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.process-timeline-wrap',
              start: 'top 76%',
              end: 'bottom 60%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.process-step-card', {
        y: 28,
        opacity: 0,
        stagger: 0.14,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.process-timeline-wrap', start: 'top 78%', once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-white text-[#10243B]"
    >
      <div className="max-w-7xl mx-auto space-y-24">
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold">
                <Shield className="w-4 h-4 text-[#FFC629]" />
                <span>Why Travellers Choose Joy Holidays</span>
              </div>
              <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-[#06172D] tracking-tight">
                Promise Of <span className="italic font-normal text-[#092A4C]">Care &amp; Craft</span>
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#10243B]/75">
              Rooted in Cumbum hospitality—built on safety, punctuality, and transparent planning.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.label}
                className="p-6 sm:p-7 rounded-3xl bg-[#EAF4FF] border border-[#092A4C]/12 hover:border-[#092A4C]/35 transition-colors space-y-3"
              >
                <div className="font-editorial text-3xl sm:text-4xl font-bold text-[#06172D] flex items-baseline gap-1">
                  {pillar.isNumeric ? (
                    <>
                      <span className="verified-count-num" data-target={pillar.code}>
                        {pillar.code}
                      </span>
                      <span className="text-[#092A4C]">{pillar.suffix || ''}</span>
                    </>
                  ) : (
                    <span>{pillar.code}</span>
                  )}
                </div>
                <div className="font-display font-bold text-lg text-[#06172D]">{pillar.label}</div>
                <p className="text-xs sm:text-sm text-[#10243B]/75 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="process-timeline-wrap space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold">
              <Compass className="w-4 h-4 text-[#FFC629]" />
              <span>How It Works</span>
            </div>
            <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-[#06172D] tracking-tight">
              Three Steps To <span className="italic font-normal text-[#092A4C]">Departure</span>
            </h2>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[2px] bg-[#092A4C]/15 overflow-hidden"
            >
              <div
                ref={progressLineRef}
                className="w-full h-full origin-left bg-gradient-to-r from-[#06172D] via-[#FFC629] to-[#092A4C]"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 relative z-10">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="process-step-card p-7 sm:p-8 rounded-3xl bg-white border border-[#092A4C]/12 shadow-editorial space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#06172D] text-[#FFC629] flex items-center justify-center font-mono font-bold text-base">
                      {item.step}
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs uppercase tracking-[0.22em] text-[#092A4C] font-bold">
                      {item.step} – {item.title}
                    </div>
                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#06172D]">
                      {item.subtitle}
                    </h3>
                  </div>

                  <p className="text-sm text-[#10243B]/75 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
