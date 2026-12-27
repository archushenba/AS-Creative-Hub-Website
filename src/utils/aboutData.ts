export type AboutSectionId =
  | 'about-as-creative-hub'
  | 'our-inspiration'
  | 'leadership-team'
  | 'achievements-milestones'
  | 'our-history'
  | 'our-story'
  | 'mission-vision'
  | 'philosophy'
  | 'core-values'
  | 'why-choose-us'
  | 'objectives'
  | 'what-makes-us-different'
  | 'our-approach'
  | 'future-goals'
  | 'our-commitment'
  | 'contact-community'
  | 'client-learner-voices';

export interface AboutSectionSubheading {
  heading: string;
  body: string;
}

export interface AboutSectionDoc {
  id: AboutSectionId;
  order: number;
  title: string;
  subtitle?: string;
  badge?: string;
  body: string;
  subheadings?: AboutSectionSubheading[];
  published: boolean;
  updatedAt?: unknown;
}

export interface TeamMemberDoc {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  isFounder?: boolean;
  displayOrder: number;
  published: boolean;
  updatedAt?: unknown;
}

export type MilestoneGroup = 'current' | 'ongoing' | 'upcoming';
export type MilestoneStatus = 'completed' | 'in progress' | 'planned';

export interface MilestoneDoc {
  id: string;
  title: string;
  period: string;
  group: MilestoneGroup;
  status: MilestoneStatus;
  description: string;
  displayOrder: number;
  published: boolean;
  updatedAt?: unknown;
}

export const LEADERSHIP_RESPONSIBILITIES: readonly string[] = [
  'Brand vision and development.',
  'Creative direction.',
  'Digital platform development.',
  'Learning and educational planning.',
  'Technology exploration.',
  'Service development and management.',
];

export const OUR_TEAM_COPY = {
  heading: 'Our Team',
  paragraphs: [
    'AS Creative Hub aims to build a collaborative environment where authorized team members and contributors can support creative projects, learning activities and platform development.',
    'Only verified team members and their actual roles should be published.',
  ],
} as const;

export const ACHIEVEMENT_GROUPS = {
  foundation: {
    heading: '2026 – Foundation',
    items: [
      'AS Creative Hub established in Kovilpatti, Tamil Nadu.',
      'Creative Digital Studio and Digital Learning Academy identity developed.',
      'Official brand and digital platform development.',
    ],
  },
  ongoing: {
    heading: 'Ongoing Development',
    items: [
      'Website and platform improvements.',
      'Creative service development.',
      'Learning resource development.',
      'Exploration of modern digital technologies.',
    ],
  },
  future: {
    heading: 'Future Milestones',
    items: [
      'Expand creative service capabilities.',
      'Develop additional learning resources.',
      'Explore emerging technologies.',
      'Improve the digital learning experience.',
      'Build opportunities for creative collaboration.',
    ],
  },
} as const;

export const OUR_JOURNEY_STEPS: readonly AboutSectionSubheading[] = [
  { heading: 'A Vision', body: 'The idea of combining creativity and technology.' },
  { heading: 'A Beginning', body: 'Establishing AS Creative Hub in 2026.' },
  { heading: 'Building', body: 'Developing creative services and digital learning opportunities.' },
  { heading: 'Growing', body: 'Exploring new technologies and creative possibilities.' },
  { heading: 'The Future', body: 'Building a stronger creative and digital ecosystem.' },
];

export const MISSION_VISION_CONTENT = {
  missionTitle: 'Our Mission',
  missionBody:
    'Our mission is to make creativity, digital knowledge and technology-driven learning more accessible by providing creative services, practical learning opportunities and meaningful digital solutions.\n\nWe aim to encourage individuals to develop their skills, explore innovation, build confidence and transform their ideas into valuable outcomes.',
  missionShort: 'Empower Through Creativity and Knowledge.',
  visionTitle: 'Our Vision',
  visionBody:
    'Our vision is to develop AS Creative Hub into a trusted and innovative creative digital platform that connects creativity, education, technology and digital opportunities.\n\nWe aspire to create an environment where people can learn continuously, express their creativity, develop practical skills and grow alongside the evolving digital world.',
  visionShort: 'Build a Creative Future Through Innovation.',
} as const;

