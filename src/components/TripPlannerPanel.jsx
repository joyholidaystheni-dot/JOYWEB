import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  MapPin,
  MessageCircle,
  Navigation,
  Sparkles,
  Users,
} from 'lucide-react';
import { DESTINATIONS, buildWhatsAppUrl } from '../data/joyData';
import { PACKAGE_CATEGORIES } from '../data/packagesData';
import { MagneticButton } from './MotionPrimitives';

const PICKUP_OPTIONS = [
  'Cumbum',
  'Theni',
  'Bodinayakanur',
  'Periyakulam',
  'Chinnamanur',
  'Uthamapalayam',
  'Madurai / Dindigul',
];

function AnimatedDropdown({ label, icon: Icon, value, options, onChange, placeholder }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#092A4C] font-bold mb-1.5">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between gap-2 px-3.5 py-3 rounded-xl bg-[#EAF4FF]/70 border text-left transition-all duration-200 ${
          open
            ? 'border-[#092A4C] bg-white shadow-[0_0_0_3px_rgba(255,198,41,0.35)]'
            : 'border-[#092A4C]/15 hover:border-[#092A4C]/40'
        }`}
      >
        <span className="flex items-center gap-2 min-w-0">
          <Icon className="w-4 h-4 text-[#092A4C] shrink-0" />
          <span className={`text-sm truncate ${value ? 'text-[#10243B] font-semibold' : 'text-slate-500'}`}>
            {value || placeholder}
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#092A4C] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 bottom-full mb-2 lg:bottom-auto lg:top-full lg:mt-1 max-h-56 overflow-y-auto rounded-2xl bg-white border border-[#092A4C]/15 shadow-2xl p-1.5 z-50"
          >
            {options.map((opt) => (
              <li key={opt}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-colors flex items-center justify-between ${
                    value === opt
                      ? 'bg-[#06172D] text-[#FFC629] font-semibold'
                      : 'text-[#10243B] hover:bg-[#EAF4FF]'
                  }`}
                >
                  <span>{opt}</span>
                  {value === opt && <CheckCircle2 className="w-3.5 h-3.5 text-[#FFC629]" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export function TripPlannerPanel({ preselectedDestination = '', preselectedCategory = '' }) {
  const [destination, setDestination] = useState(preselectedDestination || 'Kodaikanal');
  const [travelDate, setTravelDate] = useState('');
  const [travellers, setTravellers] = useState('25');
  const [category, setCategory] = useState(preselectedCategory || 'Family Tours');
  const [pickup, setPickup] = useState('Cumbum');
  const [error, setError] = useState('');
  const [submittedPreview, setSubmittedPreview] = useState(null);

  useEffect(() => {
    if (preselectedDestination) setDestination(preselectedDestination);
  }, [preselectedDestination]);

  useEffect(() => {
    if (preselectedCategory) setCategory(preselectedCategory);
  }, [preselectedCategory]);

  const destinationNames = DESTINATIONS.map((d) => d.name).concat(['Custom Multi-City Circuit']);
  const categoryNames = PACKAGE_CATEGORIES.slice(1);
  const todayStr = new Date().toISOString().split('T')[0];

  const handleFindJourney = (e) => {
    e.preventDefault();
    const countNum = Number(travellers);
    if (!destination) {
      setError('Please select a destination.');
      return;
    }
    if (!travelDate) {
      setError('Please pick your travel date.');
      return;
    }
    if (!Number.isFinite(countNum) || countNum < 1 || countNum > 500) {
      setError('Please enter a valid number of travellers (1–500).');
      return;
    }

    setError('');
    const msg =
      `Hello JOY HOLIDAYS! I would like to enquire about a journey:\n` +
      `• Destination: ${destination}\n` +
      `• Travel Date: ${travelDate}\n` +
      `• Number of Travellers: ${countNum}\n` +
      `• Package Category: ${category}\n` +
      `• Pickup Location: ${pickup}\n` +
      `Please share availability and quote.`;

    setSubmittedPreview({
      destination,
      travelDate,
      travellers: countNum,
      category,
      pickup,
      waUrl: buildWhatsAppUrl(msg),
    });
  };

  return (
    <div
      id="trip-planner"
      className="w-full max-w-6xl mx-auto rounded-3xl bg-white/95 backdrop-blur-xl border border-white/60 shadow-[0_30px_80px_rgba(6,23,45,0.42)] p-4 sm:p-6"
    >
      <form
        onSubmit={handleFindJourney}
        noValidate
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5 items-end"
      >
        <AnimatedDropdown
          label="Select Destination"
          icon={MapPin}
          value={destination}
          options={destinationNames}
          onChange={setDestination}
          placeholder="Destination"
        />

        <div>
          <label
            htmlFor="booking-travel-date"
            className="block text-[10px] uppercase tracking-[0.2em] text-[#092A4C] font-bold mb-1.5"
          >
            Travel Date
          </label>
          <div className="flex items-center px-3.5 py-3 rounded-xl bg-[#EAF4FF]/70 border border-[#092A4C]/15 focus-within:border-[#092A4C] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(255,198,41,0.35)] transition-all">
            <Calendar className="w-4 h-4 text-[#092A4C] shrink-0 mr-2" />
            <input
              id="booking-travel-date"
              type="date"
              min={todayStr}
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-[#10243B] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="booking-travellers"
            className="block text-[10px] uppercase tracking-[0.2em] text-[#092A4C] font-bold mb-1.5"
          >
            Number of Travellers
          </label>
          <div className="flex items-center px-3.5 py-3 rounded-xl bg-[#EAF4FF]/70 border border-[#092A4C]/15 focus-within:border-[#092A4C] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(255,198,41,0.35)] transition-all">
            <Users className="w-4 h-4 text-[#092A4C] shrink-0 mr-2" />
            <input
              id="booking-travellers"
              type="number"
              min="1"
              max="500"
              value={travellers}
              onChange={(e) => setTravellers(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-[#10243B] focus:outline-none"
            />
          </div>
        </div>

        <AnimatedDropdown
          label="Package Category"
          icon={Sparkles}
          value={category}
          options={categoryNames}
          onChange={setCategory}
          placeholder="Category"
        />

        <AnimatedDropdown
          label="Pickup Location"
          icon={Navigation}
          value={pickup}
          options={PICKUP_OPTIONS}
          onChange={setPickup}
          placeholder="Pickup"
        />

        <MagneticButton
          type="submit"
          className="w-full py-3.5 px-4 rounded-xl bg-[#06172D] hover:bg-[#092A4C] text-[#FFC629] font-extrabold text-xs uppercase tracking-[0.15em] shadow-lg transition-all"
        >
          <span>Find Your Journey</span>
        </MagneticButton>
      </form>

      {error && (
        <p role="alert" className="mt-3 text-xs text-rose-600 font-semibold">
          {error}
        </p>
      )}

      <AnimatePresence>
        {submittedPreview && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-[#092A4C]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="text-xs sm:text-sm text-[#10243B]">
              <span className="text-emerald-700 font-bold">Ready for WhatsApp:</span>{' '}
              <strong>{submittedPreview.destination}</strong> • {submittedPreview.travellers}{' '}
              travellers • {submittedPreview.category} from {submittedPreview.pickup} on{' '}
              {submittedPreview.travelDate}
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={submittedPreview.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-[0.14em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmittedPreview(null)}
                className="text-xs text-[#092A4C] hover:underline font-semibold"
              >
                Edit
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
