import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/joyData';

const HOMEPAGE_FAQS = [
  {
    q: 'Which travel services does JOY Holidays provide in Theni?',
    a: 'JOY Holidays provides tourist bus rentals, family and group tour packages, college industrial visit (IV) tours, school educational trips, corporate tours, party and DJ bus rentals, jeep safari adventure trips, and customized domestic and international holiday itineraries.',
  },
  {
    q: 'Does JOY Holidays offer tourist bus rentals?',
    a: 'Yes. JOY Holidays offers private tourist bus rentals and charter coaches from Theni with pickups available across Cumbum and surrounding towns for hill-station trips, weddings, pilgrimages, and institutional excursions.',
  },
  {
    q: 'What bus seating capacities are available?',
    a: 'JOY Holidays arranges vehicles and tourist coaches matched to your group size, including minibuses, luxury tourist coaches, traditional coaches, and multi-seater buses for families, school batches, and large college departments. Contact our WhatsApp desk with your exact headcount to confirm vehicle availability.',
  },
  {
    q: 'Does JOY Holidays arrange college IV tours?',
    a: 'Yes. We organize custom college Industrial Visit (IV) tours to Bangalore, Mysore, Coorg, Kochi, Wonderla, Goa, and Tamil Nadu destinations with coach transport, stay coordination, and scheduled group halts.',
  },
  {
    q: 'Does JOY Holidays provide school educational trips?',
    a: 'Yes. JOY Holidays organizes teacher-supervised school excursions and one-day educational trips with punctual route schedules, ghat-experienced drivers, and vetted group stopovers.',
  },
  {
    q: 'Can families book customized tour packages?',
    a: 'Yes. Families can customize destinations, travel dates, vehicle type, hotel options, and sightseeing pace for elder- and kid-friendly holidays across Tamil Nadu, Kerala, Karnataka, and beyond.',
  },
  {
    q: 'Does JOY Holidays serve Cumbum?',
    a: 'Yes. Alongside Theni, JOY Holidays provides direct trip pickups, tourist bus departures, and tour coordination for travellers in Cumbum, Bodinayakanur, Periyakulam, Andipatti, Uthamapalayam, and Chinnamanur.',
  },
  {
    q: 'Are domestic and international tour packages available?',
    a: 'Yes. We coordinate South India and North India domestic holiday tours (Kerala, Kodaikanal, Ooty, Goa, Mysore, Coorg, Manali, Kashmir, Rajasthan) as well as international packages including Dubai, Singapore, Malaysia, Thailand, Bali, Maldives, and Sri Lanka.',
  },
  {
    q: 'Does JOY Holidays provide party bus services?',
    a: 'Yes. JOY Holidays offers illuminated coach charters with music and lighting setups for friend groups, campus farewells, club celebrations, and special group outings departing from Theni and Cumbum.',
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="cv-auto relative py-20 sm:py-24 px-4 sm:px-8 lg:px-12 bg-white text-[#10243B] border-t border-[#092A4C]/10"
    >
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold">
            <HelpCircle className="w-4 h-4 text-[#FFC629]" />
            <span>Answers for Travellers in Theni &amp; Cumbum</span>
          </div>
          <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-[#06172D] tracking-tight">
            Frequently Asked <span className="italic font-normal text-[#092A4C]">Questions</span>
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
            href={buildWhatsAppUrl('Hello JOY Holidays! I have a question about booking a trip from Theni.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#06172D] hover:bg-[#092A4C] text-[#FFC629] font-bold text-xs uppercase tracking-[0.16em] shadow-lg transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Ask Our Theni Desk on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
