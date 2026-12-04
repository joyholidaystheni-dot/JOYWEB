import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ResponsiveImage } from './ResponsiveImage';
import { ArrowRight, Calendar, Compass, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/joyData';
import { MagneticButton } from './MotionPrimitives';

const FEATURED_CIRCUITS = [
  {
    id: 'kerala-triangle',
    title: 'Munnar – Thekkady – Vagamon Grand Circuit',
    duration: '3 Days / 2 Nights',
    origin: 'Cumbum • Theni • Bodinayakanur',
    packageSlug: 'kerala-hill-triangle',
    days: [
      {
        day: 'Day 01',
        label: 'Bodimettu Ascent & Munnar Tea Valleys',
        location: 'Munnar, Idukki • 1,600 m',
        summary:
          'Depart Cumbum Valley at dawn through the misty Bodimettu pass. Explore sculpted emerald tea estates, Mattupetty Dam, Echo Point, and Kundala Lake.',
        highlights: ['Bodimettu Cloud Viewpoint', 'Mattupetty & Echo Point', 'Evening Tea Bazaar'],
        image: '/media/gallery-3.jpg',
      },
      {
        day: 'Day 02',
        label: 'Top Station Sunrise & Periyar Spice Trails',
        location: 'Thekkady, Periyar • 900 m',
        summary:
          'Catch cloud-level sunrise at Top Station before descending toward Thekkady’s aromatic cardamom plantations and tranquil Periyar Lake wildlife safari.',
        highlights: ['Top Station Horizon', 'Periyar Lake Boating', 'Spice Plantation Walk'],
        image: '/media/gallery-5.jpg',
      },
      {
        day: 'Day 03',
        label: 'Vagamon Pine Meadows & Kumily Return',
        location: 'Vagamon, Kerala • 1,200 m',
        summary:
          'Walk Vagamon’s rolling green grasslands, pine forests, and Kurishumala ridge before cruising home smoothly through Kumily straight back to Cumbum.',
        highlights: ['Vagamon Pine Forest', 'Parunthumpara Cliff Views', 'Evening Drop in Theni'],
        image: '/media/gallery-2.jpg',
      },
    ],
  },
  {
    id: 'kodaikanal-retreat',
    title: 'Kodaikanal & Mannavanur Cloud Escape',
    duration: '2 Days / 1 Night',
    origin: 'Theni • Periyakulam • Cumbum',
    packageSlug: 'kodaikanal-family-retreat',
    days: [
      {
        day: 'Day 01',
        label: 'Silver Cascade & Coaker’s Walk Mist',
        location: 'Kodaikanal • 2,133 m',
        summary:
          'Climb the scenic ghat road past Silver Cascade Falls, stroll along misty Coaker’s Walk, Bryant Park botanical gardens, and enjoy lakeside boating.',
        highlights: ['Silver Cascade Falls', 'Coaker’s Walk & Lake', 'Evening Campfire Stay'],
        image: '/media/kodaikanal-trip.jpg',
      },
      {
        day: 'Day 02',
        label: 'Pine Forest, Guna Caves & Mannavanur',
        location: 'Poombarai & Mannavanur',
        summary:
          'Experience towering pine avenues, Pillar Rocks, Guna Caves, and serene Mannavanur sheep-farm meadows before descending comfortably home.',
        highlights: ['Pillar Rocks & Pine Woods', 'Poombarai Terraced Village', 'Mannavanur Lake'],
        image: '/media/gallery-4.jpg',
      },
    ],
  },
];

export function FeaturedItinerarySection({ onOpenPackage }) {
  const [circuitIdx, setCircuitIdx] = useState(0);
  const [activeDayIdx, setActiveDayIdx] = useState(0);

  const circuit = FEATURED_CIRCUITS[circuitIdx];
  const currentDay = circuit.days[activeDayIdx] || circuit.days[0];

  const handleSwitchCircuit = (idx) => {
    setCircuitIdx(idx);
    setActiveDayIdx(0);
  };

  return (
    <section
      aria-label="Featured Tour and Day-by-Day Itinerary"
      className="cv-auto relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-[#EAF4FF] text-[#10243B] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Editorial Section Header + Circuit Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold">
              <Compass className="w-4 h-4 text-[#FFC629]" />
              <span>Featured Editorial Tour &amp; Itinerary</span>
            </div>
            <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-[#06172D] tracking-tight">
              Day-By-Day <span className="italic font-normal text-[#092A4C]">Journey Blueprint</span>
            </h2>
            <p className="text-sm sm:text-base text-[#10243B]/75">
              Select a day below to preview each leg of our signature routes departing Cumbum &amp; Theni.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FEATURED_CIRCUITS.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => handleSwitchCircuit(idx)}
                className={`px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] transition-all border ${
                  idx === circuitIdx
                    ? 'bg-[#06172D] text-[#FFC629] border-[#06172D] shadow-md'
                    : 'bg-white text-[#092A4C] border-[#092A4C]/15 hover:border-[#092A4C]/40'
                }`}
              >
                {c.title.split(' ')[0]} Circuit ({c.duration.split('/')[0].trim()})
              </button>
            ))}
          </div>
        </div>

        {/* Split Editorial Itinerary Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-[2.25rem] p-5 sm:p-8 lg:p-10 border border-[#092A4C]/12 shadow-editorial">
          {/* Left Interactive Day Tabs & Route Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#092A4C] font-bold">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF4FF]">
                <Calendar className="w-3.5 h-3.5" />
                <span>{circuit.duration}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF4FF]">
                <MapPin className="w-3.5 h-3.5" />
                <span>{circuit.origin}</span>
              </span>
            </div>

            <h3 className="font-editorial text-2xl sm:text-4xl font-bold text-[#06172D] leading-tight">
              {circuit.title}
            </h3>

            {/* Day Stepper Buttons */}
            <div className="flex flex-wrap gap-2">
              {circuit.days.map((d, idx) => {
                const active = idx === activeDayIdx;
                return (
                  <button
                    key={d.day}
                    type="button"
                    onClick={() => setActiveDayIdx(idx)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-[0.14em] transition-all border ${
                      active
                        ? 'bg-[#FFC629] text-[#06172D] border-[#FFC629] shadow'
                        : 'bg-[#EAF4FF]/60 text-[#092A4C] border-[#092A4C]/10 hover:bg-[#EAF4FF]'
                    }`}
                  >
                    {d.day}
                  </button>
                );
              })}
            </div>

            {/* Animated Active Day Details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${circuit.id}-${currentDay.day}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="space-y-4 pt-2 border-t border-[#092A4C]/10"
              >
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#092A4C] font-bold">
                  {currentDay.day} • {currentDay.location}
                </div>
                <h4 className="font-display text-xl sm:text-2xl font-extrabold text-[#06172D]">
                  {currentDay.label}
                </h4>
                <p className="text-sm sm:text-base text-[#10243B]/80 leading-relaxed">
                  {currentDay.summary}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {currentDay.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="px-3 py-1 rounded-full bg-[#EAF4FF] text-[#06172D] text-xs font-semibold"
                    >
                      {hl}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-2 flex flex-wrap gap-3">
              <MagneticButton
                onClick={() => onOpenPackage?.(circuit.packageSlug)}
                className="px-6 py-3.5 rounded-full bg-[#06172D] hover:bg-[#092A4C] text-[#FFC629] font-bold text-xs uppercase tracking-[0.14em] gap-2 shadow-lg"
              >
                <span>View Full Package</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <a
                href={buildWhatsAppUrl(
                  `Hello JOY HOLIDAYS! I'd like to enquire about "${circuit.title}" (${circuit.duration}) departing from Cumbum/Theni.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire Now</span>
              </a>
            </div>
          </div>

          {/* Right Animated Photography Transition */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[1.75rem] overflow-hidden aspect-[4/3] bg-[#06172D] shadow-navy">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentDay.image}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <ResponsiveImage
                    src={currentDay.image}
                    alt={`${currentDay.label} — ${currentDay.location}`}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#06172D]/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#FFC629] font-bold">
                    {currentDay.day}
                  </div>
                  <div className="font-editorial font-bold text-lg">{currentDay.location}</div>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-semibold">
                  Enquire for Price
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
