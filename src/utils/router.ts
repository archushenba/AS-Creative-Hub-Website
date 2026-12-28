import { findCourseBySlug } from './courseExtras';
import {
  PAYMENT_POLICY,
  PRIVACY_POLICY,
  REFUND_AND_CANCELLATION_POLICY,
  SERVICE_DELIVERY_POLICY,
  TERMS_AND_CONDITIONS,
} from './legalPoliciesData';
import { COURSE_SEO_MAP, SERVICE_SEO_MAP } from './seoCatalog';
import { findServiceBySlug } from './serviceDetails';

export const PUBLIC_SITE_ORIGIN = 'https://as-creative-hub.ai.studio';

export type AppRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'about-admin' }
  | { page: 'inspirations' }
  | { page: 'leadership' }
  | { page: 'achievements' }
  | { page: 'courses' }
  | { page: 'course-detail'; slug: string }
  | { page: 'services' }
  | { page: 'service-detail'; slug: string }
  | { page: 'portfolio' }
  | { page: 'verify' }
  | { page: 'resources' }
  | { page: 'resources-premium' }
  | { page: 'resources-student' }
  | { page: 'resource-detail'; id: string }
  | { page: 'resources-admin' }
  | { page: 'privacy-policy' }
  | { page: 'terms-and-conditions' }
  | { page: 'payment-policy' }
  | { page: 'refund-and-cancellation-policy' }
  | { page: 'service-delivery-policy' }
  | { page: 'contact'; subject?: string };

export function parseRoute(pathname: string, search: string = ''): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  if (clean === '/' || clean === '/home') return { page: 'home' };
  if (clean === '/about') return { page: 'about' };
  if (clean === '/about/admin') return { page: 'about-admin' };
  if (clean === '/inspirations' || clean === '/inspiration') return { page: 'inspirations' };
  if (clean === '/leadership' || clean === '/leadership-team') return { page: 'leadership' };
  if (clean === '/achievements' || clean === '/achievements-milestones') return { page: 'achievements' };
  if (clean === '/courses') return { page: 'courses' };
  if (clean.startsWith('/courses/')) {
    const slug = decodeURIComponent(clean.slice('/courses/'.length));
    if (slug && !slug.includes('/')) return { page: 'course-detail', slug };
    return { page: 'courses' };
  }
  if (clean === '/services') return { page: 'services' };
  if (clean.startsWith('/services/')) {
    const slug = decodeURIComponent(clean.slice('/services/'.length));
    if (slug && !slug.includes('/')) return { page: 'service-detail', slug };
    return { page: 'services' };
  }
  if (clean === '/portfolio') return { page: 'portfolio' };
  if (clean === '/verify') return { page: 'verify' };
  if (clean === '/resources') return { page: 'resources' };
  if (clean === '/resources/premium') return { page: 'resources-premium' };
  if (clean === '/resources/student') return { page: 'resources-student' };
  if (clean === '/resources/admin') return { page: 'resources-admin' };
  if (clean.startsWith('/resources/item/')) {
    const id = decodeURIComponent(clean.slice('/resources/item/'.length));
    if (id && !id.includes('/')) return { page: 'resource-detail', id };
    return { page: 'resources' };
  }
  if (clean === '/privacy-policy') return { page: 'privacy-policy' };
  if (clean === '/terms-and-conditions') return { page: 'terms-and-conditions' };
  if (clean === '/payment-policy') return { page: 'payment-policy' };
  if (clean === '/refund-and-cancellation-policy') return { page: 'refund-and-cancellation-policy' };
  if (clean === '/service-delivery-policy') return { page: 'service-delivery-policy' };
  if (clean === '/contact') {
    const subject = params.get('subject') || undefined;
    return { page: 'contact', subject };
  }

  return { page: 'home' };
}

