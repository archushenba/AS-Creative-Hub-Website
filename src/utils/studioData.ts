export type ServiceCategory =
  | 'All'
  | 'Design & Identity'
  | 'Motion & Media'
  | 'Web & Tech'
  | 'Growth & Learning';

export type PortfolioCategory =
  | 'All'
  | 'Branding'
  | 'Web & UI/UX'
  | 'Motion & 3D'
  | 'Photography'
  | 'Print & Social'
  | 'AI & Learning';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  summary: string;
  deliverables: string;
  startingPrice?: string;
}

export type VectorArtworkKind = 'ai-studio' | 'creator-suite' | 'creative-learning';

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  category: Exclude<PortfolioCategory, 'All'>;
  year: string;
  role: string;
  summary: string;
  challenge: string;
  deliverables: string[];
  imageUrl?: string;
  beforeImageUrl?: string;
  videoUrl?: string;
  imageAlt: string;
  vectorArtwork?: VectorArtworkKind;
  featured?: boolean;
  accent: 'gold' | 'coral';
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  projectType: string;
}

export interface PackageTier {
  id: string;
  name: string;
  tagline: string;
  priceLabel: string;
  turnaround: string;
  highlights: string[];
  recommended?: boolean;
  servicePreset: string;
}

export const STUDIO_INFO = {
  name: 'AS Creative Hub',
  tagline: 'LEARN • SKILL • EARN',
  slogan: 'Your Idea. Our Creativity.',
  email: 'ascreativehub88@gmail.com',
  phoneDisplay: '+91 8072068427',
  phoneHref: 'tel:+918072068427',
  whatsappNumber: '918072068427',
  whatsappUrl: 'https://wa.me/918072068427',
  instagramHandle: '@as_creative_hub88',
  instagramUrl: 'https://www.instagram.com/as_creative_hub88?knvt=MTNtbm9xbzR3NGlqag==',
  linkedinLabel: 'AS Creative Hub',
  linkedinUrl: 'https://www.linkedin.com/in/as-creative-hub-322957441',
  facebookLabel: 'AS Creative Hub',
  facebookUrl: 'https://www.facebook.com/share/1FsJNuVQ19/',
  youtubeLabel: '@ASCreativeHub-s7k',
  youtubeUrl: 'https://www.youtube.com/@ASCreativeHub-s7k',
  githubLabel: 'archanashenbagavalli',
  githubUrl: 'https://github.com/archanashenbagavalli',
  portfolioUrl: 'https://endearing-taffy-4ed012.netlify.app/',
  logoOriginal: '/assets/aistudio/AS_Creative_Hub_Luxury_Monogram_Logo_7af3edfa.png',
  logoTransparent: '/assets/aistudio/logo_transparent_d1eeb3c7.png',
  heroImageUrl: '/src/assets/images/hero_creative_studio_1797698741310.jpg',
  heroImageAlt: 'AS Creative Hub dark studio workspace illuminated with warm brass and coral ambient light',
} as const;

export const OFFICIAL_FORMS = {
  studentDetailUrl: 'https://forms.gle/R4WGJwE5iEUMJFVA8',
  studentDetailLabel: 'FILL STUDENT DETAILS',
  coursePaymentUrl: 'https://forms.gle/1zwj2Z98zrrvefMD8',
  coursePaymentLabel: 'PROCEED TO PAYMENT',
  clientRequirementsUrl: 'https://forms.gle/KTWaBKXaG3m2nsCg6',
  clientRequirementsLabel: 'SUBMIT CLIENT REQUIREMENTS',
} as const;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All',
  'Design & Identity',
  'Motion & Media',
  'Web & Tech',
  'Growth & Learning',
];

export const SERVICES_OVERVIEW_POSTER =
  '/assets/aistudio/AS_Creative_Hub__Dream__Design__Create_d8f6a68d.png';

