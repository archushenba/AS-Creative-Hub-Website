import { ACADEMY_COURSES, AcademyCourse } from './academyData';

export type VisualMotif =
  | 'orbit'
  | 'grid-prism'
  | 'aperture'
  | 'wave-spectrum'
  | 'circuit'
  | 'helix'
  | 'layers'
  | 'nodes'
  | 'compass'
  | 'bars'
  | 'shield'
  | 'spark-frame'
  | 'timeline'
  | 'cube'
  | 'sound-lens'
  | 'diamond';

export interface CourseVisualMeta {
  imageUrl?: string;
  imageAlt: string;
  motif: VisualMotif;
  palette: [string, string, string];
  tools: string[];
  outcomes: string[];
}

export const ACADEMY_OVERVIEW_POSTER =
  '/assets/aistudio/AS_Creative_Hub_Course_Catalogue_491e9618.png';

export const AURORA_IMAGES = {
  hero: '/src/assets/images/aurora_hero_universe_1797701139284.jpg',
  design: '/src/assets/images/aurora_academy_design_1797701140070.jpg',
  tech: '/src/assets/images/aurora_academy_tech_1797701140763.jpg',
  motion: '/src/assets/images/aurora_academy_motion_1797701141105.jpg',
  brandWeb: '/src/assets/images/aurora_services_brand_web_1797701141000.jpg',
  strategy: '/src/assets/images/aurora_services_strategy_1797701142528.jpg',
} as const;