export function routeToPath(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'about':
      return '/about';
    case 'about-admin':
      return '/about/admin';
    case 'inspirations':
      return '/inspirations';
    case 'leadership':
      return '/leadership';
    case 'achievements':
      return '/achievements';
    case 'courses':
      return '/courses';
    case 'course-detail':
      return `/courses/${encodeURIComponent(route.slug)}`;
    case 'services':
      return '/services';
    case 'service-detail':
      return `/services/${encodeURIComponent(route.slug)}`;
    case 'portfolio':
      return '/portfolio';
    case 'verify':
      return '/verify';
    case 'resources':
      return '/resources';
    case 'resources-premium':
      return '/resources/premium';
    case 'resources-student':
      return '/resources/student';
    case 'resource-detail':
      return `/resources/item/${encodeURIComponent(route.id)}`;
    case 'resources-admin':
      return '/resources/admin';
    case 'privacy-policy':
      return '/privacy-policy';
    case 'terms-and-conditions':
      return '/terms-and-conditions';
    case 'payment-policy':
      return '/payment-policy';
    case 'refund-and-cancellation-policy':
      return '/refund-and-cancellation-policy';
    case 'service-delivery-policy':
      return '/service-delivery-policy';
    case 'contact':
      return route.subject
        ? `/contact?subject=${encodeURIComponent(route.subject)}`
        : '/contact';
  }
}

export function buildCoursePath(slug: string): string {
  return `/courses/${encodeURIComponent(slug)}`;
}

export function buildServicePath(slug: string): string {
  return `/services/${encodeURIComponent(slug)}`;
}

export function buildResourceItemPath(id: string): string {
  return `/resources/item/${encodeURIComponent(id)}`;
}

export function buildContactPath(subject?: string): string {
  return subject ? `/contact?subject=${encodeURIComponent(subject)}` : '/contact';
}

export function getCanonicalUrl(route: AppRoute): string {
  // Always strip query params (e.g. ?subject= on /contact) to prevent duplicate canonical URLs.
  const path = route.page === 'contact' ? '/contact' : routeToPath(route);
  return `${PUBLIC_SITE_ORIGIN}${path}`;
}

export function getRouteTitle(route: AppRoute): string {
  const brand = 'AS Creative Hub';
  switch (route.page) {
    case 'home':
      return `${brand} – Digital Services & Professional Courses`;
    case 'about':
      return `About ${brand} – Kovilpatti, Tamil Nadu`;
    case 'about-admin':
      return `Manage About – ${brand} Admin`;
    case 'inspirations':
      return `Our Inspirations – ${brand}`;
    case 'leadership':
      return `Leadership & Team – ${brand}`;
    case 'achievements':
      return `Achievements & Milestones – ${brand}`;
    case 'courses':
      return `Professional Courses & Skill Development – ${brand}`;
    case 'course-detail': {
      const course = findCourseBySlug(route.slug);
      const seo = course ? COURSE_SEO_MAP[course.id] : undefined;
      return seo
        ? seo.seoTitle
        : course
          ? `${course.title} Course – ${brand}`
          : `Course Details – ${brand}`;
    }
    case 'services':
      return `Digital Services – Graphic Design, Web & Video | ${brand}`;
    case 'service-detail': {
      const service = findServiceBySlug(route.slug);
      const seo = service ? SERVICE_SEO_MAP[service.id] : undefined;
      return seo
        ? seo.seoTitle
        : service
          ? `${service.title} Services – ${brand}`
          : `Service Details – ${brand}`;
    }
    case 'portfolio':
      return `Portfolio Showcase – ${brand}`;
    case 'verify':
      return `Verify Certificate – ${brand}`;
    case 'resources':
      return `Learning Resources & Templates – ${brand}`;
    case 'resources-premium':
      return `Premium Creative Resources – ${brand}`;
    case 'resources-student':
      return `Student Course Materials – ${brand}`;
    case 'resource-detail':
      return `Resource Preview – ${brand}`;
    case 'resources-admin':
      return `Manage Resources – ${brand} Admin`;
    case 'privacy-policy':
      return PRIVACY_POLICY.seoTitle;
    case 'terms-and-conditions':
      return TERMS_AND_CONDITIONS.seoTitle;
    case 'payment-policy':
      return PAYMENT_POLICY.seoTitle;
    case 'refund-and-cancellation-policy':
      return REFUND_AND_CANCELLATION_POLICY.seoTitle;
    case 'service-delivery-policy':
      return SERVICE_DELIVERY_POLICY.seoTitle;
    case 'contact':
      return `Contact ${brand} – Digital Services & Course Inquiries`;
  }
}

