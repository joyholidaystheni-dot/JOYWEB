import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/joyData';

const HOMEPAGE_FAQS = [
  {
    q: 'Where does Joy Holidays operate pickups from?',
    a: 'Our primary base is Cumbum in Theni District, Tamil Nadu. We regularly coordinate doorstep and group pickups across Cumbum, Theni, Bodinayakanur, Periyakulam, Chinnamanur, Uthamapalayam, Madurai, and Dindigul.',
  },
  {
    q: 'What types of tour packages and bus rentals do you offer?',
    a: 'We organize Family Tours, College Industrial Visit (IV) Tours, School Excursions, Sabarimala & South India Pilgrimages, Weekend & One-Day Escapes, Group Tours, and Private Tourist Bus / Traditional Coach Charters.',
  },
  {
    q: 'How do pricing and availability work?',
    a: 'Because group sizes, vehicle preferences, stay options, and travel dates vary for every trip, we provide transparent customized quotations ("Enquire for Price") rather than generic flat rates. Send your dates and headcount via our Trip Finder or WhatsApp for a tailored quote.',
  },
  {
    q: 'Can we customize a multi-city itinerary across Tamil Nadu, Kerala, and Karnataka?',
    a: 'Yes! Whether you want a 3-day Munnar–Thekkady–Vagamon circuit, Alleppey houseboats paired with Wayanad, or a Bangalore–Mysore–Coorg–Wonderla tour, our team designs routes around your exact schedule.',
  },
  {
    q: 'How far in advance should school, college IV, or Sabarimala groups book?',
    a: 'For peak holiday seasons, college IV months, and Sabarimala Mandala/Makaravilakku dates, we recommend reaching out 2 to 4 weeks ahead so we can lock in your preferred dates and coach.',
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      aria-label="Frequently Asked Questions"
      className="cv-auto relative py-20 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white text-[#10243B] border-t border-[#092A4C]/10"
    >
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold">
            <HelpCircle className="w-4 h-4 text-[#FFC629]" />
            <span>Common Questions</span>
          </div>
          <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-[#06172D] tracking-tight">
            Planning <span className="italic font-normal text-[#092A4C]">Clarity</span>
          </h2>
        </div>

        <div className="space-y-3">
          {HOMEPAGE_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-[#EAF4FF]/60 border border-[#092A4C]/12 overflow-hidden transition-colors hover:border-[#092A4C]/30"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-display font-bold text-base sm:text-lg text-[#06172D]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#092A4C] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 text-sm sm:text-base text-[#10243B]/80 leading-relaxed border-t border-[#092A4C]/10">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-2">
          <a
            href={buildWhatsAppUrl('Hello JOY HOLIDAYS! I have a question about booking a trip.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#06172D] hover:text-[#092A4C] underline"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>Have another question? Ask our Cumbum desk on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