export const SERVICES: ServiceItem[] = [
  {
    id: 'graphic-design',
    number: '01',
    title: 'Graphic Design',
    category: 'Design & Identity',
    summary:
      'Logos, posters, flyers, brochures, invitations, certificates, menus, infographics, packaging, and mockup designs built for strong impact.',
    deliverables: '20 design specialties · Print & digital source files',
  },
  {
    id: 'social-media-designs',
    number: '02',
    title: 'Social Media Designs',
    category: 'Design & Identity',
    summary:
      'Instagram posts, stories, carousels, highlight covers, Facebook/LinkedIn/Pinterest graphics, templates, and festival campaign creatives.',
    deliverables: '14 social formats · Editable templates & packs',
  },
  {
    id: 'branding-identity',
    number: '03',
    title: 'Branding & Identity',
    category: 'Design & Identity',
    summary:
      'Business and personal branding, logo systems, color palettes, typography, guidelines, stationery, mockups, and rebranding concepts.',
    deliverables: 'Logo suite · Brand guidelines · Stationery & mockups',
  },
  {
    id: 'print-publishing',
    number: '04',
    title: 'Print & Publishing Designs',
    category: 'Design & Identity',
    summary:
      'Book & magazine covers, newspaper ads, stationery, invitations, calendars, diary covers, packaging, labels, menus, and visiting cards.',
    deliverables: '12 print formats · CMYK press-ready PDFs',
  },
  {
    id: 'video-editing-motion',
    number: '05',
    title: 'Video Editing & Motion Graphics',
    category: 'Motion & Media',
    summary:
      'YouTube, Shorts, Reels & ad edits, logo intros/outros, 2D animation, kinetic typography, explainer videos, captions, and cinematic cuts.',
    deliverables: '20 video & motion services · 4K & vertical exports',
  },
  {
    id: 'youtube-creator',
    number: '06',
    title: 'YouTube & Content Creator Creations',
    category: 'Motion & Media',
    summary:
      'Channel branding, logos, banners, thumbnails, intro/outro videos, scripts, Shorts, trailers, title graphics, and content calendars.',
    deliverables: '13 creator kit services · Ready-to-upload assets',
  },
  {
    id: 'photography-editing',
    number: '07',
    title: 'Photography & Photo Editing',
    category: 'Motion & Media',
    summary:
      'Product & portrait editing, background removal, retouching, color correction, photo manipulation, compositing, and event enhancement.',
    deliverables: '11 editing specialties · High-res retouched masters',
  },
  {
    id: '3d-digital-art',
    number: '08',
    title: '3D & Digital Art',
    category: 'Motion & Media',
    summary:
      '3D logo concepts, typography, text effects, product mockups, object & character design, digital painting, concept art, and metallic concepts.',
    deliverables: '12 3D & art specialties · High-resolution renders',
  },
  {
    id: 'ui-ux-web-design',
    number: '09',
    title: 'UI/UX & Web Design',
    category: 'Web & Tech',
    summary:
      'Website & mobile app UI, UX wireframes, prototypes, landing pages, dashboards, e-commerce & educational interfaces, and design systems.',
    deliverables: '15 UI/UX specialties · Responsive Figma systems',
  },
  {
    id: 'website-development',
    number: '10',
    title: 'Website & Web Development',
    category: 'Web & Tech',
    summary:
      'Business, portfolio, educational & e-commerce sites, landing pages, frontend, backend, full stack, admin dashboards, databases, and deployment.',
    deliverables: '14 web dev specialties · Responsive & scalable builds',
  },
  {
    id: 'ai-creations',
    number: '11',
    title: 'AI Creations',
    category: 'Web & Tech',
    summary:
      'AI image & video generation, digital art, characters, backgrounds, mockups, voice-over, storyboards, presentations, logos, and ad concepts.',
    deliverables: '16 AI creative services · Polished custom concepts',
  },
  {
    id: 'ecommerce-product-visuals',
    number: '12',
    title: 'E-Commerce & Product Visuals',
    category: 'Web & Tech',
    summary:
      'Storefront hero banners, A+ listing graphics, marketplace product sets, catalog layouts, retouching, 3D mockups, and comparison infographics.',
    deliverables: '8 e-commerce visual services · Listing-ready assets',
  },
  {
    id: 'digital-marketing-creations',
    number: '13',
    title: 'Digital Marketing Creations',
    category: 'Growth & Learning',
    summary:
      'Campaign designs, ad creatives, marketing posters, promotional banners, email templates, presentations, infographics, and content planning.',
    deliverables: '12 marketing creative packs · Multi-platform formats',
  },
  {
    id: 'presentation-document-design',
    number: '14',
    title: 'Presentation & Document Design',
    category: 'Growth & Learning',
    summary:
      'PowerPoint, business & educational decks, pitch decks, company profiles, digital reports, proposals, resumes, CVs, e-books, and workbooks.',
    deliverables: '14 document specialties · Editable decks & PDFs',
  },
  {
    id: 'educational-academic-creations',
    number: '15',
    title: 'Educational & Academic Creations',
    category: 'Growth & Learning',
    summary:
      'Course materials, learning slides, posters, study guides, digital notes, worksheets, question papers, training manuals, and certificates.',
    deliverables: '13 academic design services · Print & LMS-ready PDFs',
  },
  {
    id: 'freelancing-creative-learning',
    number: '16',
    title: 'Freelancing & Portfolio Projects',
    category: 'Growth & Learning',
    summary:
      'Freelancer profiles & portfolios, client showcases, website/design/video/AI/branding projects, student practicals, case studies, and before/after decks.',
    deliverables: '12 portfolio specialties · Showcase-ready projects',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Branding',
  'Web & UI/UX',
  'Motion & 3D',
  'Photography',
  'Print & Social',
  'AI & Learning',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'kora-identity-suite',
    title: 'Kora Atelier Brand Identity',
    client: 'Kora Atelier',
    category: 'Branding',
    year: '2026',
    role: 'Logo System · Packaging · Stationery',
    summary: 'A restrained black, gold foil, and coral-edge identity suite designed for an independent gifting house.',
    challenge: 'The founder needed a cohesive tactile unboxing experience that photographs sharply for social drops while feeling timeless in print.',
    deliverables: ['Monogram logo suite', 'Gold-foil business cards', 'Rigid box packaging spec', 'Typography & color guidelines'],
    imageUrl: '/src/assets/images/portfolio_branding_identity_1797698739855.jpg',
    imageAlt: 'Matte black and gold foil brand stationery with coral-pink edge packaging on basalt stone',
    featured: true,
    accent: 'gold',
  },
  {
    id: 'obsidian-grid-web',
    title: 'Noor Digital Commerce Platform',
    client: 'Noor Studio',
    category: 'Web & UI/UX',
    year: '2026',
    role: 'UI/UX Design · Web Development',
    summary: 'Editorial grid interface and responsive storefront engineered for clear product storytelling and fast mobile browsing.',
    challenge: 'Replace a cluttered template site with a distinct modular layout that highlights collections and reduces inquiry friction.',
    deliverables: ['Desktop & mobile Figma kit', 'Custom modular web build', 'Inquiry workflow integration', 'Performance & SEO setup'],
    imageUrl: '/src/assets/images/portfolio_uiux_web_1797698740461.jpg',
    imageAlt: 'Dark ultrabook displaying a modular gold and coral editorial website interface',
    accent: 'coral',
  },
  {
    id: 'solis-sculptural-3d',
    title: 'Solis Motion & 3D Sculpture Series',
    client: 'Solis Collective',
    category: 'Motion & 3D',
    year: '2026',
    role: '3D Art · Motion Direction',
    summary: 'A sequence of basalt, brushed brass, and frosted coral glass studies built for stage visuals and campaign teasers.',
    challenge: 'Create an unmistakable visual centerpiece for a product reveal event without relying on cliché neon visuals.',
    deliverables: ['4K hero stills', 'Looping event backdrop cuts', 'Material lighting lookbook', 'Social teaser frames'],
    imageUrl: '/src/assets/images/portfolio_motion_3d_1797698741562.jpg',
    imageAlt: 'Abstract 3D sculpture of obsidian waves, brushed gold rings, and frosted coral glass arches',
    accent: 'gold',
  },
  {
    id: 'meridian-fragrance-photo',
    title: 'Meridian Still-Life Campaign',
    client: 'Meridian Botanicals',
    category: 'Photography',
    year: '2025',
    role: 'Art Direction · Photo Editing',
    summary: 'High-contrast smoked glass and stone studio imagery lit with warm tungsten gold and subtle coral rim light.',
    challenge: 'Give an emerging fragrance label magazine-grade launch visuals suitable for e-commerce banners and print posters.',
    deliverables: ['18 retouched hero frames', 'Warm & cool grade variants', 'E-commerce crop kit', 'Billboard-ready TIFF masters'],
    imageUrl: '/src/assets/images/portfolio_editorial_photo_1797698741147.jpg',
    imageAlt: 'Smoked-glass fragrance bottle beside matte black stone sculpture under gold and coral rim lighting',
    accent: 'coral',
  },
  {
    id: 'form-monograph-print',
    title: 'Form & Ratio Editorial Monograph',
    client: 'Verve Press',
    category: 'Print & Social',
    year: '2025',
    role: 'Print Design · Social Rollout',
    summary: 'Geometric foil-stamped art monograph paired with a 30-day Instagram launch carousel system.',
    challenge: 'Translate dense architectural essays into an inviting print spread and crisp mobile-friendly social previews.',
    deliverables: ['128-page print layout', 'Foil stamping production files', 'Instagram carousel templates', 'Launch announcement graphics'],
    imageUrl: '/src/assets/images/portfolio_social_print_1797698741307.jpg',
    imageAlt: 'Open editorial art monograph spread with charcoal, metallic gold foil, and coral geometric artwork',
    featured: true,
    accent: 'gold',
  },
  {
    id: 'ai-concept-lab',
    title: 'Prism AI Campaign Storyboards',
    client: 'AS Creative Hub Lab',
    category: 'AI & Learning',
    year: '2026',
    role: 'AI Creations · Creative Direction',
    summary: 'Rapid visual concepting and lighting exploration boards used to align client art direction before production.',
    challenge: 'Cut pre-production moodboarding cycles from weeks to days while keeping cohesive brand color discipline.',
    deliverables: ['40 curated concept frames', 'Lighting & palette references', 'Creative direction deck', 'Reproducible workflow guide'],
    vectorArtwork: 'ai-studio',
    imageAlt: 'Abstract layered geometric AI visual synthesis diagram in obsidian, gold, and coral tones',
    accent: 'coral',
  },
  {
    id: 'creator-packaging-system',
    title: 'Pulse YouTube & Creator Kit',
    client: 'Independent Creator Cohort',
    category: 'Print & Social',
    year: '2026',
    role: 'Thumbnails · Channel Identity',
    summary: 'Bold high-legibility thumbnail frameworks, channel banners, and episode title cards for educational video creators.',
    challenge: 'Bring visual consistency across weekly tutorials so audiences recognize new uploads immediately in crowded feeds.',
    deliverables: ['Modular thumbnail grid', 'Channel banner & avatar', 'Motion lower-third templates', 'Brand color cheat sheet'],
    vectorArtwork: 'creator-suite',
    imageAlt: 'Modular creator studio composition representing YouTube thumbnail framing and video editing tracks',
    accent: 'gold',
  },
  {
    id: 'learn-skill-earn-track',
    title: 'Learn • Skill • Earn Playbook',
    client: 'AS Creative Hub Academy',
    category: 'AI & Learning',
    year: '2026',
    role: 'Curriculum Design · Presentation',
    summary: 'A structured visual workbook and slide system guiding aspiring designers from core fundamentals to paid client work.',
    challenge: 'Organize graphic design, freelancing, and digital tool workflows into a crisp, practical learning sequence.',
    deliverables: ['60-slide workshop deck', 'Editable portfolio checklist', 'Client brief worksheet', 'Pricing & outreach guide'],
    vectorArtwork: 'creative-learning',
    imageAlt: 'Structured three-step visual emblem representing the Learn, Skill, and Earn creative learning pathway',
    accent: 'gold',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    summary: 'We listen to your idea, audience, and goals, then align on scope, visual direction, and timeline before a single pixel moves.',
  },
  {
    number: '02',
    title: 'Design & Craft',
    summary: 'Our studio translates strategy into clear concepts—whether a logo suite, video cut, presentation deck, or responsive website.',
  },
  {
    number: '03',
    title: 'Refine',
    summary: 'Focused review rounds tighten every typographic detail, frame, transition, and mobile breakpoint until the work feels sharp.',
  },
  {
    number: '04',
    title: 'Launch & Grow',
    summary: 'You receive organized source files, production-ready assets, and practical guidance so your brand stays consistent after launch.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: 'They turned our rough product idea into a complete brand identity, packaging system, and launch graphics in under three weeks.',
    author: 'Karthik Raman',
    role: 'Founder',
    company: 'Kora Atelier',
    projectType: 'Branding & Packaging',
  },
  {
    id: 't2',
    quote: 'Our new website finally matches the quality of our work. Inquiries doubled within the first month because visitors understand what we do immediately.',
    author: 'Priya Dharshini',
    role: 'Creative Director',
    company: 'Noor Studio',
    projectType: 'UI/UX & Web Development',
  },
  {
    id: 't3',
    quote: 'From YouTube thumbnails to workshop slides, everything arrives clean, consistent, and ready to publish without endless revisions.',
    author: 'Arjun Selvam',
    role: 'Educator & Content Creator',
    company: 'SkillCraft Tamil',
    projectType: 'Creator Kit & Decks',
  },
];

