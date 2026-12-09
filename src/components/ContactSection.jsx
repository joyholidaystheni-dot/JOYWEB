import React, { useState } from 'react';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND, DESTINATIONS, buildWhatsAppUrl } from '../data/joyData';
import { MagneticButton } from './MotionPrimitives';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState('Kodaikanal');
  const [travelDate, setTravelDate] = useState('');
  const [passengers, setPassengers] = useState('20');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 8) {
      setFormError('Please enter a valid contact number.');
      return;
    }
    setFormError('');

    const msg =
      `Hello JOY HOLIDAYS!\n` +
      `• Name: ${name.trim()}\n` +
      `• Phone: ${phone.trim()}\n` +
      `• Destination: ${destination}\n` +
      `• Travel Date: ${travelDate || 'Flexible'}\n` +
      `• Passengers: ${passengers || 'Group'}\n` +
      `• Notes: ${notes.trim() || 'Please share package details.'}`;

    const waUrl = buildWhatsAppUrl(msg);
    setFormSuccess(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-[#EAF4FF] text-[#10243B]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold">
            <MapPin className="w-4 h-4 text-[#FFC629]" />
            <span>Visit or Connect in Cumbum, Theni District</span>
          </div>
          <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-[#06172D] tracking-tight">
            Local Desk &amp; <span className="italic font-normal text-[#092A4C]">Contact</span>
          </h2>
          <p className="text-sm sm:text-base text-[#10243B]/80">
            {BRAND.trustLine} Reach us directly by WhatsApp, phone, or visit our Cumbum office.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Office Details + Google Maps */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#092A4C]/12 shadow-editorial space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                  <div className="text-[11px] uppercase tracking-widest text-[#092A4C] font-bold flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Office Address</span>
                  </div>
                  <p className="font-semibold text-[#06172D]">{BRAND.location}</p>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] uppercase tracking-widest text-[#092A4C] font-bold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Business Hours</span>
                  </div>
                  <p className="font-semibold text-[#06172D]">{BRAND.businessHours}</p>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] uppercase tracking-widest text-[#092A4C] font-bold flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    <span>Click to Call</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <a
                      href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, '')}`}
                      className="font-bold text-[#06172D] hover:text-[#092A4C] underline"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                    <a
                      href={`tel:${BRAND.secondaryPhoneDisplay.replace(/\s+/g, '')}`}
                      className="font-bold text-[#06172D] hover:text-[#092A4C] underline"
                    >
                      {BRAND.secondaryPhoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[11px] uppercase tracking-widest text-[#092A4C] font-bold flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email</span>
                  </div>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-semibold text-[#06172D] hover:underline"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-[#092A4C]/10 flex flex-wrap gap-3">
                <a
                  href={BRAND.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EAF4FF] hover:bg-[#06172D] text-[#06172D] hover:text-white text-xs font-bold transition-colors"
                >
                  <span>Google Business Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BRAND.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EAF4FF] hover:bg-[#06172D] text-[#06172D] hover:text-white text-xs font-bold transition-colors"
                >
                  <span>Directions on Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={BRAND.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EAF4FF] hover:bg-[#06172D] text-[#06172D] hover:text-[#FFC629] text-xs font-bold transition-colors"
                >
                  <span>Instagram ({BRAND.instagramHandle})</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Verified Location Map Embed */}
            <div className="rounded-3xl overflow-hidden border border-[#092A4C]/15 shadow-editorial h-72 bg-white">
              <iframe
                title="JOY HOLIDAYS Cumbum Theni District Location Map"
                src={BRAND.googleMapsEmbedUrl}
                loading="lazy"
                width="600"
                height="288"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </div>

          {/* Right Functional Enquiry Form */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white border border-[#092A4C]/12 shadow-editorial">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <h3 className="font-editorial text-2xl font-bold text-[#06172D]">
                Send Direct Trip Enquiry
              </h3>
              <p className="text-xs sm:text-sm text-[#10243B]/75">
                Generates a pre-filled WhatsApp enquiry with your destination, travel date, and
                passenger count.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-bold text-[#092A4C] mb-1">
                    Your Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-4 py-3 rounded-xl bg-[#EAF4FF]/60 border border-[#092A4C]/15 text-sm text-[#10243B] focus:outline-none focus:border-[#092A4C]"
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className="block text-xs font-bold text-[#092A4C] mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl bg-[#EAF4FF]/60 border border-[#092A4C]/15 text-sm text-[#10243B] focus:outline-none focus:border-[#092A4C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="c-dest" className="block text-xs font-bold text-[#092A4C] mb-1">
                    Destination
                  </label>
                  <select
                    id="c-dest"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-[#EAF4FF]/60 border border-[#092A4C]/15 text-sm text-[#10243B] focus:outline-none focus:border-[#092A4C]"
                  >
                    {DESTINATIONS.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="c-date" className="block text-xs font-bold text-[#092A4C] mb-1">
                    Travel Date
                  </label>
                  <input
                    id="c-date"
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-[#EAF4FF]/60 border border-[#092A4C]/15 text-sm text-[#10243B] focus:outline-none focus:border-[#092A4C]"
                  />
                </div>

                <div>
                  <label htmlFor="c-pax" className="block text-xs font-bold text-[#092A4C] mb-1">
                    Passengers
                  </label>
                  <input
                    id="c-pax"
                    type="number"
                    min="1"
                    max="500"
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-xl bg-[#EAF4FF]/60 border border-[#092A4C]/15 text-sm text-[#10243B] focus:outline-none focus:border-[#092A4C]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-notes" className="block text-xs font-bold text-[#092A4C] mb-1">
                  Pickup Point &amp; Special Requests
                </label>
                <textarea
                  id="c-notes"
                  rows="3"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g. Pickup from Cumbum / Theni, 2-day family package..."
                  className="w-full px-4 py-3 rounded-xl bg-[#EAF4FF]/60 border border-[#092A4C]/15 text-sm text-[#10243B] focus:outline-none focus:border-[#092A4C]"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs text-rose-600 font-semibold">
                  {formError}
                </p>
              )}

              {formSuccess && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center justify-between gap-3">
                  <span>Enquiry formatted! If WhatsApp didn’t open automatically, click here:</span>
                  <a
                    href={formSuccess}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline shrink-0"
                  >
                    Open WhatsApp
                  </a>
                </div>
              )}

              <div className="pt-2 flex flex-wrap gap-3">
                <MagneticButton
                  type="submit"
                  className="flex-1 py-3.5 px-6 rounded-xl bg-[#06172D] hover:bg-[#092A4C] text-[#FFC629] font-bold text-xs uppercase tracking-[0.16em] gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send WhatsApp Enquiry</span>
                </MagneticButton>

                <a
                  href={buildWhatsAppUrl(
                    'Hello JOY HOLIDAYS! I would like to speak with your Cumbum travel desk.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-[0.15em] inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Direct Chat</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
