import { ACADEMY_COURSES, AcademyCourse } from './academyData';
import { getCourseMeta } from './courseExtras';
import type { AppRoute } from './router';
import { getServiceDetail } from './serviceDetails';
import { SERVICES, STUDIO_INFO, ServiceItem } from './studioData';

const PUBLIC_SITE_ORIGIN = 'https://as-creative-hub.ai.studio';

function localServicePath(slug: string): string {
  return `/services/${encodeURIComponent(slug)}`;
}

function localCoursePath(slug: string): string {
  return `/courses/${encodeURIComponent(slug)}`;
}

function localCanonical(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return `${PUBLIC_SITE_ORIGIN}/`;
    case 'about':
      return `${PUBLIC_SITE_ORIGIN}/about`;
    case 'about-admin':
      return `${PUBLIC_SITE_ORIGIN}/about/admin`;
    case 'inspirations':
      return `${PUBLIC_SITE_ORIGIN}/inspirations`;
    case 'leadership':
      return `${PUBLIC_SITE_ORIGIN}/leadership`;
    case 'achievements':
      return `${PUBLIC_SITE_ORIGIN}/achievements`;
    case 'courses':
      return `${PUBLIC_SITE_ORIGIN}/courses`;
    case 'course-detail':
      return `${PUBLIC_SITE_ORIGIN}${localCoursePath(route.slug)}`;
    case 'services':
      return `${PUBLIC_SITE_ORIGIN}/services`;
    case 'service-detail':
      return `${PUBLIC_SITE_ORIGIN}${localServicePath(route.slug)}`;
    case 'portfolio':
      return `${PUBLIC_SITE_ORIGIN}/portfolio`;
    case 'verify':
      return `${PUBLIC_SITE_ORIGIN}/verify`;
    case 'resources':
      return `${PUBLIC_SITE_ORIGIN}/resources`;
    case 'resources-premium':
      return `${PUBLIC_SITE_ORIGIN}/resources/premium`;
    case 'resources-student':
      return `${PUBLIC_SITE_ORIGIN}/resources/student`;
    case 'resource-detail':
      return `${PUBLIC_SITE_ORIGIN}/resources/item/${encodeURIComponent(route.id)}`;
    case 'resources-admin':
      return `${PUBLIC_SITE_ORIGIN}/resources/admin`;
    case 'privacy-policy':
      return `${PUBLIC_SITE_ORIGIN}/privacy-policy`;
    case 'terms-and-conditions':
      return `${PUBLIC_SITE_ORIGIN}/terms-and-conditions`;
    case 'payment-policy':
      return `${PUBLIC_SITE_ORIGIN}/payment-policy`;
    case 'refund-and-cancellation-policy':
      return `${PUBLIC_SITE_ORIGIN}/refund-and-cancellation-policy`;
    case 'service-delivery-policy':
      return `${PUBLIC_SITE_ORIGIN}/service-delivery-policy`;
    case 'contact':
      return `${PUBLIC_SITE_ORIGIN}/contact`;
  }
}

export interface ServiceSeoEntry {
  targetPhrase: string;
  seoTitle: string;
  metaDescription: string;
  availabilityNote: string;
  relatedCourseIds: string[];
}

export interface CourseSeoEntry {
  targetPhrase: string;
  seoTitle: string;
  metaDescription: string;
  availabilityNote: string;
  relatedServiceIds: string[];
}

const DEFAULT_OG_IMAGE = `${PUBLIC_SITE_ORIGIN}${STUDIO_INFO.logoOriginal}`;
const DEFAULT_OG_ALT = 'AS Creative Hub – Digital Services & Professional Courses';

/**
 * Hand-tuned, unique SEO metadata and cross-division internal links for all 16 official services.
 * Strictly grounded in existing SERVICES and SERVICE_DETAILS_MAP data (no invented prices,
 * ratings, reviews, certifications, or awards).
 */