export const PACKAGES: PackageTier[] = [
  {
    id: 'starter',
    name: 'Creator Launch',
    tagline: 'Ideal for solo creators, educators, and new pages building a sharp first impression.',
    priceLabel: 'Starting at ₹4,999',
    turnaround: '5–7 business days',
    highlights: [
      'Social media post or thumbnail starter pack',
      'Clean typography & brand color guide',
      'Two focused revision rounds',
      'Ready-to-publish high-res exports',
    ],
    servicePreset: 'Social Media Designs',
  },
  {
    id: 'brand-studio',
    name: 'Brand Studio',
    tagline: 'Complete visual identity and campaign kit for ambitious businesses ready to stand out.',
    priceLabel: 'Starting at ₹14,999',
    turnaround: '2–3 weeks',
    recommended: true,
    highlights: [
      'Primary logo, monogram & identity guidelines',
      'Stationery, print collateral & social templates',
      'Commercial photo editing or launch reel cut',
      'Organized editable source files included',
    ],
    servicePreset: 'Branding & Identity',
  },
  {
    id: 'digital-partner',
    name: 'Full Digital Partner',
    tagline: 'End-to-end brand design, responsive website build, and ongoing creative assets.',
    priceLabel: 'Starting at ₹29,999',
    turnaround: '3–5 weeks',
    highlights: [
      'Custom UI/UX design & responsive website build',
      'AI concepts, motion graphics & pitch deck',
      'Search-friendly structure & contact integration',
      'Post-launch creative handoff & training session',
    ],
    servicePreset: 'Website Development',
  },
];

export const MARQUEE_ITEMS = [
  'Graphic Design',
  'Branding & Identity',
  'UI/UX & Web Design',
  'Video Editing & Motion',
  'AI Creations',
  '3D & Digital Art',
  'YouTube & Creator Kits',
  'Print & Publishing',
  'Learn • Skill • Earn',
];

export const BUDGET_OPTIONS = [
  'Under ₹5,000',
  '₹5,000 – ₹15,000',
  '₹15,000 – ₹30,000',
  '₹30,000+',
  'Not sure yet',
];