export const PHILOSOPHY_ITEMS: readonly { number: string; title: string; body: string }[] = [
  {
    number: '01',
    title: 'LEARN',
    body: 'Gain knowledge, understand concepts and explore new technologies.',
  },
  {
    number: '02',
    title: 'CREATE',
    body: 'Apply knowledge through creativity, practical projects and innovative thinking.',
  },
  {
    number: '03',
    title: 'GROW',
    body: 'Improve your abilities, develop your portfolio and discover new opportunities.',
  },
];

export const PHILOSOPHY_CLOSING =
  'We believe learning becomes meaningful when knowledge is applied, creativity becomes powerful when ideas are implemented, and growth becomes possible through continuous improvement.';

export const CORE_VALUES: readonly { number: string; title: string; body: string }[] = [
  {
    number: '01',
    title: 'Creativity',
    body: 'We encourage original thinking, imagination and innovative ideas.',
  },
  {
    number: '02',
    title: 'Innovation',
    body: 'We explore modern technologies and new approaches to improve our work.',
  },
  {
    number: '03',
    title: 'Integrity',
    body: 'We value honesty, transparency and responsible practices.',
  },
  {
    number: '04',
    title: 'Quality Excellence',
    body: 'We focus on delivering carefully developed work and maintaining quality standards.',
  },
  {
    number: '05',
    title: 'Continuous Learning',
    body: 'We believe knowledge and skills should continue evolving.',
  },
  {
    number: '06',
    title: 'Professionalism',
    body: 'We value responsibility, communication, dedication and professional conduct.',
  },
  {
    number: '07',
    title: 'Customer Commitment',
    body: 'We aim to understand customer requirements and work towards their expectations.',
  },
  {
    number: '08',
    title: 'Adaptability',
    body: 'We remain open to changing technologies, trends and creative possibilities.',
  },
  {
    number: '09',
    title: 'Collaboration',
    body: 'We value teamwork, communication and sharing knowledge.',
  },
  {
    number: '10',
    title: 'Growth Mindset',
    body: 'We believe improvement comes through learning, effort and experience.',
  },
];

export const WHY_CHOOSE_US_ITEMS: readonly { title: string; body: string }[] = [
  {
    title: 'Creative and Learning Under One Platform',
    body: 'We bring creative services and digital learning opportunities together.',
  },
  {
    title: 'Technology-Oriented Approach',
    body: 'We explore modern digital tools and technologies.',
  },
  {
    title: 'Practical Learning Focus',
    body: 'We encourage applying knowledge through projects and practical activities.',
  },
  {
    title: 'Creative Thinking',
    body: 'We value unique ideas, thoughtful design and innovative solutions.',
  },
  {
    title: 'Flexible Learning Format',
    body: 'Our learning platform supports online live and recorded learning formats.',
  },
  {
    title: 'Individual and Business Focus',
    body: 'Our platform aims to support students, individuals, entrepreneurs and businesses.',
  },
  {
    title: 'Continuous Improvement',
    body: 'We believe in learning, refining and improving our work.',
  },
  {
    title: 'Transparent Communication',
    body: 'We aim to maintain clear communication about services, learning and project requirements.',
  },
];

export const OBJECTIVES_LIST: readonly string[] = [
  'Make creative digital services accessible to individuals and businesses.',
  'Encourage digital literacy and technology awareness.',
  'Provide structured learning opportunities.',
  'Promote practical skill development.',
  'Encourage creative thinking and innovation.',
  'Help learners develop meaningful projects and portfolios.',
  'Explore emerging technologies and AI-powered tools responsibly.',
  'Support individuals and entrepreneurs in their digital journeys.',
  'Maintain quality and transparency in our work.',
  'Continuously expand our creative and educational capabilities.',
];

export const DIFFERENTIATORS: readonly { title: string; body: string }[] = [
  {
    title: 'Creative Studio',
    body: 'A space for creative and digital service development.',
  },
  {
    title: 'Learning Academy',
    body: 'A platform for structured learning and skill development.',
  },
  {
    title: 'Technology Exploration',
    body: 'Exploring modern technologies, AI tools and digital innovations.',
  },
  {
    title: 'Creative Projects',
    body: 'Turning concepts and ideas into practical digital outcomes.',
  },
  {
    title: 'Digital Growth',
    body: 'Encouraging continuous learning, creative development and professional improvement.',
  },
];

