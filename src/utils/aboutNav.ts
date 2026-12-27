export interface AboutNavItem {
  id: string;
  label: string;
  href: string;
  kind: 'anchor' | 'route';
  anchorId?: string;
  routePage?: 'inspirations' | 'leadership' | 'achievements';
}

export const ABOUT_DROPDOWN_ITEMS: readonly AboutNavItem[] = [
  {
    id: 'about-as-creative-hub',
    label: 'About AS Creative Hub',
    href: '/about#about-as-creative-hub',
    kind: 'anchor',
    anchorId: 'about-as-creative-hub',
  },
  {
    id: 'our-inspiration',
    label: 'Our Inspiration',
    href: '/inspirations',
    kind: 'route',
    routePage: 'inspirations',
  },
  {
    id: 'leadership-team',
    label: 'Leadership & Team',
    href: '/leadership',
    kind: 'route',
    routePage: 'leadership',
  },
  {
    id: 'achievements-milestones',
    label: 'Achievements & Milestones',
    href: '/achievements',
    kind: 'route',
    routePage: 'achievements',
  },
  {
    id: 'our-history',
    label: 'Our History',
    href: '/about#our-history',
    kind: 'anchor',
    anchorId: 'our-history',
  },
  {
    id: 'our-story',
    label: 'Our Story',
    href: '/about#our-story',
    kind: 'anchor',
    anchorId: 'our-story',
  },
  {
    id: 'mission-vision',
    label: 'Mission & Vision',
    href: '/about#mission-vision',
    kind: 'anchor',
    anchorId: 'mission-vision',
  },
  {
    id: 'philosophy',
    label: 'Philosophy',
    href: '/about#philosophy',
    kind: 'anchor',
    anchorId: 'philosophy',
  },
  {
    id: 'core-values',
    label: 'Core Values',
    href: '/about#core-values',
    kind: 'anchor',
    anchorId: 'core-values',
  },
  {
    id: 'why-choose-us',
    label: 'Why Choose Us',
    href: '/about#why-choose-us',
    kind: 'anchor',
    anchorId: 'why-choose-us',
  },
  {
    id: 'objectives',
    label: 'Objectives',
    href: '/about#objectives',
    kind: 'anchor',
    anchorId: 'objectives',
  },
  {
    id: 'what-makes-us-different',
    label: 'What Makes Us Different',
    href: '/about#what-makes-us-different',
    kind: 'anchor',
    anchorId: 'what-makes-us-different',
  },
  {
    id: 'our-approach',
    label: 'Our Approach',
    href: '/about#our-approach',
    kind: 'anchor',
    anchorId: 'our-approach',
  },
  {
    id: 'future-goals',
    label: 'Future Goals',
    href: '/about#future-goals',
    kind: 'anchor',
    anchorId: 'future-goals',
  },
  {
    id: 'our-commitment',
    label: 'Our Commitment',
    href: '/about#our-commitment',
    kind: 'anchor',
    anchorId: 'our-commitment',
  },
  {
    id: 'contact-community',
    label: 'Our Contact & Community',
    href: '/about#contact-community',
    kind: 'anchor',
    anchorId: 'contact-community',
  },
  {
    id: 'client-learner-voices',
    label: 'Client & Learner Voices',
    href: '/about#client-learner-voices',
    kind: 'anchor',
    anchorId: 'client-learner-voices',
  },
];
