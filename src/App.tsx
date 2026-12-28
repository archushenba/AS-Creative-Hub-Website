import { useCallback, useEffect, useState } from 'react';
import { AuroraBackdrop } from './components/AuroraBackdrop';
import { AuroraFooter } from './components/AuroraFooter';
import { AuroraHeader } from './components/AuroraHeader';
import {
  CourseDoc,
  fetchApprovedTestimonials,
  fetchCollectionPublic,
  fetchSiteSettings,
  PortfolioDoc,
  ServiceDoc,
  SiteSettingsDoc,
  TestimonialDoc,
} from './lib/firestoreApi';
import { AboutAdminPage } from './pages/AboutAdminPage';
import { AboutPage } from './pages/AboutPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { ContactPage } from './pages/ContactPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { CoursesPage } from './pages/CoursesPage';
import { HomePage } from './pages/HomePage';
import { InspirationsPage } from './pages/InspirationsPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { PaymentPolicyPage } from './pages/PaymentPolicyPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { RefundCancellationPolicyPage } from './pages/RefundCancellationPolicyPage';
import { ResourceDetailPage } from './pages/ResourceDetailPage';
import { ResourcesAdminPage } from './pages/ResourcesAdminPage';
import { ResourcesLibraryPage } from './pages/ResourcesLibraryPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ServiceDeliveryPolicyPage } from './pages/ServiceDeliveryPolicyPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { TermsConditionsPage } from './pages/TermsConditionsPage';
import { VerifyPage } from './pages/VerifyPage';
import { AppRoute, getCanonicalUrl, getRouteDescription, getRouteTitle, parseRoute } from './utils/router';
import { buildRouteJsonLd, getRouteRobots, getRouteSocialImage } from './utils/seoCatalog';
import { buildOrganizationJsonLd } from './utils/socialLinks';