export const APPROACH_STEPS: readonly { number: string; title: string; body: string }[] = [
  {
    number: '01',
    title: 'DISCOVER',
    body: 'We understand your idea, requirements, audience and objectives before planning the work.',
  },
  {
    number: '02',
    title: 'DESIGN & CRAFT',
    body: 'We develop creative concepts and solutions based on the project requirements.',
  },
  {
    number: '03',
    title: 'REFINE',
    body: 'We review the work, consider feedback and make appropriate improvements.',
  },
  {
    number: '04',
    title: 'LAUNCH & GROW',
    body: 'We prepare the final deliverables and provide relevant guidance for using the completed work.',
  },
];

export const FUTURE_GOALS_ITEMS: readonly { title: string; body: string }[] = [
  {
    title: 'Creative Expansion',
    body: 'Expand creative service capabilities and explore new digital formats.',
  },
  {
    title: 'Learning Development',
    body: 'Develop structured learning resources and practical educational experiences.',
  },
  {
    title: 'Technology Integration',
    body: 'Explore AI, automation and emerging digital technologies responsibly.',
  },
  {
    title: 'Digital Community',
    body: 'Build an environment that encourages knowledge sharing and creative collaboration.',
  },
  {
    title: 'Portfolio Development',
    body: 'Encourage meaningful project creation and practical skill demonstration.',
  },
  {
    title: 'Platform Improvement',
    body: 'Continuously improve our digital presence, website experience and learning resources.',
  },
  {
    title: 'Long-Term Growth',
    body: 'Work towards developing AS Creative Hub into a recognized creative and digital learning platform.',
  },
];

export const COMMITMENT_POINTS: readonly string[] = [
  'Maintaining honest and transparent communication.',
  'Understanding project requirements before beginning work.',
  'Respecting creativity and original ideas.',
  'Working towards quality in creative deliverables.',
  'Encouraging practical and meaningful learning.',
  'Respecting client and learner privacy.',
  'Using technology responsibly.',
  'Continuously improving our knowledge and capabilities.',
  'Being clear about services, deliverables and limitations.',
];

export const VOICE_EXPECTATIONS: readonly string[] = [
  'Verified client experiences.',
  'Genuine learner feedback.',
  'Actual service experiences.',
  'Honest learning reviews.',
  'Feedback shared with permission.',
];

export const FINAL_BRAND_IDENTITY = {
  name: 'AS Creative Hub',
  tagline: 'LEARN • SKILL • EARN',
  slogan: 'Your Idea. Our Creativity.',
  pillars: 'Digital Services · Professional Skill Development Academy',
  established: '2026',
  location: 'Kovilpatti, Tamil Nadu, India.',
  copyright: '© 2026 AS Creative Hub. All rights reserved.',
} as const;

