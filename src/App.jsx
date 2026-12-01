import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from './data/joyData';
import { TOUR_PACKAGES } from './data/packagesData';
import { SEO_LANDING_PAGES, TRAVEL_GUIDES } from './data/seoData';
import { ALL_TOUR_CATEGORIES } from './data/allTourCategories';
import { applyRouteSeo, initGA4IfConfigured } from './utils/seo';
import {
  CustomCursor,
  LoadingCurtain,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DestinationDiscovery } from './components/DestinationDiscovery';
import { FeaturedItinerarySection } from './components/FeaturedItinerarySection';
import { PackagesSection } from './components/PackagesSection';
import { ServicesSection } from './components/ServicesSection';
import { TripVideoShowcase } from './components/TripVideoShowcase';
import { BusShowcase } from './components/BusShowcase';
import { GallerySection } from './components/GallerySection';
import { TrustAndProcess } from './components/TrustAndProcess';
import { TestimonialsAndFounder } from './components/TestimonialsAndFounder';
import { FaqSection } from './components/FaqSection';
import { TourCategoriesBand } from './components/TourCategoriesBand';
import { LocalGuidesBand } from './components/LocalGuidesBand';
import { ContactSection } from './components/ContactSection';
import { FinalCTAAndFooter } from './components/FinalCTAAndFooter';

// Performance Engineering: Lazy-load heavy 3D Three.js globe and subpage views
const TravelGlobeSection = lazy(() =>
  import('./components/TravelGlobeSection').then((m) => ({ default: m.TravelGlobeSection }))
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

export function App() {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname));
  const [activeSection, setActiveSection] = useState('home');
  const [preselectedDestination, setPreselectedDestination] = useState('');
  const [preselectedCategory, setPreselectedCategory] = useState('');
  const [packageFilterCat, setPackageFilterCat] = useState('All Packages');

  useEffect(() => {
    initGA4IfConfigured();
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
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Travel Guides', path: '/guides' },
          { name: matchedGuide.title, path: `/guides/${matchedGuide.slug}` },
        ],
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
      applyRouteSeo();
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
      const el = document.getElementById(id);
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
    if (currentPath !== '/') {
      window.history.pushState({}, '', '/');
      setCurrentPath('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 140);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

                  <DestinationDiscovery onSelectDestination={handleSelectDestination} />

                  <FeaturedItinerarySection
                    onOpenPackage={(slug) => navigatePath(`/packages/${slug}`)}
                  />

                  <PackagesSection
                    activeCategory={packageFilterCat}
                    onOpenPackageDetail={(slug) => navigatePath(`/packages/${slug}`)}
                  />

                  <ServicesSection onSelectCategory={handleSelectPackageCategory} />

                  <TripVideoShowcase />

                  <TravelGlobeSection onPlanLocation={handleSelectDestination} />

                  <GallerySection />

                  <BusShowcase onBookBus={handleSelectPackageCategory} />

                  <TrustAndProcess />

                  <TestimonialsAndFounder />

                  <FaqSection />

                  <ContactSection />

                  <TourCategoriesBand onNavigatePath={navigatePath} />

                  <LocalGuidesBand onNavigatePath={navigatePath} />
                </>
              )}
            </Suspense>
          </motion.div>
        </AnimatePresence>

        <FinalCTAAndFooter
          onPlanJourney={handleOpenPlanner}
          onNavigate={scrollToSection}
          onNavigatePath={navigatePath}
        />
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