export const SERVICE_SEO_MAP: Record<string, ServiceSeoEntry> = {
  'graphic-design': {
    targetPhrase: 'graphic design services Kovilpatti',
    seoTitle: 'Graphic Design Services in Kovilpatti – AS Creative Hub',
    metaDescription:
      'Graphic design services in Kovilpatti, Tamil Nadu: logos, posters, brochures, menus, packaging, certificates & print/digital files by AS Creative Hub.',
    availabilityNote: 'Available for clients in Kovilpatti, Tamil Nadu and remote projects.',
    relatedCourseIds: ['graphic-design-creative-design', 'freelancing-career-development'],
  },
  'social-media-designs': {
    targetPhrase: 'social media post design services',
    seoTitle: 'Social Media Design Services – AS Creative Hub',
    metaDescription:
      'Custom Instagram posts, carousels, stories, Facebook, LinkedIn & festival creatives designed by AS Creative Hub in Kovilpatti, Tamil Nadu.',
    availabilityNote: 'Serving creators and businesses in Kovilpatti, Tamil Nadu and online.',
    relatedCourseIds: ['digital-marketing-social-media', 'graphic-design-creative-design'],
  },
  'branding-identity': {
    targetPhrase: 'branding and logo design Kovilpatti',
    seoTitle: 'Branding & Logo Identity Design – AS Creative Hub',
    metaDescription:
      'Logo systems, brand guidelines, color palettes, typography & stationery design in Kovilpatti, Tamil Nadu. Build a consistent visual identity.',
    availabilityNote: 'Tailored brand systems for Kovilpatti, Tamil Nadu and growing ventures.',
    relatedCourseIds: ['graphic-design-creative-design', 'freelancing-career-development'],
  },
  'print-publishing': {
    targetPhrase: 'print and packaging design services',
    seoTitle: 'Print & Publishing Design Services – AS Creative Hub',
    metaDescription:
      'Press-ready book covers, magazine layouts, packaging, labels, invitations, calendars & visiting cards by AS Creative Hub, Kovilpatti, Tamil Nadu.',
    availabilityNote: 'CMYK print-ready artwork for Kovilpatti, Tamil Nadu and remote orders.',
    relatedCourseIds: ['graphic-design-creative-design', 'office-productivity-skills'],
  },
  'video-editing-motion': {
    targetPhrase: 'video editing services Kovilpatti',
    seoTitle: 'Video Editing & Motion Graphics – AS Creative Hub',
    metaDescription:
      'Video editing services in Kovilpatti, Tamil Nadu for YouTube, Reels, Shorts, promo ads, logo intros, 2D animation & captions by AS Creative Hub.',
    availabilityNote: 'Remote and Kovilpatti, Tamil Nadu video post-production support.',
    relatedCourseIds: ['video-editing-animation', 'photography-media-production'],
  },
  'youtube-creator': {
    targetPhrase: 'YouTube thumbnail and channel branding services',
    seoTitle: 'YouTube Branding & Thumbnail Design – AS Creative Hub',
    metaDescription:
      'YouTube channel branding, thumbnails, banners, intros, scripts & Shorts creative kits crafted by AS Creative Hub for educators and creators.',
    availabilityNote: 'Built for creators in Tamil Nadu and online channels worldwide.',
    relatedCourseIds: ['digital-marketing-social-media', 'video-editing-animation'],
  },
  'photography-editing': {
    targetPhrase: 'photo editing and retouching services',
    seoTitle: 'Photo Editing & Retouching Services – AS Creative Hub',
    metaDescription:
      'Product & portrait photo editing, background removal, retouching, color correction & compositing by AS Creative Hub in Kovilpatti, Tamil Nadu.',
    availabilityNote: 'High-resolution image retouching for Kovilpatti, Tamil Nadu and online sellers.',
    relatedCourseIds: ['photography-professional-skills', 'photography-media-production'],
  },
  '3d-digital-art': {
    targetPhrase: '3D logo and product mockup design',
    seoTitle: '3D Logo, Mockup & Digital Art – AS Creative Hub',
    metaDescription:
      '3D logo concepts, typography, product mockups, character art & concept visuals crafted by AS Creative Hub for launches and digital brands.',
    availabilityNote: 'Custom 3D visuals for Kovilpatti, Tamil Nadu and remote campaigns.',
    relatedCourseIds: ['graphic-design-creative-design', 'video-editing-animation'],
  },
  'ui-ux-web-design': {
    targetPhrase: 'UI UX and website design services',
    seoTitle: 'UI/UX & Website Design Services – AS Creative Hub',
    metaDescription:
      'Responsive website UI, mobile app screens, wireframes, prototypes & design systems from AS Creative Hub in Kovilpatti, Tamil Nadu.',
    availabilityNote: 'Interface design for startups and businesses in Tamil Nadu and online.',
    relatedCourseIds: ['web-design-development', 'software-application-development'],
  },
  'website-development': {
    targetPhrase: 'web development services Kovilpatti',
    seoTitle: 'Web Development Services in Kovilpatti – AS Creative Hub',
    metaDescription:
      'Website development in Kovilpatti, Tamil Nadu: business, portfolio, educational & e-commerce sites, dashboards & full-stack builds by AS Creative Hub.',
    availabilityNote: 'Custom responsive websites for Kovilpatti, Tamil Nadu and global clients.',
    relatedCourseIds: ['web-design-development', 'programming-software-development'],
  },
  'ai-creations': {
    targetPhrase: 'AI creative and content generation services',
    seoTitle: 'AI Solutions & Creative Services – AS Creative Hub',
    metaDescription:
      'AI image & video generation, product mockups, voice-over, storyboards, logos & presentation concepts by AS Creative Hub in Kovilpatti, Tamil Nadu.',
    availabilityNote: 'Responsible AI creative support for Tamil Nadu businesses and remote teams.',
    relatedCourseIds: ['ai-emerging-technology', 'digital-marketing-social-media'],
  },
  'ecommerce-product-visuals': {
    targetPhrase: 'e-commerce product listing graphic design',
    seoTitle: 'E-Commerce & Product Visual Design – AS Creative Hub',
    metaDescription:
      'Storefront banners, A+ listing graphics, catalog layouts, product retouching & 3D mockups for online stores by AS Creative Hub.',
    availabilityNote: 'Listing-ready visuals for online sellers in Tamil Nadu and across India.',
    relatedCourseIds: ['ecommerce-online-business', 'photography-media-production'],
  },
  'digital-marketing-creations': {
    targetPhrase: 'digital marketing ad creative design',
    seoTitle: 'Digital Marketing Creative Design – AS Creative Hub',
    metaDescription:
      'Campaign designs, ad creatives, promotional banners, email templates & marketing infographics created by AS Creative Hub in Kovilpatti, Tamil Nadu.',
    availabilityNote: 'Campaign assets for businesses in Kovilpatti, Tamil Nadu and remote brands.',
    relatedCourseIds: ['digital-marketing-social-media', 'ai-emerging-technology'],
  },
  'presentation-document-design': {
    targetPhrase: 'pitch deck and presentation design services',
    seoTitle: 'Presentation & Document Design – AS Creative Hub',
    metaDescription:
      'PowerPoint decks, pitch decks, company profiles, proposals, resumes, e-books & workbooks designed by AS Creative Hub in Kovilpatti, Tamil Nadu.',
    availabilityNote: 'Editable decks and PDFs for founders, students, and teams online.',
    relatedCourseIds: ['office-productivity-skills', 'communication-professional-development'],
  },
  'educational-academic-creations': {
    targetPhrase: 'educational content and worksheet design',
    seoTitle: 'Educational & Academic Design Services – AS Creative Hub',
    metaDescription:
      'Course slides, study guides, worksheets, question papers, training manuals & certificates designed for educators by AS Creative Hub.',
    availabilityNote: 'Supporting schools, colleges, and online educators across Tamil Nadu.',
    relatedCourseIds: ['office-productivity-skills', 'communication-professional-development'],
  },
  'freelancing-creative-learning': {
    targetPhrase: 'portfolio design for freelancers and students',
    seoTitle: 'Freelancer & Portfolio Design Projects – AS Creative Hub',
    metaDescription:
      'Portfolio layouts, freelancer profiles, case studies & showcase projects for designers, developers, students & creators at AS Creative Hub.',
    availabilityNote: 'Built for independent creators and learners in Tamil Nadu and online.',
    relatedCourseIds: ['freelancing-career-development', 'web-design-development'],
  },
};

