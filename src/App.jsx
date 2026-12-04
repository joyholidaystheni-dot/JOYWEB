import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from './data/joyData';
import { TOUR_PACKAGES } from './data/packagesData';
import { SEO_LANDING_PAGES, TRAVEL_GUIDES } from './data/seoData';
import { ALL_TOUR_CATEGORIES } from './data/allTourCategories';
import { applyRouteSeo, initGA4IfConfigured } from './utils/seo';

// Homepage FAQs for structured data (FAQPage schema on /)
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
    q: 'How do pricing and availability work at Joy Holidays Theni?',
    a: 'Because group sizes, vehicle preferences, stay options, and travel dates vary for every trip, we provide transparent customized quotations rather than generic flat rates. Send your dates and headcount via WhatsApp for a tailored quote.',
  },
  {
    q: 'Can Joy Holidays customize a multi-city itinerary across Tamil Nadu, Kerala, and Karnataka?',
    a: 'Yes! Whether you want a Munnar–Thekkady–Vagamon circuit, Alleppey houseboats paired with Wayanad, or a Bangalore–Mysore–Coorg–Wonderla tour, our team designs routes around your exact schedule.',
  },
  {
    q: 'How far in advance should school, college IV, or Sabarimala groups book?',
    a: 'For peak holiday seasons, college IV months, and Sabarimala Mandala/Makaravilakku dates, we recommend reaching out 2 to 4 weeks ahead to lock in your preferred dates and coach.',
  },
  {
    q: 'Is Joy Holidays the best travel agency in Theni?',
    a: 'Joy Holidays is a trusted travel agency in Theni District, operating from Cumbum. We serve families, schools, colleges, and corporate groups across Theni, Cumbum, Bodinayakanur, Periyakulam, and surrounding areas with curated tour packages and tourist bus services.',
  },
];
import {
  CustomCursor,
  LoadingCurtain,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';

const DestinationDiscovery = lazy(() =>
  import('./components/DestinationDiscovery').then((m) => ({ default: m.DestinationDiscovery }))
);
const FeaturedItinerarySection = lazy(() =>
  import('./components/FeaturedItinerarySection').then((m) => ({
    default: m.FeaturedItinerarySection,
  }))
);
const PackagesSection = lazy(() =>
  import('./components/PackagesSection').then((m) => ({ default: m.PackagesSection }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const TripVideoShowcase = lazy(() =>
  import('./components/TripVideoShowcase').then((m) => ({ default: m.TripVideoShowcase }))
);
const TravelGlobeSection = lazy(() =>
  import('./components/TravelGlobeSection').then((m) => ({ default: m.TravelGlobeSection }))
);
const GallerySection = lazy(() =>
  import('./components/GallerySection').then((m) => ({ default: m.GallerySection }))
);
const BusShowcase = lazy(() =>
  import('./components/BusShowcase').then((m) => ({ default: m.BusShowcase }))
);
const TrustAndProcess = lazy(() =>
  import('./components/TrustAndProcess').then((m) => ({ default: m.TrustAndProcess }))
);
const TestimonialsAndFounder = lazy(() =>
  import('./components/TestimonialsAndFounder').then((m) => ({
    default: m.TestimonialsAndFounder,
  }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const TourCategoriesBand = lazy(() =>
  import('./components/TourCategoriesBand').then((m) => ({ default: m.TourCategoriesBand }))
);
const LocalGuidesBand = lazy(() =>
  import('./components/LocalGuidesBand').then((m) => ({ default: m.LocalGuidesBand }))
);
const FinalCTAAndFooter = lazy(() =>
  import('./components/FinalCTAAndFooter').then((m) => ({ default: m.FinalCTAAndFooter }))
);

const PackageDetailView = lazy(() =>
  import('./components/PackageDetailView').then((m) => ({ default: m.PackageDetailView }))
);
const SeoLandingView = lazy(() =>
  import('./components/SeoLandingView').then((m) => ({ default: m.SeoLandingView }))
);
const TourCategoryView = lazy(() =>
  import('./components/TourCategoryView').then((m) => ({ default: m.TourCategoryView }))
);
const TravelGuidesHub = lazy(() =>
  import('./components/TravelGuidesView').then((m) => ({ default: m.TravelGuidesHub }))
);
const TravelGuideArticleView = lazy(() =>
  import('./components/TravelGuidesView').then((m) => ({ default: m.TravelGuideArticleView }))
);

function normalizePath(p) {
  if (!p || p === '/') return '/';
  return p.endsWith('/') ? p.slice(0, -1) : p;
}

function DeferredSection({ children, minHeight = 520, sectionId }) {
  const sectionRef = useRef(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (!('IntersectionObserver' in window)) {
      setIsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsNearViewport(true);
        observer.disconnect();
      },
      { rootMargin: '350px 0px' }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      data-section-id={sectionId}
      style={isNearViewport ? undefined : { minHeight }}
    >
      {isNearViewport && (
        <Suspense fallback={<div style={{ minHeight }} aria-hidden="true" />}>
          {children}
        </Suspense>
      )}
    </div>
  );
}

export function App() {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname));
  const [activeSection, setActiveSection] = useState('home');
  const [preselectedDestination, setPreselectedDestination] = useState('');
  const [preselectedCategory, setPreselectedCategory] = useState('');
  const [packageFilterCat, setPackageFilterCat] = useState('All Packages');

  useEffect(() => {
    let timer;
    const initializeAnalytics = () => {
      timer = window.setTimeout(initGA4IfConfigured, 3000);
    };

    if (document.readyState === 'complete') initializeAnalytics();
    else window.addEventListener('load', initializeAnalytics, { once: true });

    return () => {
      window.removeEventListener('load', initializeAnalytics);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const matchedPackage = currentPath.startsWith('/packages/')
    ? TOUR_PACKAGES.find((p) => `/packages/${p.slug}` === currentPath)
    : null;
  const matchedCategory = currentPath.startsWith('/tours/')
    ? ALL_TOUR_CATEGORIES.find((c) => c.path === currentPath)
    : null;
  const matchedSeoPage = SEO_LANDING_PAGES.find((p) => p.path === currentPath);
  const matchedGuide = currentPath.startsWith('/guides/')
    ? TRAVEL_GUIDES.find((g) => `/guides/${g.slug}` === currentPath)
    : null;
  const isGuidesHub = currentPath === '/guides';
  const isSubpage = Boolean(
    matchedPackage || matchedCategory || matchedSeoPage || matchedGuide || isGuidesHub
  );

  useEffect(() => {
    if (matchedPackage) {
      applyRouteSeo({
        title: `${matchedPackage.title} | Joy Holidays Theni & Cumbum`,
        description: matchedPackage.description,
        path: `/packages/${matchedPackage.slug}`,
        image: matchedPackage.image,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Packages', path: '/#packages' },
          { name: matchedPackage.title, path: `/packages/${matchedPackage.slug}` },
        ],
        service: {
          name: matchedPackage.title,
          serviceType: matchedPackage.category,
          description: matchedPackage.description,
        },
      });
    } else if (matchedCategory) {
      applyRouteSeo({
        title: matchedCategory.seoTitle,
        description: matchedCategory.seoDescription,
        path: matchedCategory.path,
        image: matchedCategory.image,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Tour Categories', path: '/#tour-categories' },
          { name: matchedCategory.name, path: matchedCategory.path },
        ],
        faqs: matchedCategory.faqs,
        service: {
          name: matchedCategory.name,
          serviceType: matchedCategory.shortTag,
          description: matchedCategory.summary,
          areaServed: [
            'Theni',
            'Cumbum',
            'Bodinayakanur',
            'Periyakulam',
            'Andipatti',
            'Uthamapalayam',
            'Chinnamanur',
            'Madurai',
            'Dindigul',
          ],
        },
      });
    } else if (matchedSeoPage) {
      applyRouteSeo({
        title: matchedSeoPage.title,
        description: matchedSeoPage.metaDescription,
        path: matchedSeoPage.path,
        image: matchedSeoPage.heroImage,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: matchedSeoPage.h1, path: matchedSeoPage.path },
        ],
        faqs: matchedSeoPage.faqs,
        service: {
          name: matchedSeoPage.h1,
          serviceType: matchedSeoPage.locationBadge,
          description: matchedSeoPage.metaDescription,
        },
      });
    } else if (matchedGuide) {
      applyRouteSeo({
        title: `${matchedGuide.title} | Joy Holidays Theni & Cumbum`,
        description: matchedGuide.excerpt,
        path: `/guides/${matchedGuide.slug}`,
        image: matchedGuide.image,
        imageAlt: `${matchedGuide.title} — Joy Holidays Theni Travel Guide`,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Travel Guides', path: '/guides' },
          { name: matchedGuide.title, path: `/guides/${matchedGuide.slug}` },
        ],
        article: {
          publishedTime: '2026-01-01T00:00:00+05:30',
          modifiedTime: '2026-12-02T00:00:00+05:30',
          section: matchedGuide.category || 'Travel Guide',
          keywords: `Joy Holidays, ${matchedGuide.title}, Theni travel, tour packages Theni`,
          tags: ['Joy Holidays', 'Theni Tourism', 'Travel Guide', matchedGuide.category || 'Travel'],
        },
      });
    } else if (isGuidesHub) {
      applyRouteSeo({
        title: 'Theni & Cumbum Travel Guides | Joy Holidays Blog & Route Tips',
        description:
          'Explore complete travel guides for Theni District, Cumbum, Kodaikanal, Vagamon, Munnar, Sabarimala, and school/family tours by Joy Holidays.',
        path: '/guides',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Travel Guides', path: '/guides' },
        ],
      });
    } else {
      applyRouteSeo({
        title: 'JOY Holidays | Best Travel Agency in Theni',
        description:
          'Looking for the best travel agency in Theni? Explore family tours, college IV trips, school tours, Sabarimala, domestic and international holiday packages with JOY Holidays.',
        path: '/',
        image: '/media/gallery-1.jpg',
        imageAlt: 'JOY Holidays — Best Travel Agency in Theni, Tamil Nadu',
        breadcrumbs: [{ name: 'Home', path: '/' }],
        faqs: HOMEPAGE_FAQS,
      });
    }
  }, [matchedPackage, matchedCategory, matchedSeoPage, matchedGuide, isGuidesHub]);

  useEffect(() => {
    if (currentPath !== '/') return;
    const sectionIds = [
      'home',
      'destinations',
      'packages',
      'services',
      'gallery',
      'about',
      'contact',
    ];
    const observers = [];

    sectionIds.forEach((id) => {
      const el =
        document.getElementById(id) ||
        document.querySelector(`[data-section-id="${id}"]`);
      if (!el) return;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-40% 0px -45% 0px' }
      );
      io.observe(el);
      observers.push(io);
    });

    return () => observers.forEach((io) => io.disconnect());
  }, [currentPath]);

  const navigatePath = (path) => {
    const clean = normalizePath(path);
    if (clean !== currentPath) {
      window.history.pushState({}, '', clean);
      setCurrentPath(clean);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    const findSection = () =>
      document.getElementById(id) || document.querySelector(`[data-section-id="${id}"]`);

    if (currentPath !== '/') {
      window.history.pushState({}, '', '/');
      setCurrentPath('/');
      setTimeout(() => {
        findSection()?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 140);
      return;
    }
    findSection()?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenPlanner = () => {
    if (isSubpage) {
      const planner = document.getElementById('trip-planner');
      if (planner) {
        planner.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
    }
    scrollToSection('contact');
  };

  const handleSelectDestination = (destName) => {
    setPreselectedDestination(destName);
    handleOpenPlanner();
  };

  const handleSelectPackageCategory = (catName) => {
    setPackageFilterCat(catName);
    setPreselectedCategory(catName);
    scrollToSection('packages');
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    `Hello ${BRAND.name}! I would like to enquire about packages departing from Cumbum / Theni.`
  );

  return (
    <div className="min-h-screen bg-white text-[#10243B] selection:bg-[#FFC629] selection:text-[#06172D]">
      <div id="scroll-top-sentinel" className="absolute top-10 h-px w-px" aria-hidden="true" />
      <LoadingCurtain />
      <ScrollProgressBar />
      <CustomCursor />

      <Navbar
        activeSection={currentPath === '/' ? activeSection : 'packages'}
        onNavigate={scrollToSection}
        onOpenPlanner={handleOpenPlanner}
        onSelectDestinationFilter={handleSelectDestination}
        onSelectPackageCategory={handleSelectPackageCategory}
        isLightSurface={Boolean(matchedCategory || matchedSeoPage || matchedGuide || isGuidesHub)}
      />

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Suspense
              fallback={
                <div className="min-h-[40vh] flex items-center justify-center bg-[#06172D] text-[#FFC629] text-xs uppercase tracking-widest">
                  Loading experience...
                </div>
              }
            >
              {matchedPackage ? (
                <PackageDetailView pkg={matchedPackage} onNavigatePath={navigatePath} />
              ) : matchedCategory ? (
                <TourCategoryView category={matchedCategory} onNavigatePath={navigatePath} />
              ) : matchedSeoPage ? (
                <SeoLandingView page={matchedSeoPage} onNavigatePath={navigatePath} />
              ) : matchedGuide ? (
                <TravelGuideArticleView article={matchedGuide} onNavigatePath={navigatePath} />
              ) : isGuidesHub ? (
                <TravelGuidesHub onNavigatePath={navigatePath} />
              ) : (
                <>
                  <HeroSection
                    onExploreDestinations={() => scrollToSection('destinations')}
                    onPlanJourney={handleOpenPlanner}
                    preselectedDestination={preselectedDestination}
                    preselectedCategory={preselectedCategory}
                  />

                  <DeferredSection minHeight={700} sectionId="destinations">
                    <DestinationDiscovery onSelectDestination={handleSelectDestination} />
                  </DeferredSection>

                  <DeferredSection minHeight={900}>
                    <FeaturedItinerarySection
                      onOpenPackage={(slug) => navigatePath(`/packages/${slug}`)}
                    />
                  </DeferredSection>

                  <DeferredSection minHeight={900} sectionId="packages">
                    <PackagesSection
                      activeCategory={packageFilterCat}
                      onOpenPackageDetail={(slug) => navigatePath(`/packages/${slug}`)}
                    />
                  </DeferredSection>

                  <DeferredSection minHeight={800} sectionId="services">
                    <ServicesSection onSelectCategory={handleSelectPackageCategory} />
                  </DeferredSection>

                  <DeferredSection minHeight={700}>
                    <TripVideoShowcase />
                  </DeferredSection>

                  <DeferredSection minHeight={700}>
                    <TravelGlobeSection onPlanLocation={handleSelectDestination} />
                  </DeferredSection>

                  <DeferredSection minHeight={900} sectionId="gallery">
                    <GallerySection />
                  </DeferredSection>

                  <DeferredSection minHeight={700}>
                    <BusShowcase onBookBus={handleSelectPackageCategory} />
                  </DeferredSection>

                  <DeferredSection minHeight={600}>
                    <TrustAndProcess />
                  </DeferredSection>

                  <DeferredSection minHeight={800} sectionId="about">
                    <TestimonialsAndFounder />
                  </DeferredSection>

                  <DeferredSection minHeight={600}>
                    <FaqSection />
                  </DeferredSection>

                  <DeferredSection minHeight={700} sectionId="contact">
                    <ContactSection />
                  </DeferredSection>

                  <DeferredSection minHeight={600}>
                    <TourCategoriesBand onNavigatePath={navigatePath} />
                  </DeferredSection>

                  <DeferredSection minHeight={600}>
                    <LocalGuidesBand onNavigatePath={navigatePath} />
                  </DeferredSection>
                </>
              )}
            </Suspense>
          </motion.div>
        </AnimatePresence>

        <DeferredSection minHeight={800}>
          <FinalCTAAndFooter
            onPlanJourney={handleOpenPlanner}
            onNavigate={scrollToSection}
            onNavigatePath={navigatePath}
          />
        </DeferredSection>
      </main>

      {/* Desktop Floating WhatsApp Button */}
      <a
        href={whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Joy Holidays on WhatsApp"
        className="hidden sm:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-5 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-[0.15em] shadow-2xl transition-all hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp</span>
      </a>

      {/* Mobile Sticky WhatsApp Booking CTA */}
      <div className="sm:hidden fixed bottom-3 inset-x-3 z-40">
        <a
          href={whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-5 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2 shadow-2xl border border-emerald-300/40"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Enquiry • Joy Holidays</span>
        </a>
      </div>
    </div>
  );
}

export default App;
