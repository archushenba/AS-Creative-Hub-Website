export interface InspirationProfile {
  id: 'mani-annadurai' | 'shenbagavalli-mani-annadurai';
  indexLabel: string;
  eyebrow: string;
  name: string;
  designation: string;
  initials: string;
  paragraphs: string[];
  quote: string;
  closingLine: string;
  variant: 'platinum-blue' | 'silver-sapphire';
}

export const INSPIRATIONS_CONTENT = {
  title: 'OUR INSPIRATIONS',
  subtitle: 'The People Behind Our Vision',
  introduction: [
    'Every great journey begins with a vision, but behind every meaningful vision, there are people whose influence, encouragement, and support make that journey even more special.',
    'AS Creative Hub is not just a vision built on creativity and ambition; it is also inspired by the people whose journeys, values, encouragement, and belief have influenced the person behind this initiative.',
  ],
  finalSection: {
    heading: 'A Vision Inspired by People',
    paragraphs: [
      'Behind AS Creative Hub is a journey shaped by inspiration, strengthened by encouragement, and driven by ambition.',
      'The influence of these individuals will always remain a meaningful part of this journey. Their inspiration motivates me to keep learning, growing, creating, and building a future that reflects dedication, creativity, and purpose.',
    ],
    brandStatement: 'AS Creative Hub – Inspired by People. Driven by Purpose. Creating the Future.',
  },
} as const;

export const INSPIRATION_PROFILES: InspirationProfile[] = [
  {
    id: 'mani-annadurai',
    indexLabel: '01',
    eyebrow: 'Inspiration & Role Model',
    name: 'Mr. D. Mani Annadurai',
    designation: 'Entrepreneur & Founder – Mani Videos, Kovilpatti',
    initials: 'DMA',
    paragraphs: [
      'Mr. D. Mani Annadurai is my inspiration and role model. His dedication to his profession, commitment to excellence, and entrepreneurial spirit have greatly influenced my vision and encouraged me to think beyond limitations.',
      'His professional journey has inspired me to pursue my ambitions with confidence, embrace creativity, and build something meaningful through continuous learning and determination.',
      'The inspiration I have drawn from Mr. Mani Annadurai has become a meaningful part of my journey in establishing AS Creative Hub — a platform that brings creativity, technology, education, and innovation together.',
    ],
    quote:
      'Great journeys begin with inspiration, but extraordinary achievements are built through vision, dedication, and perseverance.',
    closingLine: 'Inspired by a journey. Driven by a vision. Built for the future.',
    variant: 'platinum-blue',
  },
  {
    id: 'shenbagavalli-mani-annadurai',
    indexLabel: '02',
    eyebrow: 'Mentor & Constant Support',
    name: 'Mrs. A. Shenbagavalli Mani Annadurai',
    designation: 'My Mentor · My Motivation · Pillar of My Strength',
    initials: 'AS',
    paragraphs: [
      'Mrs. A. Shenbagavalli Mani Annadurai holds a very special place in my life and my journey. She is more than a guide to me; she is one of the people who genuinely wants to see me achieve a meaningful and successful position in life.',
      'Her constant encouragement, unwavering support, and belief in my potential give me the confidence to pursue my ambitions and move forward with determination.',
      'She is my hope during uncertain moments, my motivation to aim higher, and a constant source of inspiration behind my aspirations. Her support reminds me that every dream deserves dedication, every challenge brings an opportunity to grow, and every step forward matters.',
      'A significant part of my ambition to build AS Creative Hub comes from the encouragement and support I receive from her. Her belief in my future inspires me to work towards creating something meaningful and making my dreams a reality.',
    ],
    quote:
      "Some people don't just support our dreams; they become a reason we dare to dream bigger.",
    closingLine: 'My Hope. My Motivation. My Inspiration. An irreplaceable part of my journey.',
    variant: 'silver-sapphire',
  },
];

export const ALLOWED_PORTRAIT_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const MAX_PORTRAIT_BYTES = 2 * 1024 * 1024; // 2 MB

export function validatePortraitFile(file: { type: string; size: number }):
  | { ok: true }
  | { ok: false; error: string } {
  if (!ALLOWED_PORTRAIT_TYPES.includes(file.type as (typeof ALLOWED_PORTRAIT_TYPES)[number])) {
    return { ok: false, error: 'Please choose a JPG, PNG, or WEBP portrait image.' };
  }
  if (file.size <= 0) {
    return { ok: false, error: 'The selected image file is empty.' };
  }
  if (file.size > MAX_PORTRAIT_BYTES) {
    return { ok: false, error: 'Portrait image must be 2 MB or smaller.' };
  }
  return { ok: true };
}