/**
 * Hand-tuned, unique SEO metadata and cross-division internal links for all 15 official courses.
 * Strictly grounded in ACADEMY_COURSES and COURSE_VISUAL_META data (no invented fees,
 * ratings, reviews, guarantees, or credentials).
 */
export const COURSE_SEO_MAP: Record<string, CourseSeoEntry> = {
  'freelancing-career-development': {
    targetPhrase: 'freelancing course online Tamil Nadu',
    seoTitle: 'Freelancing & Career Development Course – AS Creative Hub',
    metaDescription:
      '3-month live & recorded online freelancing course: Fiverr, Upwork, portfolio building, client outreach & personal branding at AS Creative Hub.',
    availabilityNote: 'Live & recorded online classes from AS Creative Hub, Kovilpatti, Tamil Nadu.',
    relatedServiceIds: ['freelancing-creative-learning', 'branding-identity'],
  },
  'graphic-design-creative-design': {
    targetPhrase: 'graphic design course online',
    seoTitle: 'Graphic Design & Canva Course Online – AS Creative Hub',
    metaDescription:
      '5-month live & recorded graphic design course covering Canva, Photoshop, Illustrator, logos & social media posters at AS Creative Hub.',
    availabilityNote: 'Live & recorded online classes from AS Creative Hub, Kovilpatti, Tamil Nadu.',
    relatedServiceIds: ['graphic-design', 'branding-identity'],
  },
  'video-editing-animation': {
    targetPhrase: 'video editing and animation course online',
    seoTitle: 'Video Editing & Animation Course – AS Creative Hub',
    metaDescription:
      '5-month online video editing & motion graphics course: Premiere Pro, DaVinci Resolve, CapCut, Reels, logo intros & 2D animation.',
    availabilityNote: 'Live & recorded online classes from AS Creative Hub, Kovilpatti, Tamil Nadu.',
    relatedServiceIds: ['video-editing-motion', 'youtube-creator'],
  },
  'digital-marketing-social-media': {
    targetPhrase: 'digital marketing course online',
    seoTitle: 'Digital Marketing & Social Media Course – AS Creative Hub',
    metaDescription:
      '4-month live & recorded digital marketing course covering SEO, social media management, Meta & Google Ads basics, content & YouTube growth.',
    availabilityNote: 'Live & recorded online classes from AS Creative Hub, Kovilpatti, Tamil Nadu.',
    relatedServiceIds: ['digital-marketing-creations', 'social-media-designs'],
  },
  'ai-emerging-technology': {
    targetPhrase: 'AI tools and prompt engineering course',
    seoTitle: 'AI Tools & Prompt Engineering Course – AS Creative Hub',
    metaDescription:
      '5-month online AI course covering ChatGPT, Gemini, prompt engineering, AI image & video creation, voice-over & workflow productivity.',
    availabilityNote: 'Live & recorded online classes from AS Creative Hub, Kovilpatti, Tamil Nadu.',
    relatedServiceIds: ['ai-creations', 'digital-marketing-creations'],
  },
  'web-design-development': {
    targetPhrase: 'web design and development course online',
    seoTitle: 'Web Design & Development Course – AS Creative Hub',
    metaDescription:
      '6-month live & recorded web development course covering HTML, CSS, JavaScript, UI/UX, WordPress, responsive sites & deployment.',
    availabilityNote: 'Live & recorded online classes from AS Creative Hub, Kovilpatti, Tamil Nadu.',
    relatedServiceIds: ['website-development', 'ui-ux-web-design'],
  },
  'programming-software-development': {
    targetPhrase: 'Python and programming course online',
    seoTitle: 'Programming & Python Development Course – AS Creative Hub',
    metaDescription:
      '6-month programming course covering Python, Java, C/C++ basics, logic, OOP, debugging & practical software projects at AS Creative Hub.',
    availabilityNote: 'Live & recorded online classes from AS Creative Hub, Kovilpatti, Tamil Nadu.',
    relatedServiceIds: ['website-development', 'ai-creations'],
  },
  'photography-professional-skills': {
    targetPhrase: 'photography and photo editing course',
    seoTitle: 'Photography & Photo Editing Course – AS Creative Hub',
    metaDescription:
      '6-month course covering DSLR/mirrorless camera skills, lighting, composition, Lightroom, Photoshop retouching & resume/CV design.',
    availabilityNote: 'Guided online learning from AS Creative Hub, Kovilpatti, Tamil Nadu.',
    relatedServiceIds: ['photography-editing', 'ecommerce-product-visuals'],
  },
  'office-productivity-skills': {
    targetPhrase: 'MS Office and Excel course online',
    seoTitle: 'MS Office, Excel & Workspace Course – AS Creative Hub',
    metaDescription:
      '4-month live & recorded course covering Microsoft Word, Advanced Excel, PowerPoint presentations, Google Workspace & computer fundamentals.',
    availabilityNote: 'Live & recorded online classes from AS Creative Hub, Kovilpatti, Tamil Nadu.',
    relatedServiceIds: ['presentation-document-design', 'educational-academic-creations'],
  },
  'software-application-development': {
    targetPhrase: 'mobile app and software development course',
    seoTitle: 'Software & App Development Course – AS Creative Hub',
    metaDescription:
      '6-month online course covering mobile & web app planning, UI/UX, Java, JavaScript, APIs, database basics, testing & deployment.',
    availabilityNote: 'Live & recorded online classes from AS Creative Hub, Kovilpatti, Tamil Nadu.',
    relatedServiceIds: ['ui-ux-web-design', 'website-development'],
  },
  'data-science-analytics': {
    targetPhrase: 'data analytics and data science course',
    seoTitle: 'Data Science & Analytics Course – AS Creative Hub',
    metaDescription:
      '6-month online course covering Excel Pivot Tables, Python, Pandas, Power BI dashboards, statistics & machine learning fundamentals.',
    availabilityNote: 'Live & recorded online classes from AS Creative Hub, Kovilpatti, Tamil Nadu.',
    relatedServiceIds: ['presentation-document-design', 'ai-creations'],
  },
  'cybersecurity-networking': {
    targetPhrase: 'cybersecurity and networking course online',
    seoTitle: 'Cybersecurity & Networking Course – AS Creative Hub',
    metaDescription:
      '6-month course covering IP addressing, OSI & TCP/IP, routing & switching, firewalls, threat awareness & ethical security lab basics.',
    availabilityNote: 'Live & recorded online classes from AS Creative Hub, Kovilpatti, Tamil Nadu.',
    relatedServiceIds: ['website-development', 'educational-academic-creations'],
  },
  'ecommerce-online-business': {
    targetPhrase: 'e-commerce and Shopify course online',
    seoTitle: 'E-Commerce & Shopify Business Course – AS Creative Hub',
    metaDescription:
      '6-month online course covering Shopify, WooCommerce, product listing, store operations, dropshipping basics & e-commerce marketing.',
    availabilityNote: 'Live & recorded online classes from AS Creative Hub, Kovilpatti, Tamil Nadu.',
    relatedServiceIds: ['ecommerce-product-visuals', 'website-development'],
  },
  'communication-professional-development': {
    targetPhrase: 'spoken English and interview skills course',
    seoTitle: 'Communication & Spoken English Course – AS Creative Hub',
    metaDescription:
      '4-month course covering spoken English, business communication, email etiquette, resume writing, interview prep & leadership skills.',
    availabilityNote: 'Live & recorded online classes from AS Creative Hub, Kovilpatti, Tamil Nadu.',
    relatedServiceIds: ['presentation-document-design', 'freelancing-creative-learning'],
  },
  'photography-media-production': {
    targetPhrase: 'videography and media production course',
    seoTitle: 'Media Production & Videography Course – AS Creative Hub',
    metaDescription:
      '6-month course covering pre-production, scriptwriting, videography, audio recording, product photography, editing & color grading.',
    availabilityNote: 'Guided online training from AS Creative Hub, Kovilpatti, Tamil Nadu.',
    relatedServiceIds: ['video-editing-motion', 'photography-editing'],
  },
};