export const COURSE_VISUAL_META: Record<string, CourseVisualMeta> = {
  'freelancing-career-development': {
    imageUrl: '/assets/aistudio/a9e56f69-c59a-4fd3-b810-d5a6ad276895_062ea34b.png',
    imageAlt:
      'AS Creative Hub Freelancing and Career Development course poster featuring Freelancing, Portfolio Development, and Personal Branding tracks',
    motif: 'compass',
    palette: ['#07192b', '#22d3ee', '#3b82f6'],
    tools: ['Fiverr', 'Upwork', 'Freelancer', 'Portfolio Builders', 'Proposal Docs'],
    outcomes: [
      'Position your skills into clear, marketable freelance service packages.',
      'Optimize profiles, listings, and outreach proposals to win real clients.',
      'Manage project timelines, client communication, pricing, and delivery confidently.',
    ],
  },
  'graphic-design-creative-design': {
    imageUrl: '/assets/aistudio/0a3a80f7-7eea-4312-8085-474eb1dbb7af_c258b9a1.png',
    imageAlt:
      'AS Creative Hub Graphic Design and Creative Design course poster showcasing Graphic Design and Canva Design courses',
    motif: 'grid-prism',
    palette: ['#08192b', '#22d3ee', '#3b82f6'],
    tools: ['Canva', 'Adobe Photoshop', 'Adobe Illustrator', 'CorelDRAW'],
    outcomes: [
      'Apply typography, color theory, layout balance, and visual hierarchy accurately.',
      'Design cohesive logos, brand guidelines, posters, and social media visuals.',
      'Present mockups and creative assets professionally for digital and print.',
    ],
  },
  'video-editing-animation': {
    imageUrl: '/assets/aistudio/AS_Creative_Hub__Visual_Storytelling_Courses_ac2757d6.png',
    imageAlt:
      'AS Creative Hub Video Editing and Animation course poster featuring Video Editing and Motion Graphics & Animation courses',
    motif: 'timeline',
    palette: ['#180b2a', '#a855f7', '#ec4899'],
    tools: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve', 'CapCut'],
    outcomes: [
      'Edit paced reels, shorts, promotional ads, and long-form YouTube stories.',
      'Apply color correction, audio balancing, subtitles, and speed ramping cleanly.',
      'Animate kinetic titles, logo reveals, intros, and polished motion graphics.',
    ],
  },
  'digital-marketing-social-media': {
    imageUrl: '/assets/aistudio/Digital_Marketing_Success_Blueprint_d3353a94.png',
    imageAlt:
      'AS Creative Hub Digital Marketing and Social Media course poster listing Digital Marketing, Social Media Management, Content Creation, and YouTube Channel Development',
    motif: 'wave-spectrum',
    palette: ['#0b162d', '#facc15', '#22d3ee'],
    tools: ['Meta Ads Manager', 'Google Ads', 'YouTube Studio', 'Analytics Tools'],
    outcomes: [
      'Plan structured social media campaigns and 30-day content calendars.',
      'Execute foundational keyword research, on-page SEO, and paid targeting.',
      'Measure engagement, traffic, and campaign insights to refine strategy.',
    ],
  },
  'ai-emerging-technology': {
    imageUrl: '/assets/aistudio/AS_Creative_Hub__Step_Into_AI_s_Future_59145954.png',
    imageAlt:
      'AS Creative Hub AI and Emerging Technology course poster featuring AI Tools, AI Content Creation, and Prompt Engineering courses',
    motif: 'nodes',
    palette: ['#061926', '#22d3ee', '#34d399'],
    tools: ['ChatGPT', 'Google Gemini', 'Canva AI', 'AI Image & Video Suites'],
    outcomes: [
      'Write clear, structured prompts for research, writing, design, and planning.',
      'Generate responsible AI images, illustrations, storyboards, and audio assets.',
      'Accelerate presentations, documentation, and digital content workflows safely.',
    ],
  },
  'web-design-development': {
    imageUrl: '/assets/aistudio/Web_Design___Development_Courses_a77ce202.png',
    imageAlt:
      'AS Creative Hub Web Design and Development course poster listing Web Design, Web Development, UI/UX, WordPress, and E-commerce Development',
    motif: 'layers',
    palette: ['#071828', '#38bdf8', '#f59e0b'],
    tools: ['HTML5', 'CSS3', 'JavaScript', 'WordPress', 'GitHub'],
    outcomes: [
      'Build responsive, accessible layouts using semantic HTML, Flexbox, and Grid.',
      'Add interactive UI behavior using core JavaScript and DOM events.',
      'Publish, test, and maintain live websites with foundational SEO in place.',
    ],
  },
  'programming-software-development': {
    imageUrl: '/assets/aistudio/AS_Creative_Hub__Code_Your_Future_5c913d4e.png',
    imageAlt:
      'AS Creative Hub Programming and Software Development course poster featuring Full Stack, Python, Frontend, and Backend courses',
    motif: 'circuit',
    palette: ['#091224', '#f59e0b', '#8b5cf6'],
    tools: ['Python', 'JavaScript', 'Java', 'C++', 'Git Basics'],
    outcomes: [
      'Break problems into clear algorithms, flowcharts, and reusable functions.',
      'Work confidently with loops, data structures, OOP, and error handling.',
      'Plan, debug, document, and present working software mini-projects.',
    ],
  },
  'photography-professional-skills': {
    imageUrl: '/assets/aistudio/Photography_and_Creative_Skills_Hub_64ef7e24.png',
    imageAlt:
      'AS Creative Hub Photography and Professional Skills course poster showing Photography & Photo Editing and Resume & CV Design courses',
    motif: 'aperture',
    palette: ['#0a1628', '#22d3ee', '#facc15'],
    tools: ['DSLR & Mirrorless Systems', 'Adobe Lightroom', 'Adobe Photoshop', 'Resume Tools'],
    outcomes: [
      'Master the exposure triangle, focus depth, lens choice, and framing rules.',
      'Direct natural, portrait, product, and outdoor photography lighting cleanly.',
      'Color-grade, retouch, and craft polished visual portfolios and resumes.',
    ],
  },
  'office-productivity-skills': {
    imageUrl: '/assets/aistudio/Office___Productivity_Skills_Poster_3da39661.png',
    imageAlt:
      'AS Creative Hub Office and Productivity Skills course poster covering Microsoft Office, Advanced Excel, PowerPoint, and Google Workspace',
    motif: 'bars',
    palette: ['#08192a', '#facc15', '#22c55e'],
    tools: ['Microsoft Word', 'Advanced Excel', 'PowerPoint', 'Google Workspace'],
    outcomes: [
      'Create polished business documents, resumes, tables, and executive reports.',
      'Organize spreadsheets with formulas, filters, charts, and tracking views.',
      'Deliver clear presentations and collaborative cloud documents efficiently.',
    ],
  },
  'software-application-development': {
    imageUrl: '/assets/aistudio/Neon_Software_Development_Course_Hub_Poster_ed542bcb.png',
    imageAlt:
      'AS Creative Hub Software and Application Development course poster covering Mobile App, Java, JavaScript, Database Management, and Software Testing',
    motif: 'cube',
    palette: ['#130b2a', '#ec4899', '#22d3ee'],
    tools: ['Mobile App Frameworks', 'Java', 'JavaScript', 'Databases', 'Testing Tools'],
    outcomes: [
      'Map application lifecycles, requirements, wireframes, and user flows.',
      'Connect interfaces with structured logic, APIs, and database concepts.',
      'Test, secure, deploy, and maintain functional mobile or web applications.',
    ],
  },
  'data-science-analytics': {
    imageUrl: '/assets/aistudio/Data_Science_and_Analytics_Poster_bdce0b64.png',
    imageAlt:
      'AS Creative Hub Data Science and Analytics course poster featuring Data Analytics, Data Science, Machine Learning, and Business Analytics',
    motif: 'helix',
    palette: ['#110c2b', '#22d3ee', '#ec4899'],
    tools: ['Excel Pivot Tables', 'Python', 'NumPy', 'Pandas', 'Power BI'],
    outcomes: [
      'Clean, organize, and explore structured datasets for business clarity.',
      'Build visual charts, interactive dashboards, and actionable insights reports.',
      'Understand core statistics, correlation, regression, and ML fundamentals.',
    ],
  },
  'cybersecurity-networking': {
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_9.16.57_PM_4246710e.jpeg',
    imageAlt:
      'AS Creative Hub Cybersecurity and Networking course poster covering Network Defense, Ethical Hacking, Routing & Switching, and Network Security',
    motif: 'shield',
    palette: ['#061c20', '#22c55e', '#22d3ee'],
    tools: ['OSI & TCP/IP Models', 'Routing & Switching', 'Firewalls', 'Authorized Labs'],
    outcomes: [
      'Understand how LAN, WAN, IP addressing, routing, and protocols operate.',
      'Recognize phishing, malware, password risks, and core defense principles.',
      'Apply firewalls, encryption basics, backups, and ethical security practices.',
    ],
  },
  'ecommerce-online-business': {
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_9.17.51__ab65d93d.jpeg',
    imageAlt:
      'AS Creative Hub E-commerce and Online Business course poster covering E-commerce Business, Shopify Development, Dropshipping, and Digital Entrepreneurship',
    motif: 'diamond',
    palette: ['#241328', '#fb923c', '#facc15'],
    tools: ['Shopify', 'WooCommerce', 'Product Photography', 'Analytics & SEO'],
    outcomes: [
      'Validate products, research customers, and select the right store model.',
      'Launch organized product listings, inventory flows, and order policies.',
      'Grow repeat sales through conversion clarity, branding, and promotion.',
    ],
  },
  'communication-professional-development': {
    imageUrl: '/assets/images/as_communication_course.jpg',
    imageAlt:
      'AS Creative Hub Communication and Professional Development 4-month course poster featuring Spoken English, Business Communication, Interview Preparation, and Leadership',
    motif: 'orbit',
    palette: ['#09172b', '#22d3ee', '#e5b85c'],
    tools: ['Professional Email', 'Resume Frameworks', 'Presentation Practice'],
    outcomes: [
      'Communicate ideas clearly in spoken English, emails, and meetings.',
      'Prepare confident resumes, cover letters, self-introductions, and interviews.',
      'Strengthen teamwork, leadership, time management, and goal setting.',
    ],
  },
  'photography-media-production': {
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_9.17.51_PM_8f0babab.jpeg',
    imageAlt:
      'AS Creative Hub Media Production and Content Creation course poster featuring Product Photography and Video Production courses',
    motif: 'sound-lens',
    palette: ['#21090b', '#e5b85c', '#ef4444'],
    tools: ['Product Lighting', 'Video Cameras', 'Audio Cleanup', 'Color Grading'],
    outcomes: [
      'Plan shoots end-to-end with scripts, storyboards, and pre-production specs.',
      'Capture steady videography, clean voice-over audio, and balanced lighting.',
      'Deliver graded promotional ads, interviews, and product showcase reels.',
    ],
  },
};

export function getCourseMeta(course: AcademyCourse): CourseVisualMeta {
  return (
    COURSE_VISUAL_META[course.id] ?? {
      imageAlt: `${course.title} visual identity`,
      motif: 'orbit',
      palette: ['#06201d', '#22d3ee', '#8b5cf6'],
      tools: ['Industry-standard workflows'],
      outcomes: [course.description],
    }
  );
}

export function findCourseBySlug(slug: string): AcademyCourse | undefined {
  return ACADEMY_COURSES.find((c) => c.id === slug);
}