export const DEFAULT_ABOUT_SECTIONS: readonly AboutSectionDoc[] = [
  {
    id: 'about-as-creative-hub',
    order: 1,
    title: 'About AS Creative Hub',
    body: 'AS Creative Hub is a creative and digital learning platform established in 2026 in Kovilpatti, Tamil Nadu, India.\n\nWe bring creativity, technology, digital solutions, professional learning and innovation together under one platform.\n\nOur goal is to help individuals, students, entrepreneurs and businesses transform ideas into meaningful digital experiences.\n\nThrough our Creative Studio and Learning Academy, we focus on quality, innovation, practical skills and continuous growth.\n\nWe believe creativity has no limits, knowledge creates opportunities, and innovation shapes the future.',
    published: true,
  },
  {
    id: 'our-inspiration',
    order: 2,
    title: 'Our Inspiration',
    subtitle: 'The People Behind Our Vision',
    body: 'Our inspiration reflects the people, ideas and influences that encourage us to think creatively, learn continuously and move towards meaningful goals.\n\nWe believe inspiration plays an important role in shaping our vision, strengthening our determination and encouraging us to explore new possibilities.',
    published: true,
  },
  {
    id: 'leadership-team',
    order: 3,
    title: 'Leadership & Team',
    subtitle: 'The People Behind AS Creative Hub',
    body: 'AS Creative Hub is driven by vision, creativity, leadership and continuous development.',
    published: true,
  },
  {
    id: 'achievements-milestones',
    order: 4,
    title: 'Achievements & Milestones',
    subtitle: 'Every Step Is Part of Our Journey',
    body: 'Every milestone represents progress, learning and development.',
    published: true,
  },
  {
    id: 'our-history',
    order: 5,
    title: 'Our History',
    subtitle: 'The Beginning of a Creative Journey',
    body: 'AS Creative Hub was established in 2026 in Kovilpatti, Tamil Nadu, India.\n\nThe platform was developed with the idea of bringing creative services, digital learning, technology and innovation together in one place.\n\nAs digital technologies continue to evolve, the need for creativity, practical knowledge and digital skills continues to grow.\n\nAS Creative Hub aims to become a platform where individuals can explore their creativity, develop digital capabilities and discover new opportunities.\n\nOur journey represents a commitment to learning, innovation, responsible technology adoption and continuous development.',
    published: true,
  },
  {
    id: 'our-story',
    order: 6,
    title: 'Our Story',
    subtitle: 'Every Meaningful Journey Begins with an Ambition.',
    body: 'AS Creative Hub began with an ambition to create something meaningful in the growing digital world.\n\nWe recognized that creativity and technology can work together to transform ordinary ideas into valuable digital experiences.\n\nWhat started as a vision to combine creative thinking with modern digital opportunities became AS Creative Hub.\n\nOur journey is driven by curiosity, learning, creativity and the willingness to explore new possibilities.\n\nWe believe that every individual has the potential to learn, create and grow.',
    subheadings: [...OUR_JOURNEY_STEPS],
    published: true,
  },
  {
    id: 'mission-vision',
    order: 7,
    title: 'Mission & Vision',
    body: '',
    published: true,
  },
  {
    id: 'philosophy',
    order: 8,
    title: 'Philosophy',
    subtitle: 'Learn Today. Create Tomorrow. Lead the Future.',
    body: 'Our philosophy is built around three fundamental principles.',
    published: true,
  },
  {
    id: 'core-values',
    order: 9,
    title: 'Core Values',
    subtitle: 'Our Values Shape Our Future.',
    body: '',
    published: true,
  },
  {
    id: 'why-choose-us',
    order: 10,
    title: 'Why Choose Us',
    subtitle: 'More Than a Digital Platform. A Place for Creativity and Growth.',
    body: '',
    published: true,
  },
  {
    id: 'objectives',
    order: 11,
    title: 'Objectives',
    subtitle: 'Our Objectives Define Our Direction.',
    body: '',
    published: true,
  },
  {
    id: 'what-makes-us-different',
    order: 12,
    title: 'What Makes Us Different',
    subtitle: 'One Platform. Multiple Possibilities.',
    body: 'AS Creative Hub brings different areas of the digital world together.',
    published: true,
  },
  {
    id: 'our-approach',
    order: 13,
    title: 'Our Approach',
    subtitle: 'From Idea to Implementation.',
    body: '',
    published: true,
  },
  {
    id: 'future-goals',
    order: 14,
    title: 'Future Goals',
    subtitle: 'Building Possibilities Beyond Today.',
    badge: 'Aspirations',
    body: 'AS Creative Hub aims to continuously develop its creative, educational and technology-focused capabilities.',
    published: true,
  },
  {
    id: 'our-commitment',
    order: 15,
    title: 'Our Commitment',
    subtitle: 'Creativity with Purpose. Learning with Direction.',
    body: 'At AS Creative Hub, we are committed to:',
    published: true,
  },
  {
    id: 'contact-community',
    order: 16,
    title: 'Our Contact & Community',
    subtitle: "Let's Connect. Let's Create. Let's Grow.",
    body: 'AS Creative Hub believes meaningful connections begin with communication.\n\nWhether you are interested in creative services, digital learning, collaboration or exploring new opportunities, we welcome genuine enquiries.',
    published: true,
  },
  {
    id: 'client-learner-voices',
    order: 17,
    title: 'Client & Learner Voices',
    subtitle: 'Real Experiences. Genuine Feedback.',
    body: 'Every interaction, project and learning experience helps us understand how we can improve.\n\nWe value the feedback of people who work with us, learn through our platform and experience our creative services.\n\nThis section is dedicated to sharing genuine experiences from our clients and learners.',
    published: true,
  },
];

export const DEFAULT_TEAM_MEMBERS: readonly TeamMemberDoc[] = [
  {
    id: 'founder-archana-shenbagavalli-m',
    name: 'Archana Shenbagavalli M.',
    role: 'Founder – AS Creative Hub',
    bio: 'The founder leads the vision, creative direction, platform development and ongoing development of AS Creative Hub.',
    initials: 'ASM',
    isFounder: true,
    displayOrder: 1,
    published: true,
  },
];