function getRouteKey(route: AppRoute): string {
  switch (route.page) {
    case 'course-detail':
      return `course-${route.slug}`;
    case 'service-detail':
      return `service-${route.slug}`;
    case 'resource-detail':
      return `resource-${route.id}`;
    case 'contact':
      return `contact-${route.subject ?? 'default'}`;
    default:
      return route.page;
  }
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRoute(window.location.pathname, window.location.search),
  );

  const [settings, setSettings] = useState<SiteSettingsDoc | null>(null);
  const [liveServices, setLiveServices] = useState<ServiceDoc[]>([]);
  const [livePortfolio, setLivePortfolio] = useState<PortfolioDoc[]>([]);
  const [liveCourses, setLiveCourses] = useState<CourseDoc[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialDoc[]>([]);

  useEffect(() => {
    let active = true;

    async function loadPublicData() {
      const [
        settingsRes,
        servicesRes,
        portfolioRes,
        coursesRes,
        testimonialsRes,
      ] = await Promise.allSettled([
        fetchSiteSettings(),
        fetchCollectionPublic<Omit<ServiceDoc, 'id'>>('services', 40),
        fetchCollectionPublic<Omit<PortfolioDoc, 'id'>>('portfolio', 40),
        fetchCollectionPublic<Omit<CourseDoc, 'id'>>('courses', 40),
        fetchApprovedTestimonials(),
      ]);

      if (!active) return;

      if (settingsRes.status === 'fulfilled' && settingsRes.value) {
        setSettings(settingsRes.value);
      }
      if (servicesRes.status === 'fulfilled') setLiveServices(servicesRes.value);
      if (portfolioRes.status === 'fulfilled') setLivePortfolio(portfolioRes.value);
      if (coursesRes.status === 'fulfilled') setLiveCourses(coursesRes.value);
      if (testimonialsRes.status === 'fulfilled') setTestimonials(testimonialsRes.value);
    }

    loadPublicData();
    return () => {
      active = false;
    };
  }, []);

  const scrollToHashOrTop = useCallback((hash: string, smooth: boolean) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = smooth && !prefersReduced ? 'smooth' : 'auto';
    const targetId = hash.replace(/^#/, '');

    if (!targetId) {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const attemptScroll = (triesLeft: number) => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior, block: 'start' });
      } else if (triesLeft > 0) {
        window.requestAnimationFrame(() => attemptScroll(triesLeft - 1));
      } else {
        window.scrollTo({ top: 0, behavior });
      }
    };

    window.requestAnimationFrame(() => attemptScroll(10));
  }, []);

  useEffect(() => {
    if (window.location.hash) {
      scrollToHashOrTop(window.location.hash, false);
    }
  }, [scrollToHashOrTop]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname, window.location.search));
      scrollToHashOrTop(window.location.hash, false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollToHashOrTop]);

  useEffect(() => {
    const title = getRouteTitle(route);
    const description = getRouteDescription(route);
    const canonicalUrl = getCanonicalUrl(route);
    const robots = getRouteRobots(route);
    const socialImage = getRouteSocialImage(route);
    document.title = title;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[name="robots"]', 'name', 'robots', robots);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:image"]', 'property', 'og:image', socialImage.url);
    setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', socialImage.alt);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', socialImage.url);
    setMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', socialImage.alt);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const routeJsonLd = buildRouteJsonLd(route);
    const existingRouteLd = document.getElementById('route-jsonld');
    if (routeJsonLd) {
      const script = existingRouteLd ?? document.createElement('script');
      script.id = 'route-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(routeJsonLd);
      if (!existingRouteLd) document.head.appendChild(script);
    } else if (existingRouteLd) {
      existingRouteLd.remove();
    }
  }, [route]);

  useEffect(() => {
    const schemaScript = document.getElementById('org-jsonld');
    if (schemaScript) {
      schemaScript.textContent = JSON.stringify(buildOrganizationJsonLd(settings));
    }
  }, [settings]);

  const navigate = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.origin);
      const nextRoute = parseRoute(url.pathname, url.search);
      const nextFull = `${url.pathname}${url.search}${url.hash}`;
      const currFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (nextFull !== currFull) {
        window.history.pushState({}, '', nextFull);
      }
      setRoute(nextRoute);
      scrollToHashOrTop(url.hash, true);
    },
    [scrollToHashOrTop],
  );

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return (
          <HomePage
            settings={settings}
            liveCourses={liveCourses}
            liveServices={liveServices}
            livePortfolio={livePortfolio}
            onNavigate={navigate}
          />
        );
      case 'about':
        return (
          <AboutPage
            settings={settings}
            testimonials={testimonials}
            onNavigate={navigate}
          />
        );
      case 'about-admin':
        return (
          <AboutAdminPage
            onNavigate={navigate}
            onSettingsUpdated={(updated) => setSettings(updated)}
          />
        );
      case 'inspirations':
        return <InspirationsPage onNavigate={navigate} />;
      case 'leadership':
        return <LeadershipPage onNavigate={navigate} />;
      case 'achievements':
        return <AchievementsPage onNavigate={navigate} />;
      case 'courses':
        return <CoursesPage liveCourses={liveCourses} onNavigate={navigate} />;
      case 'course-detail':
        return (
          <CourseDetailPage
            slug={route.slug}
            liveCourses={liveCourses}
            onNavigate={navigate}
          />
        );
      case 'services':
        return <ServicesPage liveServices={liveServices} onNavigate={navigate} />;
      case 'service-detail':
        return (
          <ServiceDetailPage
            slug={route.slug}
            liveServices={liveServices}
            livePortfolio={livePortfolio}
            onNavigate={navigate}
          />
        );
      case 'portfolio':
        return <PortfolioPage livePortfolio={livePortfolio} onNavigate={navigate} />;
      case 'verify':
        return <VerifyPage onNavigate={navigate} />;
      case 'resources':
        return <ResourcesPage onNavigate={navigate} />;
      case 'resources-premium':
        return <ResourcesLibraryPage section="premium" onNavigate={navigate} />;
      case 'resources-student':
        return <ResourcesLibraryPage section="student" onNavigate={navigate} />;
      case 'resource-detail':
        return <ResourceDetailPage id={route.id} onNavigate={navigate} />;
      case 'resources-admin':
        return <ResourcesAdminPage onNavigate={navigate} />;
      case 'privacy-policy':
        return <PrivacyPolicyPage onNavigate={navigate} />;
      case 'terms-and-conditions':
        return <TermsConditionsPage onNavigate={navigate} />;
      case 'payment-policy':
        return <PaymentPolicyPage onNavigate={navigate} />;
      case 'refund-and-cancellation-policy':
        return <RefundCancellationPolicyPage onNavigate={navigate} />;
      case 'service-delivery-policy':
        return <ServiceDeliveryPolicyPage onNavigate={navigate} />;
      case 'contact':
        return (
          <ContactPage
            subject={route.subject}
            settings={settings}
            onNavigate={navigate}
          />
        );
    }
  };

  return (
    <div className="relative min-h-screen text-pearl">
      <AuroraBackdrop />
      <div className="relative z-10 flex min-h-screen flex-col">
        <AuroraHeader route={route} onNavigate={navigate} />
        <main key={getRouteKey(route)} className="animate-page-enter flex-1">
          {renderPage()}
        </main>
        <AuroraFooter settings={settings} onNavigate={navigate} />
      </div>
    </div>
  );
}

export default App;