export function getRouteDescription(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return 'AS Creative Hub in Kovilpatti offers digital services, graphic design, web development, video editing, AI solutions and professional online skill development courses.';
    case 'about':
      return 'Learn about AS Creative Hub in Kovilpatti, Tamil Nadu — established in 2026 with two equal divisions: Digital Services and Professional Courses & Skill Development.';
    case 'about-admin':
      return 'Manage AS Creative Hub About page sections, leadership profiles, milestones, and verified social media links.';
    case 'inspirations':
      return 'Meet the people whose journeys, encouragement, and values inspired the vision behind AS Creative Hub in Kovilpatti, Tamil Nadu.';
    case 'leadership':
      return 'Meet the leadership behind AS Creative Hub, founded by Archana Shenbagavalli M. in Kovilpatti, Tamil Nadu.';
    case 'achievements':
      return 'Explore AS Creative Hub foundation milestones, ongoing development, and future goals starting from 2026 in Kovilpatti, Tamil Nadu.';
    case 'courses':
      return 'Explore 15 professional courses in graphic design, web development, video editing, AI tools & digital skills via live and recorded online classes.';
    case 'course-detail': {
      const course = findCourseBySlug(route.slug);
      const seo = course ? COURSE_SEO_MAP[course.id] : undefined;
      return seo
        ? seo.metaDescription
        : course
          ? `${course.title} at AS Creative Hub: ${course.description} Available via live and recorded online classes.`
          : 'View structured modules, syllabus topics, and live or recorded online class enrollment details at AS Creative Hub.';
    }
    case 'services':
      return '16 digital services in Kovilpatti, Tamil Nadu: graphic design, branding, web development, video editing, social media & AI solutions by AS Creative Hub.';
    case 'service-detail': {
      const service = findServiceBySlug(route.slug);
      const seo = service ? SERVICE_SEO_MAP[service.id] : undefined;
      return seo
        ? seo.metaDescription
        : service
          ? `${service.title} by AS Creative Hub: ${service.summary}`
          : 'Discover deliverables, capabilities, and project inquiry options for Digital Services at AS Creative Hub.';
    }
    case 'portfolio':
      return 'View curated Graphic Design, Branding, Web Development, Video Editing, and creative showcase projects by AS Creative Hub.';
    case 'verify':
      return 'Verify official Professional Courses & Skill Development completion certificates issued by AS Creative Hub.';
    case 'resources':
      return 'Explore downloadable templates, guides, AI prompts, and learning materials for Digital Services and Skill Development at AS Creative Hub.';
    case 'resources-premium':
      return 'Access premium design templates, creative assets, and curated digital guides from AS Creative Hub.';
    case 'resources-student':
      return 'Access enrolled student course guides, worksheets, and study materials for AS Creative Hub online classes.';
    case 'resource-detail':
      return 'Preview resource details, file format, and access instructions on AS Creative Hub.';
    case 'resources-admin':
      return 'Administer AS Creative Hub resource libraries, categories, and member access.';
    case 'privacy-policy':
      return PRIVACY_POLICY.metaDescription;
    case 'terms-and-conditions':
      return TERMS_AND_CONDITIONS.metaDescription;
    case 'payment-policy':
      return PAYMENT_POLICY.metaDescription;
    case 'refund-and-cancellation-policy':
      return REFUND_AND_CANCELLATION_POLICY.metaDescription;
    case 'service-delivery-policy':
      return SERVICE_DELIVERY_POLICY.metaDescription;
    case 'contact':
      return 'Contact AS Creative Hub in Kovilpatti, Tamil Nadu for Digital Services (design, web, video) or Professional Courses & Skill Development inquiries.';
  }
}
