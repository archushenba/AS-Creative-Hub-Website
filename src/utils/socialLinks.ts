import { STUDIO_INFO } from './studioData';

export type SocialPlatformId = 'instagram' | 'youtube' | 'facebook' | 'linkedin';

export interface SocialSettingsInput {
  brandName?: string;
  slogan?: string;
  email?: string;
  instagramHandle?: string;
  instagramUrl?: string;
  youtubeLabel?: string;
  youtubeUrl?: string;
  facebookLabel?: string;
  facebookUrl?: string;
  linkedinLabel?: string;
  linkedinUrl?: string;
}

export interface ResolvedSocialLink {
  id: SocialPlatformId;
  name: string;
  handle: string;
  url: string;
  subtitle: string;
}

export const SITE_CANONICAL_URL = 'https://as-creative-hub-website-main.vercel.app/';
export const SITE_LOGO_ABSOLUTE_URL =
  'https://as-creative-hub-website-main.vercel.app/assets/aistudio/AS_Creative_Hub_Luxury_Monogram_Logo_7af3edfa.png';

export const BRAND_POSITIONING_TITLE =
  'AS Creative Hub – Digital Services & Professional Skill Development Academy';
export const SITE_META_DESCRIPTION =
  'AS Creative Hub offers digital services, professional courses and skill development through online learning. Learn • Create • Grow. Based in Kovilpatti, Tamil Nadu.';
export const BRAND_POSITIONING_DESCRIPTION =
  'AS Creative Hub – Digital Services & Professional Skill Development Academy. Two equal divisions: (1) Digital Services including Graphic Design, Branding, Website Design & Development, Photo/Video Editing, Social Media Design, AI Solutions, and Business Digital Services; and (2) Professional Courses & Skill Development offering live and recorded online classes in digital, creative, technical, AI, and freelancing skills.';

/**
 * Only allows safe absolute HTTPS URLs (rejects javascript:, http:, data:, relative, or malformed URLs).
 */
export function normalizeSocialUrl(raw: string | undefined): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' || !parsed.hostname || !parsed.hostname.includes('.')) {
      return '';
    }
    return trimmed;
  } catch {
    return '';
  }
}

export function isValidOptionalHttpsUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  return Boolean(normalizeSocialUrl(trimmed));
}

function pickUrl(override: string | undefined, fallback: string): string {
  // Explicit empty string from CMS means admin intentionally cleared/hid the profile URL.
  if (typeof override === 'string') {
    return normalizeSocialUrl(override);
  }
  return normalizeSocialUrl(fallback);
}

/**
 * Resolves the 4 primary social platforms (Instagram, YouTube, Facebook, LinkedIn).
 * Never invents URLs — platforms with blank or invalid URLs are omitted from output.
 */
export function resolveSocialLinks(settings?: SocialSettingsInput | null): ResolvedSocialLink[] {
  const candidates: ResolvedSocialLink[] = [
    {
      id: 'instagram',
      name: 'Instagram',
      handle: settings?.instagramHandle?.trim() || STUDIO_INFO.instagramHandle,
      url: pickUrl(settings?.instagramUrl, STUDIO_INFO.instagramUrl),
      subtitle: 'Digital services showcases, reels & course updates',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      handle: settings?.youtubeLabel?.trim() || STUDIO_INFO.youtubeLabel,
      url: pickUrl(settings?.youtubeUrl, STUDIO_INFO.youtubeUrl),
      subtitle: 'Creative tutorials, AI tools & learning walkthroughs',
    },
    {
      id: 'facebook',
      name: 'Facebook',
      handle: settings?.facebookLabel?.trim() || STUDIO_INFO.facebookLabel,
      url: pickUrl(settings?.facebookUrl, STUDIO_INFO.facebookUrl),
      subtitle: 'Digital services, live & recorded course updates',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: settings?.linkedinLabel?.trim() || STUDIO_INFO.linkedinLabel,
      url: pickUrl(settings?.linkedinUrl, STUDIO_INFO.linkedinUrl),
      subtitle: 'Business digital solutions, academy & studio updates',
    },
  ];

  return candidates.filter((item) => item.url.length > 0);
}

/**
 * Builds verified sameAs URLs for Organization JSON-LD Schema.
 * Includes only valid HTTPS social URLs (plus verified existing GitHub URL if present).
 */
export function buildVerifiedSameAs(settings?: SocialSettingsInput | null): string[] {
  const socialUrls = resolveSocialLinks(settings).map((item) => item.url);
  const githubUrl = normalizeSocialUrl(STUDIO_INFO.githubUrl);
  const combined = githubUrl ? [...socialUrls, githubUrl] : socialUrls;
  return Array.from(new Set(combined));
}

export function buildOrganizationJsonLd(settings?: SocialSettingsInput | null) {
  const brandName = settings?.brandName?.trim() || STUDIO_INFO.name;
  const slogan = settings?.slogan?.trim() || STUDIO_INFO.slogan;
  const email = settings?.email?.trim() || STUDIO_INFO.email;
  const sameAs = buildVerifiedSameAs(settings);

  const organization: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${SITE_CANONICAL_URL}#organization`,
    name: brandName,
    alternateName: BRAND_POSITIONING_TITLE,
    url: SITE_CANONICAL_URL,
    slogan,
    description: SITE_META_DESCRIPTION,
    email,
    telephone: STUDIO_INFO.phoneDisplay,
    logo: SITE_LOGO_ABSOLUTE_URL,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kovilpatti',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    knowsAbout: [
      'Graphic Design',
      'Branding',
      'Website Design & Development',
      'Photo & Video Editing',
      'Social Media Design',
      'AI Solutions',
      'Business Digital Services',
      'Professional Courses & Skill Development',
      'Live and Recorded Online Classes',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'AS Creative Hub Divisions',
      itemListElement: [
        {
          '@type': 'OfferCatalog',
          name: 'Digital Services',
          url: `${SITE_CANONICAL_URL}services`,
          description:
            'Graphic Design, Branding, Website Design & Development, Photo/Video Editing, Social Media Design, AI Solutions, and Business Digital Services.',
        },
        {
          '@type': 'OfferCatalog',
          name: 'Professional Courses & Skill Development',
          url: `${SITE_CANONICAL_URL}courses`,
          description:
            'Multiple professional courses covering digital skills, creative skills, technical skills, AI tools, and freelancing skills with both live and recorded online classes.',
        },
      ],
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: STUDIO_INFO.phoneDisplay,
      email,
      contactType: 'customer support',
      availableLanguage: ['English', 'Tamil'],
    },
  };

  if (sameAs.length > 0) {
    organization.sameAs = sameAs;
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'WebSite',
        '@id': `${SITE_CANONICAL_URL}#website`,
        name: brandName,
        alternateName: BRAND_POSITIONING_TITLE,
        url: SITE_CANONICAL_URL,
        description: SITE_META_DESCRIPTION,
        inLanguage: 'en-IN',
        publisher: {
          '@id': `${SITE_CANONICAL_URL}#organization`,
        },
      },
      {
        '@type': 'EducationalOrganization',
        name: `${brandName} Academy`,
        url: `${SITE_CANONICAL_URL}courses`,
        description:
          'Professional Courses & Skill Development division of AS Creative Hub offering 15 course categories across digital, creative, technical, AI, and freelancing skills via live and recorded online classes.',
        email,
      },
    ],
  };
}