export function getServiceSeo(slug: string): ServiceSeoEntry | undefined {
  return SERVICE_SEO_MAP[slug];
}

export function getCourseSeo(slug: string): CourseSeoEntry | undefined {
  return COURSE_SEO_MAP[slug];
}

export function getRelatedCoursesForService(serviceId: string): AcademyCourse[] {
  const entry = SERVICE_SEO_MAP[serviceId];
  if (!entry) return [];
  return entry.relatedCourseIds
    .map((id) => ACADEMY_COURSES.find((c) => c.id === id))
    .filter((c): c is AcademyCourse => Boolean(c));
}

export function getRelatedServicesForCourse(courseId: string): ServiceItem[] {
  const entry = COURSE_SEO_MAP[courseId];
  if (!entry) return [];
  return entry.relatedServiceIds
    .map((id) => SERVICES.find((s) => s.id === id))
    .filter((s): s is ServiceItem => Boolean(s));
}

export function durationLabelToIso(duration: string): string | undefined {
  const match = duration.trim().match(/^(\d+)\s*months?$/i);
  if (match) return `P${match[1]}M`;
  const weeks = duration.trim().match(/^(\d+)\s*weeks?$/i);
  if (weeks) return `P${weeks[1]}W`;
  return undefined;
}

export function getRouteRobots(route: AppRoute): string {
  if (route.page === 'about-admin' || route.page === 'resources-admin') {
    return 'noindex, nofollow';
  }
  return 'index, follow';
}

