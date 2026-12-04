import React from 'react';
import { ResponsiveImage } from './ResponsiveImage';
import { ArrowLeft, ArrowRight, BookOpen, Clock, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/joyData';
import { TRAVEL_GUIDES } from '../data/seoData';
import { MagneticButton } from './MotionPrimitives';

export function TravelGuidesHub({ onNavigatePath }) {
  return (
    <div className="pt-28 pb-24 px-4 sm:px-8 lg:px-12 bg-white text-[#10243B] min-h-screen">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="space-y-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/');
            }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#092A4C] hover:text-[#06172D] font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </a>

          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#092A4C] font-bold block">
            <BookOpen className="w-4 h-4 text-[#FFC629]" />
            <span>Local Travel Knowledge Base</span>
          </div>

          <h1 className="font-editorial font-bold text-3xl sm:text-5xl text-[#06172D] tracking-tight">
            Theni &amp; Cumbum <span className="italic font-normal text-[#092A4C]">Travel Guides</span>
          </h1>
          <p className="max-w-2xl text-[#10243B]/75 text-sm sm:text-base">
            Practical route itineraries, hill-station planning tips, and seasonal travel notes
            written by Joy Holidays in Cumbum, Theni District.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRAVEL_GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="group rounded-3xl overflow-hidden bg-white border border-[#092A4C]/12 shadow-editorial flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-[#06172D]">
                  <ResponsiveImage
                    src={guide.image}
                    alt={`${guide.title} — Joy Holidays Theni`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-[#06172D] text-[10px] uppercase tracking-wider font-bold">
                    {guide.category}
                  </span>
                </div>

                <div className="p-6 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#092A4C] font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{guide.readTime}</span>
                  </div>
                  <h2 className="font-editorial text-xl font-bold text-[#06172D] leading-snug">
                    {guide.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#10243B]/75 leading-relaxed">
                    {guide.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#092A4C]/10 flex items-center justify-between gap-3">
                <a
                  href={`/guides/${guide.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(`/guides/${guide.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#06172D] hover:text-[#092A4C] font-bold"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={buildWhatsAppUrl(
                    `Hello JOY HOLIDAYS! I read "${guide.title}" and would like package details for ${guide.relatedDestination}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-emerald-700 hover:underline font-bold"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TravelGuideArticleView({ article, onNavigatePath }) {
  const otherGuides = TRAVEL_GUIDES.filter((g) => g.slug !== article.slug).slice(0, 3);

  return (
    <article className="pt-28 pb-24 px-4 sm:px-8 lg:px-12 bg-white text-[#10243B] min-h-screen">
      <div className="max-w-4xl mx-auto space-y-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#10243B]/65">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/');
            }}
            className="hover:text-[#06172D] font-semibold"
          >
            Home
          </a>
          <span>/</span>
          <a
            href="/guides"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/guides');
            }}
            className="hover:text-[#06172D] font-semibold"
          >
            Travel Guides
          </a>
          <span>/</span>
          <span className="text-[#06172D] font-bold truncate">{article.title}</span>
        </nav>

        <header className="space-y-4">
          <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#092A4C] font-bold">
            <span>{article.category}</span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="font-editorial font-bold text-3xl sm:text-5xl text-[#06172D] leading-tight">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-[#10243B]/80 leading-relaxed">{article.excerpt}</p>
        </header>

        <div className="rounded-3xl overflow-hidden border border-[#092A4C]/12 shadow-editorial aspect-[16/9]">
          <ResponsiveImage
            src={article.image}
            alt={`${article.title} — Joy Holidays Cumbum`}
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-8">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-bold text-[#06172D]">{sec.heading}</h2>
              <p className="text-sm sm:text-base text-[#10243B]/85 leading-relaxed">{sec.body}</p>
            </section>
          ))}
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-[#06172D] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="text-xs uppercase tracking-[0.22em] text-[#FFC629] font-bold">
              JOY HOLIDAYS – YOUR TRUSTED TRAVEL PARTNER IN THENI
            </div>
            <h2 className="font-editorial text-xl sm:text-2xl font-bold text-white">
              Ready to plan {article.relatedDestination}?
            </h2>
            <p className="text-xs sm:text-sm text-[#EAF4FF]/80">
              Explore our custom package options or chat directly on WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={article.relatedRoute}
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath(article.relatedRoute);
              }}
              className="px-5 py-3 rounded-full bg-white/12 hover:bg-white/25 text-white border border-white/25 text-xs font-bold uppercase tracking-[0.14em]"
            >
              View Packages
            </a>
            <MagneticButton
              href={buildWhatsAppUrl(
                `Hello JOY HOLIDAYS! I read "${article.title}" and would like a quote for ${article.relatedDestination} departing from Cumbum/Theni.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-[#FFC629] hover:bg-[#ffd35c] text-[#06172D] font-bold text-xs uppercase tracking-[0.14em] gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </MagneticButton>
          </div>
        </div>

        <section className="pt-6 border-t border-[#092A4C]/12 space-y-4">
          <h2 className="font-editorial text-xl font-bold text-[#06172D]">More Local Travel Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherGuides.map((og) => (
              <a
                key={og.slug}
                href={`/guides/${og.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePath(`/guides/${og.slug}`);
                }}
                className="p-4 rounded-2xl bg-[#EAF4FF]/60 hover:bg-[#EAF4FF] border border-[#092A4C]/12 space-y-1.5 transition-colors"
              >
                <div className="text-[10px] uppercase tracking-widest text-[#092A4C] font-bold">
                  {og.category}
                </div>
                <div className="font-editorial font-bold text-sm text-[#06172D]">{og.title}</div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