export const DEFAULT_MILESTONES: readonly MilestoneDoc[] = [
  {
    id: 'foundation-established-2026',
    title: 'AS Creative Hub established in Kovilpatti, Tamil Nadu.',
    period: '2026 – Foundation',
    group: 'current',
    status: 'completed',
    description: '',
    displayOrder: 1,
    published: true,
  },
  {
    id: 'foundation-identity-2026',
    title: 'Creative Digital Studio and Digital Learning Academy identity developed.',
    period: '2026 – Foundation',
    group: 'current',
    status: 'completed',
    description: '',
    displayOrder: 2,
    published: true,
  },
  {
    id: 'foundation-platform-2026',
    title: 'Official brand and digital platform development.',
    period: '2026 – Foundation',
    group: 'current',
    status: 'in progress',
    description: '',
    displayOrder: 3,
    published: true,
  },
  {
    id: 'ongoing-website-improvements',
    title: 'Website and platform improvements.',
    period: 'Ongoing Development',
    group: 'ongoing',
    status: 'in progress',
    description: '',
    displayOrder: 4,
    published: true,
  },
  {
    id: 'ongoing-creative-services',
    title: 'Creative service development.',
    period: 'Ongoing Development',
    group: 'ongoing',
    status: 'in progress',
    description: '',
    displayOrder: 5,
    published: true,
  },
  {
    id: 'ongoing-learning-resources',
    title: 'Learning resource development.',
    period: 'Ongoing Development',
    group: 'ongoing',
    status: 'in progress',
    description: '',
    displayOrder: 6,
    published: true,
  },
  {
    id: 'ongoing-modern-tech',
    title: 'Exploration of modern digital technologies.',
    period: 'Ongoing Development',
    group: 'ongoing',
    status: 'in progress',
    description: '',
    displayOrder: 7,
    published: true,
  },
  {
    id: 'future-expand-services',
    title: 'Expand creative service capabilities.',
    period: 'Future Milestones',
    group: 'upcoming',
    status: 'planned',
    description: '',
    displayOrder: 8,
    published: true,
  },
  {
    id: 'future-additional-resources',
    title: 'Develop additional learning resources.',
    period: 'Future Milestones',
    group: 'upcoming',
    status: 'planned',
    description: '',
    displayOrder: 9,
    published: true,
  },
  {
    id: 'future-emerging-tech',
    title: 'Explore emerging technologies.',
    period: 'Future Milestones',
    group: 'upcoming',
    status: 'planned',
    description: '',
    displayOrder: 10,
    published: true,
  },
  {
    id: 'future-learning-experience',
    title: 'Improve the digital learning experience.',
    period: 'Future Milestones',
    group: 'upcoming',
    status: 'planned',
    description: '',
    displayOrder: 11,
    published: true,
  },
  {
    id: 'future-creative-collaboration',
    title: 'Build opportunities for creative collaboration.',
    period: 'Future Milestones',
    group: 'upcoming',
    status: 'planned',
    description: '',
    displayOrder: 12,
    published: true,
  },
];

export function mergeAboutSections(
  defaults: readonly AboutSectionDoc[],
  liveDocs: Partial<AboutSectionDoc>[],
): AboutSectionDoc[] {
  const byId = new Map<string, Partial<AboutSectionDoc>>();
  for (const d of liveDocs) {
    if (d.id) byId.set(d.id, d);
  }
  return defaults
    .map((base) => {
      const override = byId.get(base.id);
      if (!override) return base;
      return {
        ...base,
        title: typeof override.title === 'string' && override.title.trim() ? override.title.trim() : base.title,
        subtitle:
          typeof override.subtitle === 'string'
            ? override.subtitle.trim() || base.subtitle
            : base.subtitle,
        badge: typeof override.badge === 'string' ? override.badge.trim() || undefined : base.badge,
        body: typeof override.body === 'string' && override.body.trim() ? override.body.trim() : base.body,
        subheadings: Array.isArray(override.subheadings) ? override.subheadings : base.subheadings,
        published: typeof override.published === 'boolean' ? override.published : base.published,
      };
    })
    .sort((a, b) => a.order - b.order);
}

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'AS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
