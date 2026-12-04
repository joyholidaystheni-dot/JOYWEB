import React from 'react';
import { ResponsiveImage } from './ResponsiveImage';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  XCircle,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/joyData';
import { TOUR_PACKAGES } from '../data/packagesData';
import { MagneticButton } from './MotionPrimitives';
import { TripPlannerPanel } from './TripPlannerPanel';

export function PackageDetailView({ pkg, onNavigatePath }) {
  const similarPackages = TOUR_PACKAGES.filter((p) => p.slug !== pkg.slug).slice(0, 3);

  return (
    <div className="bg-white text-[#10243B] min-h-screen">
      {/* Cinematic Destination Hero */}
      <section className="relative pt-28 pb-16 px-4 sm:px-8 lg:px-12 bg-[#06172D] text-white overflow-hidden">
        <ResponsiveImage
          src={pkg.image}
          alt={pkg.title}
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06172D] via-[#06172D]/70 to-[#06172D]/85" />

        <div className="relative z-10 max-w-6xl mx-auto space-y-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#EAF4FF]/75">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath('/');
              }}
              className="hover:text-[#FFC629] inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </a>
            <span>/</span>
            <span className="text-[#FFC629] font-semibold truncate">{pkg.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full bg-[#FFC629] text-[#06172D] text-[11px] uppercase tracking-[0.18em] font-bold">
              {pkg.category}
            </span>
            <span className="px-3.5 py-1 rounded-full bg-white/12 border border-white/20 text-[#EAF4FF] text-[11px] uppercase tracking-[0.16em] font-semibold inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#FFC629]" />
              <span>{pkg.duration}</span>
            </span>
            <span className="px-3.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] uppercase tracking-[0.16em] font-bold">
              {pkg.priceLabel}
            </span>
          </div>

          <h1 className="font-editorial font-bold text-3xl sm:text-5xl lg:text-6xl leading-tight max-w-4xl">
            {pkg.title}
          </h1>

          <p className="max-w-2xl text-base sm:text-lg text-[#EAF4FF]/90 leading-relaxed">
            {pkg.description}
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <MagneticButton
              href={buildWhatsAppUrl(
                `Hello JOY HOLIDAYS! I'd like to book or enquire about "${pkg.title}" (${pkg.duration}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-[0.16em] gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto py-16 px-4 sm:px-8 lg:px-12 space-y-16">
        {/* Image Gallery */}
        <section className="space-y-4">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#06172D]">
            Destination Preview Gallery
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {pkg.gallery.map((imgSrc, i) => (
              <div
                key={i}
                className="rounded-2xl overflow-hidden aspect-[4/3] border border-[#092A4C]/12 shadow-md"
              >
                <ResponsiveImage
                  src={imgSrc}
                  alt={`${pkg.title} highlight ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Detailed Day-wise Itinerary */}
        <section className="space-y-5">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#06172D]">
            Day-Wise Itinerary &amp; Activities
          </h2>
          <div className="space-y-4">
            {pkg.itinerary.map((step) => (
              <div
                key={step.day}
                className="p-6 rounded-3xl bg-[#EAF4FF] border border-[#092A4C]/12 space-y-2"
              >
                <div className="text-xs uppercase tracking-[0.2em] text-[#092A4C] font-bold">
                  {step.day}
                </div>
                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#06172D]">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-[#10243B]/85 leading-relaxed">
                  {step.activities}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Inclusions, Exclusions & Pickup Details */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-white border border-[#092A4C]/15 shadow-sm space-y-4">
            <h3 className="font-editorial text-xl font-bold text-[#06172D]">Inclusions</h3>
            <ul className="space-y-2.5">
              {pkg.inclusions.map((inc) => (
                <li key={inc} className="flex items-start gap-2.5 text-sm text-[#10243B]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-[#092A4C]/15 shadow-sm space-y-4">
            <h3 className="font-editorial text-xl font-bold text-[#06172D]">Exclusions</h3>
            <ul className="space-y-2.5">
              {pkg.exclusions.map((exc) => (
                <li key={exc} className="flex items-start gap-2.5 text-sm text-[#10243B]/80">
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{exc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-3xl bg-[#06172D] text-white space-y-4">
            <h3 className="font-editorial text-xl font-bold text-[#FFC629]">Pickup Details</h3>
            <p className="text-sm text-[#EAF4FF]/90 leading-relaxed flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#FFC629] shrink-0 mt-1" />
              <span>{pkg.pickupDetails}</span>
            </p>
            <p className="text-xs text-[#EAF4FF]/70">
              Pricing varies by group size, coach preference, and dates—submit the enquiry form
              below for an accurate custom quote.
            </p>
          </div>
        </section>

        {/* Functional Enquiry Form */}
        <section className="space-y-4">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#06172D] text-center">
            Customize &amp; Request Quote
          </h2>
          <TripPlannerPanel
            preselectedDestination={pkg.destination}
            preselectedCategory={pkg.category}
          />
        </section>

        {/* Similar Packages */}
        <section className="pt-8 border-t border-[#092A4C]/12 space-y-6">
          <h2 className="font-editorial text-2xl font-bold text-[#06172D]">Similar Packages</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {similarPackages.map((sp) => (
              <a
                key={sp.slug}
                href={`/packages/${sp.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath(`/packages/${sp.slug}`);
                }}
                className="group rounded-2xl overflow-hidden border border-[#092A4C]/12 bg-[#EAF4FF]/40 hover:bg-[#EAF4FF] transition-colors"
              >
                <div className="h-40 overflow-hidden">
                  <ResponsiveImage
                    src={sp.image}
                    alt={sp.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <div className="text-[10px] uppercase tracking-wider text-[#092A4C] font-bold">
                    {sp.duration} • {sp.priceLabel}
                  </div>
                  <div className="font-editorial font-bold text-lg text-[#06172D] flex items-center justify-between gap-2">
                    <span className="truncate">{sp.title}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 text-[#092A4C]" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
