import { AURORA_IMAGES } from './courseExtras';
import { PortfolioProject } from './studioData';

/**
 * Honestly labeled Studio Concept Showcase items styled specifically for the
 * AS Creative Universe visual language. Live Firestore portfolio uploads
 * always render ahead of these concept previews.
 */
export const AURORA_CONCEPT_SHOWCASE: (PortfolioProject & { isConcept: boolean })[] = [
  {
    id: 'concept-aurora-brand-web',
    title: 'Aurora Brand & Web Interface System',
    client: 'Studio Concept Showcase',
    category: 'Web & UI/UX',
    year: '2026',
    role: 'UI/UX Design · Responsive Build',
    summary:
      'A modular Midnight Emerald web system exploring luminous cyan typography, clear navigation hierarchies, and responsive grid choreography.',
    challenge:
      'Demonstrate how creative agencies and learning academies can present deep catalogues cleanly without template clutter.',
    deliverables: ['Responsive grid system', 'Navigation architecture', 'Typography scale', 'Interactive states'],
    imageUrl: AURORA_IMAGES.brandWeb,
    imageAlt: 'Minimalist emerald studio desk showing luminous cyan and pearl geometric web layouts',
    featured: true,
    accent: 'gold',
    isConcept: true,
  },
  {
    id: 'concept-aurora-design-kit',
    title: 'Prism Visual Identity & Print Swatches',
    client: 'Studio Concept Showcase',
    category: 'Branding',
    year: '2026',
    role: 'Branding · Graphic Design',
    summary:
      'Translucent cyan, pearl, and electric violet color studies pairing optical minimalism with disciplined stationery and poster proportions.',
    challenge:
      'Craft a distinctive visual signature built around light, depth, and geometric balance rather than heavy ornamentation.',
    deliverables: ['Color & light system', 'Logo mark concepts', 'Print swatch spec', 'Social visual direction'],
    imageUrl: AURORA_IMAGES.design,
    imageAlt: 'Acrylic cyan, pearl, and violet swatches with optical prism on midnight emerald slate',
    featured: true,
    accent: 'coral',
    isConcept: true,
  },
  {
    id: 'concept-aurora-motion-optics',
    title: 'Spectral Motion & Film Direction Study',
    client: 'Studio Concept Showcase',
    category: 'Motion & 3D',
    year: '2026',
    role: 'Video Editing · 3D & Motion',
    summary:
      'Refracted glass prism lighting studies crafted for product reveal teasers, kinetic title sequences, and stage backdrops.',
    challenge:
      'Balance calm dark-ground contrast with luminous motion energy suitable for both 4K widescreen and vertical reels.',
    deliverables: ['Title animation direction', 'Color-grading moodframes', 'Lighting reference pack', 'Vertical reel layouts'],
    imageUrl: AURORA_IMAGES.motion,
    imageAlt: 'Cinema camera lens surrounded by optical prisms refracting cyan and violet light',
    featured: true,
    accent: 'gold',
    isConcept: true,
  },
  {
    id: 'concept-aurora-ai-circuits',
    title: 'Neural Glass AI Workflow Architecture',
    client: 'Studio Concept Showcase',
    category: 'AI & Learning',
    year: '2026',
    role: 'AI Creations · Creative Direction',
    summary:
      'Conceptual glass-circuit compositions illustrating structured prompting, creative prototyping, and AI-assisted media production.',
    challenge:
      'Present emerging AI and technology topics with tactile visual clarity instead of generic sci-fi clichés.',
    deliverables: ['Visual storyboard frames', 'Deck hero artwork', 'Concept diagrams', 'Palette specifications'],
    imageUrl: AURORA_IMAGES.tech,
    imageAlt: 'Frosted emerald glass circuits and luminous cyan optical pathways',
    accent: 'coral',
    isConcept: true,
  },
  {
    id: 'concept-aurora-strategy-decks',
    title: 'Clarity Executive Pitch & Strategy Kit',
    client: 'Studio Concept Showcase',
    category: 'Print & Social',
    year: '2026',
    role: 'Presentation · Publishing',
    summary:
      'Layered translucent framing concepts for business proposals, course syllabi, investor decks, and social carousel systems.',
    challenge:
      'Keep complex service and academic documentation scannable, structured, and immediately engaging across devices.',
    deliverables: ['Slide grid layouts', 'Editorial spreads', 'Carousel templates', 'Document hierarchy'],
    imageUrl: AURORA_IMAGES.strategy,
    imageAlt: 'Ascending frosted emerald glass plates with brushed silver rings',
    accent: 'gold',
    isConcept: true,
  },
  {
    id: 'concept-aurora-hero-sculpture',
    title: 'AS Creative Universe 3D Key Visual',
    client: 'Studio Concept Showcase',
    category: 'Motion & 3D',
    year: '2026',
    role: '3D & Digital Art',
    summary:
      'The signature sculptural centerpiece uniting Deep Midnight Emerald depth, Electric Violet luminescence, and crisp cyan rim light.',
    challenge:
      'Anchor AS Creative Hub with a recognizable digital-art emblem that works seamlessly from wide desktops to small phones.',
    deliverables: ['Widescreen hero visual', 'Atmospheric backdrop system', 'Brand lighting guide', 'Crop-safe mobile framing'],
    imageUrl: AURORA_IMAGES.hero,
    imageAlt: 'Sculptural translucent emerald, electric violet, and cyan aurora ribbons floating in deep midnight space',
    accent: 'coral',
    isConcept: true,
  },
];