export function getRouteSocialImage(route: AppRoute): { url: string; alt: string } {
  if (route.page === 'service-detail') {
    const service = SERVICES.find((s) => s.id === route.slug);
    if (service) {
      const detail = getServiceDetail(service);
      if (detail.imageUrl && detail.imageUrl.startsWith('/assets/')) {
        return { url: `${PUBLIC_SITE_ORIGIN}${detail.imageUrl}`, alt: detail.imageAlt };
      }
    }
  }
  if (route.page === 'course-detail') {
    const course = ACADEMY_COURSES.find((c) => c.id === route.slug);
    if (course) {
      const meta = getCourseMeta(course);
      if (meta.imageUrl && meta.imageUrl.startsWith('/assets/')) {
        return { url: `${PUBLIC_SITE_ORIGIN}${meta.imageUrl}`, alt: meta.imageAlt };
      }
    }
  }
  return { url: DEFAULT_OG_IMAGE, alt: DEFAULT_OG_ALT };
}

function buildBreadcrumbList(items: Array<{ name: string; url: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

const ORG_PROVIDER_REF = {
  '@type': 'Organization',
  name: STUDIO_INFO.name,
  url: `${PUBLIC_SITE_ORIGIN}/`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kovilpatti',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
};

const AREA_SERVED_LIST = [
  { '@type': 'City', name: 'Kovilpatti' },
  { '@type': 'AdministrativeArea', name: 'Tamil Nadu' },
  { '@type': 'Country', name: 'India' },
];

/**
 * Generates accurate, non-misleading Schema.org JSON-LD for the active route.
 * Never outputs fabricated prices, ratings, reviews, awards, or unverified claims.
 */
export function buildRouteJsonLd(route: AppRoute): Record<string, unknown> | null {
  const homeUrl = `${PUBLIC_SITE_ORIGIN}/`;
  const canonical = localCanonical(route);

  switch (route.page) {
    case 'home':
    case 'about-admin':
    case 'resources-admin':
    case 'resource-detail':
      return null;

    case 'services':
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList([
            { name: 'Home', url: homeUrl },
            { name: 'Digital Services', url: canonical },
          ]),
          {
            '@type': 'ItemList',
            name: 'AS Creative Hub Digital Services',
            description:
              '16 Digital Services offered by AS Creative Hub in Kovilpatti, Tamil Nadu and remotely.',
            numberOfItems: SERVICES.length,
            itemListElement: SERVICES.map((svc, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: svc.title,
              url: `${PUBLIC_SITE_ORIGIN}${localServicePath(svc.id)}`,
            })),
          },
        ],
      };

    case 'service-detail': {
      const service = SERVICES.find((s) => s.id === route.slug);
      if (!service) return null;
      const detail = getServiceDetail(service);
      const seo = SERVICE_SEO_MAP[service.id];
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList([
            { name: 'Home', url: homeUrl },
            { name: 'Digital Services', url: `${PUBLIC_SITE_ORIGIN}/services` },
            { name: service.title, url: canonical },
          ]),
          {
            '@type': 'Service',
            name: service.title,
            serviceType: service.title,
            category: service.category,
            url: canonical,
            description: seo?.metaDescription || detail.overview,
            image: detail.imageUrl?.startsWith('/assets/')
              ? `${PUBLIC_SITE_ORIGIN}${detail.imageUrl}`
              : DEFAULT_OG_IMAGE,
            provider: ORG_PROVIDER_REF,
            areaServed: AREA_SERVED_LIST,
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: `${service.title} Deliverables`,
              itemListElement: detail.deliverableList.map((item) => ({
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: item,
                },
              })),
            },
          },
        ],
      };
    }

    case 'courses':
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList([
            { name: 'Home', url: homeUrl },
            { name: 'Professional Courses', url: canonical },
          ]),
          {
            '@type': 'ItemList',
            name: 'AS Creative Hub Professional Courses & Skill Development',
            description:
              '15 Professional Courses & Skill Development categories delivered via live and recorded online classes by AS Creative Hub.',
            numberOfItems: ACADEMY_COURSES.length,
            itemListElement: ACADEMY_COURSES.map((course, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: course.title,
              url: `${PUBLIC_SITE_ORIGIN}${localCoursePath(course.id)}`,
            })),
          },
        ],
      };

    case 'course-detail': {
      const course = ACADEMY_COURSES.find((c) => c.id === route.slug);
      if (!course) return null;
      const meta = getCourseMeta(course);
      const seo = COURSE_SEO_MAP[course.id];
      const timeRequired = durationLabelToIso(course.duration);
      const teaches = [
        ...course.includedCourses,
        ...course.modules.map((m) => m.title.replace(/^Module\s+\d+\s*[–-]\s*/i, '')),
      ];
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList([
            { name: 'Home', url: homeUrl },
            { name: 'Professional Courses', url: `${PUBLIC_SITE_ORIGIN}/courses` },
            { name: course.title, url: canonical },
          ]),
          {
            '@type': 'Course',
            name: course.title,
            url: canonical,
            description: seo?.metaDescription || course.description,
            image: meta.imageUrl?.startsWith('/assets/')
              ? `${PUBLIC_SITE_ORIGIN}${meta.imageUrl}`
              : DEFAULT_OG_IMAGE,
            inLanguage: ['en', 'ta'],
            ...(timeRequired ? { timeRequired } : {}),
            teaches,
            provider: {
              '@type': 'EducationalOrganization',
              name: 'AS Creative Hub Academy',
              url: `${PUBLIC_SITE_ORIGIN}/courses`,
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Kovilpatti',
                addressRegion: 'Tamil Nadu',
                addressCountry: 'IN',
              },
            },
            hasCourseInstance: {
              '@type': 'CourseInstance',
              courseMode: 'online',
              ...(timeRequired ? { courseWorkload: timeRequired } : {}),
            },
          },
        ],
      };
    }

    case 'about':
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList([
            { name: 'Home', url: homeUrl },
            { name: 'About', url: canonical },
          ]),
        ],
      };

    case 'inspirations':
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList([
            { name: 'Home', url: homeUrl },
            { name: 'About', url: `${PUBLIC_SITE_ORIGIN}/about` },
            { name: 'Our Inspirations', url: canonical },
          ]),
        ],
      };

    case 'leadership':
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList([
            { name: 'Home', url: homeUrl },
            { name: 'About', url: `${PUBLIC_SITE_ORIGIN}/about` },
            { name: 'Leadership & Team', url: canonical },
          ]),
        ],
      };

    case 'achievements':
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList([
            { name: 'Home', url: homeUrl },
            { name: 'About', url: `${PUBLIC_SITE_ORIGIN}/about` },
            { name: 'Achievements & Milestones', url: canonical },
          ]),
        ],
      };

    case 'portfolio':
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList([
            { name: 'Home', url: homeUrl },
            { name: 'Portfolio', url: canonical },
          ]),
        ],
      };

    case 'verify':
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList([
            { name: 'Home', url: homeUrl },
            { name: 'Verify Certificate', url: canonical },
          ]),
        ],
      };

    case 'resources':
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList([
            { name: 'Home', url: homeUrl },
            { name: 'Resources', url: canonical },
          ]),
        ],
      };

    case 'resources-premium':
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList([
            { name: 'Home', url: homeUrl },
            { name: 'Resources', url: `${PUBLIC_SITE_ORIGIN}/resources` },
            { name: 'Premium Resources', url: canonical },
          ]),
        ],
      };

    case 'resources-student':
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList([
            { name: 'Home', url: homeUrl },
            { name: 'Resources', url: `${PUBLIC_SITE_ORIGIN}/resources` },
            { name: 'Student Resources', url: canonical },
          ]),
        ],
      };

    case 'privacy-policy':
    case 'terms-and-conditions':
    case 'payment-policy':
    case 'refund-and-cancellation-policy':
    case 'service-delivery-policy': {
      const legalMeta: Record<
        | 'privacy-policy'
        | 'terms-and-conditions'
        | 'payment-policy'
        | 'refund-and-cancellation-policy'
        | 'service-delivery-policy',
        { name: string; description: string }
      > = {
        'privacy-policy': {
          name: 'Privacy Policy',
          description:
            'How AS Creative Hub handles name, email address, and phone number submitted for Digital Services and online Professional Courses inquiries.',
        },
        'terms-and-conditions': {
          name: 'Terms & Conditions',
          description:
            'Terms & Conditions governing AS Creative Hub Digital Services projects and online Professional Courses & Skill Development.',
        },
        'payment-policy': {
          name: 'Payment Policy',
          description:
            'Accepted payment methods (UPI, Google Pay, PhonePe, Bank Transfer) and verification details for AS Creative Hub.',
        },
        'refund-and-cancellation-policy': {
          name: 'Refund & Cancellation Policy',
          description:
            'Fair and transparent cancellation and refund considerations for AS Creative Hub Digital Services and Professional Courses.',
        },
        'service-delivery-policy': {
          name: 'Service Delivery Policy',
          description:
            'Digital Services deliverable formats (PNG, JPG, PDF), revisions, and online live and recorded course delivery details.',
        },
      };
      const entry = legalMeta[route.page];
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList([
            { name: 'Home', url: homeUrl },
            { name: entry.name, url: canonical },
          ]),
          {
            '@type': 'WebPage',
            name: `AS Creative Hub | ${entry.name}`,
            url: canonical,
            description: entry.description,
            dateModified: '2026-12-28',
            isPartOf: {
              '@type': 'WebSite',
              name: STUDIO_INFO.name,
              url: homeUrl,
            },
            publisher: ORG_PROVIDER_REF,
          },
        ],
      };
    }

    case 'contact':
      return {
        '@context': 'https://schema.org',
        '@graph': [
          buildBreadcrumbList([
            { name: 'Home', url: homeUrl },
            { name: 'Contact', url: canonical },
          ]),
          {
            '@type': 'ContactPage',
            name: 'Contact AS Creative Hub',
            url: canonical,
            description:
              'Contact AS Creative Hub in Kovilpatti, Tamil Nadu for Digital Services and Professional Courses & Skill Development inquiries.',
            mainEntity: ORG_PROVIDER_REF,
          },
        ],
      };
  }
}
