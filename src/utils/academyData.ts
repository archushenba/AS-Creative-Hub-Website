export type CourseTrack =
  | 'All'
  | 'Creative & Media'
  | 'Marketing & Business'
  | 'Tech & Data'
  | 'Career & Skills';

export interface CourseModule {
  title: string;
  topics: string[];
}

export interface AcademyCourse {
  id: string;
  number: string;
  title: string;
  duration: string;
  track: Exclude<CourseTrack, 'All'>;
  description: string;
  includedCourses: string[];
  modules: CourseModule[];
  practicalProjects: string[];
  careerOpportunities: string[];
  accent: 'gold' | 'coral';
}

export interface CourseLevel {
  name: string;
  points: string[];
}

export const ACADEMY_INFO = {
  name: 'AS Creative Hub Academy',
  tagline: 'LEARN • CREATE • GROW',
  slogan: 'Upgrade Your Skills. Build a Better Future.',
  closingLine: 'Your Creative Journey Starts Here.',
  philosophy: [
    {
      word: 'LEARN',
      detail: 'Gain knowledge and understand the fundamentals.',
    },
    {
      word: 'CREATE',
      detail: 'Apply your knowledge through practical projects.',
    },
    {
      word: 'GROW',
      detail: 'Develop your skills, portfolio and career opportunities.',
    },
  ],
} as const;

export const COURSE_TRACKS: CourseTrack[] = [
  'All',
  'Creative & Media',
  'Marketing & Business',
  'Tech & Data',
  'Career & Skills',
];

export const COURSE_LEVELS: CourseLevel[] = [
  {
    name: 'Beginner',
    points: [
      'No previous experience required where applicable.',
      'Fundamentals and basic concepts.',
      'Guided practical exercises.',
    ],
  },
  {
    name: 'Intermediate',
    points: [
      'Existing basic knowledge recommended.',
      'Advanced techniques and workflows.',
      'Independent practical projects.',
    ],
  },
  {
    name: 'Advanced',
    points: [
      'Strong foundation recommended.',
      'Professional-level workflows.',
      'Complex projects and portfolio development.',
    ],
  },
];

export const COMMON_LEARNING_FEATURES: string[] = [
  'Structured learning modules.',
  'Practical demonstrations.',
  'Real-world assignments.',
  'Hands-on projects.',
  'Learning resources.',
  'Doubt-clearing sessions.',
  'Portfolio development.',
  'Final project evaluation.',
  'Career guidance.',
  'Certificate eligibility based on course completion and assessment requirements.',
];

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 'freelancing-career-development',
    number: '01',
    title: 'Freelancing & Career Development',
    duration: '3 Months',
    track: 'Career & Skills',
    accent: 'gold',
    includedCourses: [
      'Freelancing Course',
      'Portfolio Development Course',
      'Personal Branding Course',
    ],
    description:
      'Learn how to turn your skills into professional freelance services, build your personal brand, find clients and develop a successful online career.',
    modules: [
      {
        title: 'Module 1 – Introduction to Freelancing',
        topics: [
          'What is freelancing?',
          'Freelancing platforms and opportunities',
          'Types of freelance services',
          'Identifying your skills',
          'Choosing a profitable niche',
        ],
      },
      {
        title: 'Module 2 – Freelance Platforms',
        topics: [
          'Fiverr account creation',
          'Upwork introduction',
          'Freelancer platform',
          'Profile optimization',
          'Creating professional service listings',
        ],
      },
      {
        title: 'Module 3 – Portfolio Development',
        topics: [
          'Personal portfolio creation',
          'Project presentation',
          'Building sample projects',
          'Creating service packages',
          'Personal branding',
        ],
      },
      {
        title: 'Module 4 – Client Management',
        topics: [
          'Finding potential clients',
          'Client communication',
          'Writing proposals',
          'Understanding project requirements',
          'Pricing and negotiation',
        ],
      },
      {
        title: 'Module 5 – Business Development',
        topics: [
          'Project management',
          'Time management',
          'Payment awareness',
          'Building long-term client relationships',
          'Growing a freelance business',
        ],
      },
    ],
    practicalProjects: [
      'Create a professional freelancer profile.',
      'Build a digital portfolio.',
      'Create a freelance service listing.',
      'Prepare a client proposal.',
    ],
    careerOpportunities: [
      'Freelancer',
      'Virtual Assistant',
      'Digital Service Provider',
      'Independent Consultant',
    ],
  },
  {
    id: 'graphic-design-creative-design',
    number: '02',
    title: 'Graphic Design & Creative Design',
    duration: '5 Months',
    track: 'Creative & Media',
    accent: 'coral',
    includedCourses: [
      'Graphic Design Course',
      'Canva Design Course',
    ],
    description:
      'Learn professional graphic design techniques and create attractive visual content for brands, businesses and digital platforms.',
    modules: [
      {
        title: 'Module 1 – Design Fundamentals',
        topics: [
          'Introduction to graphic design',
          'Design principles',
          'Colour theory',
          'Typography',
          'Layout and composition',
          'Visual hierarchy',
        ],
      },
      {
        title: 'Module 2 – Design Tools',
        topics: [
          'Canva',
          'Adobe Photoshop',
          'Adobe Illustrator',
          'CorelDRAW introduction',
          'Design resources and assets',
        ],
      },
      {
        title: 'Module 3 – Branding & Identity Design',
        topics: [
          'Logo design',
          'Brand identity',
          'Brand colour palette',
          'Typography selection',
          'Business card design',
          'Brand guidelines',
        ],
      },
      {
        title: 'Module 4 – Digital Graphic Design',
        topics: [
          'Social media posters',
          'Instagram post and story design',
          'YouTube thumbnails',
          'Advertising creatives',
          'Promotional banners',
          'Digital invitations',
        ],
      },
      {
        title: 'Module 5 – Advanced Creative Design',
        topics: [
          'Photo manipulation',
          'Background editing',
          'Creative compositions',
          'Mockup creation',
          'Professional presentation of designs',
        ],
      },
    ],
    practicalProjects: [
      'Design 5 social media posts.',
      'Create a complete brand identity.',
      'Design a promotional poster.',
      'Create a YouTube thumbnail collection.',
    ],
    careerOpportunities: [
      'Graphic Designer',
      'Brand Designer',
      'Social Media Designer',
      'Creative Designer',
    ],
  },
  {
    id: 'video-editing-animation',
    number: '03',
    title: 'Video Editing & Animation',
    duration: '5 Months',
    track: 'Creative & Media',
    accent: 'gold',
    includedCourses: [
      'Video Editing Course',
      'Motion Graphics & Animation Course',
    ],
    description:
      'Learn video editing, storytelling, animation and motion graphics to create professional videos for social media, businesses and digital platforms.',
    modules: [
      {
        title: 'Module 1 – Video Editing Fundamentals',
        topics: [
          'Introduction to video editing',
          'Video formats and resolutions',
          'Frame rates and aspect ratios',
          'Timeline editing',
          'Video cutting and trimming',
          'Basic storytelling',
        ],
      },
      {
        title: 'Module 2 – Video Editing Software',
        topics: [
          'CapCut',
          'Adobe Premiere Pro',
          'DaVinci Resolve',
          'Filmora',
          'Editing workspace and tools',
        ],
      },
      {
        title: 'Module 3 – Creative Video Editing',
        topics: [
          'Transitions and effects',
          'Colour correction',
          'Audio editing',
          'Background music',
          'Text and subtitle editing',
          'Speed ramping',
        ],
      },
      {
        title: 'Module 4 – Animation & Motion Graphics',
        topics: [
          'Keyframe animation',
          'Text animation',
          'Logo animation',
          'Motion graphics',
          'Intro and outro creation',
          'Basic visual effects',
        ],
      },
      {
        title: 'Module 5 – Professional Video Production',
        topics: [
          'Promotional video creation',
          'Instagram Reels',
          'YouTube Shorts',
          'Business advertisements',
          'Cinematic editing',
          'Video export and optimization',
        ],
      },
    ],
    practicalProjects: [
      'Create a promotional video.',
      'Edit a 30-second Instagram Reel.',
      'Create an animated logo intro.',
      'Produce a YouTube video.',
    ],
    careerOpportunities: [
      'Video Editor',
      'Motion Graphics Designer',
      'Content Editor',
      'Reels Creator',
    ],
  },
  {
    id: 'digital-marketing-social-media',
    number: '04',
    title: 'Digital Marketing & Social Media',
    duration: '4 Months',
    track: 'Marketing & Business',
    accent: 'coral',
    includedCourses: [
      'Digital Marketing Course',
      'Social Media Management Course',
      'Content Creation Course',
      'YouTube Channel Development Course',
    ],
    description:
      'Understand digital marketing strategies and learn how to build, manage and promote businesses through online platforms.',
    modules: [
      {
        title: 'Module 1 – Digital Marketing Fundamentals',
        topics: [
          'Introduction to digital marketing',
          'Online marketing channels',
          'Marketing strategies',
          'Target audience research',
          'Customer behaviour',
        ],
      },
      {
        title: 'Module 2 – Social Media Marketing',
        topics: [
          'Instagram marketing',
          'Facebook marketing',
          'YouTube marketing',
          'LinkedIn marketing',
          'Content planning',
          'Social media management',
        ],
      },
      {
        title: 'Module 3 – Search Engine Marketing',
        topics: [
          'SEO fundamentals',
          'Keyword research',
          'On-page SEO',
          'Off-page SEO',
          'Technical SEO introduction',
          'Google Search Console introduction',
        ],
      },
      {
        title: 'Module 4 – Paid Advertising',
        topics: [
          'Google Ads introduction',
          'Meta Ads introduction',
          'Campaign objectives',
          'Audience targeting',
          'Advertising creatives',
          'Budget planning',
        ],
      },
      {
        title: 'Module 5 – Marketing Analytics',
        topics: [
          'Social media insights',
          'Engagement analysis',
          'Website traffic',
          'Campaign performance',
          'Marketing reports',
          'Strategy improvement',
        ],
      },
    ],
    practicalProjects: [
      'Create a social media marketing plan.',
      'Prepare a 30-day content calendar.',
      'Develop a sample advertising campaign.',
      'Create a marketing performance report.',
    ],
    careerOpportunities: [
      'Digital Marketer',
      'Social Media Manager',
      'SEO Executive',
      'Marketing Executive',
    ],
  },
  {
    id: 'ai-emerging-technology',
    number: '05',
    title: 'AI & Emerging Technology',
    duration: '5 Months',
    track: 'Tech & Data',
    accent: 'gold',
    includedCourses: [
      'AI Tools & Technology Course',
      'AI Content Creation Course',
      'Prompt Engineering Course',
    ],
    description:
      'Explore artificial intelligence and emerging technologies. Learn how to use modern AI tools for creativity, productivity, automation and digital content development.',
    modules: [
      {
        title: 'Module 1 – Introduction to AI',
        topics: [
          'What is Artificial Intelligence?',
          'AI, Machine Learning and Deep Learning basics',
          'Generative AI',
          'AI applications',
          'Responsible AI usage',
        ],
      },
      {
        title: 'Module 2 – AI Tools & Prompt Engineering',
        topics: [
          'ChatGPT',
          'Google Gemini',
          'Microsoft Copilot',
          'Effective prompting',
          'Image and text prompting',
          'AI-assisted research',
        ],
      },
      {
        title: 'Module 3 – AI Image & Creative Generation',
        topics: [
          'AI image generation',
          'Digital art creation',
          'AI illustrations',
          'Character design',
          'Background generation',
          'Product mockups',
        ],
      },
      {
        title: 'Module 4 – AI Video & Audio',
        topics: [
          'AI video generation',
          'AI animation concepts',
          'AI voice-over',
          'AI music and audio tools',
          'AI subtitles',
          'AI storytelling',
        ],
      },
      {
        title: 'Module 5 – AI Productivity & Automation',
        topics: [
          'AI presentation creation',
          'AI document assistance',
          'Content creation',
          'Workflow automation concepts',
          'AI-powered productivity',
          'AI-assisted business solutions',
        ],
      },
    ],
    practicalProjects: [
      'Generate a collection of AI images.',
      'Create an AI promotional video.',
      'Design an AI-assisted advertising campaign.',
      'Develop a presentation using AI.',
    ],
    careerOpportunities: [
      'AI Content Creator',
      'AI Creative Designer',
      'AI Workflow Assistant',
      'Digital Content Specialist',
    ],
  },
  {
    id: 'web-design-development',
    number: '06',
    title: 'Web Design & Development',
    duration: '6 Months',
    track: 'Tech & Data',
    accent: 'coral',
    includedCourses: [
      'Web Design Course',
      'Web Development Course',
      'UI/UX Design Course',
      'WordPress Development Course',
      'E-commerce Development Course',
    ],
    description:
      'Learn to design and develop responsive websites, build professional digital experiences and publish websites online.',
    modules: [
      {
        title: 'Module 1 – Web Fundamentals',
        topics: [
          'Introduction to websites',
          'Website types',
          'Domain and hosting',
          'Website structure',
          'UI and UX fundamentals',
          'Responsive design principles',
        ],
      },
      {
        title: 'Module 2 – HTML',
        topics: [
          'HTML structure',
          'Elements and tags',
          'Text and images',
          'Links and lists',
          'Tables and forms',
          'Semantic HTML',
        ],
      },
      {
        title: 'Module 3 – CSS',
        topics: [
          'CSS fundamentals',
          'Selectors and properties',
          'Colours and typography',
          'Flexbox and Grid',
          'Responsive layouts',
          'Animations and transitions',
        ],
      },
      {
        title: 'Module 4 – JavaScript',
        topics: [
          'JavaScript introduction',
          'Variables and data types',
          'Functions',
          'Conditions and loops',
          'DOM manipulation',
          'Events and interactions',
        ],
      },
      {
        title: 'Module 5 – Website Development',
        topics: [
          'Landing page development',
          'Business website',
          'Portfolio website',
          'Contact forms',
          'Website testing',
          'Basic SEO implementation',
        ],
      },
      {
        title: 'Module 6 – Website Publishing',
        topics: [
          'Domain configuration',
          'Hosting introduction',
          'GitHub basics',
          'Netlify deployment',
          'Website maintenance',
          'Performance optimization',
        ],
      },
    ],
    practicalProjects: [
      'Create a personal portfolio website.',
      'Develop a business website.',
      'Build a responsive landing page.',
      'Publish a website online.',
    ],
    careerOpportunities: [
      'Web Designer',
      'Front-End Developer',
      'Website Developer',
      'UI Designer',
    ],
  },
  {
    id: 'programming-software-development',
    number: '07',
    title: 'Programming & Software Development',
    duration: '6 Months',
    track: 'Tech & Data',
    accent: 'gold',
    includedCourses: [
      'Full Stack Development Course',
      'Python Programming Course',
      'Frontend Development Course',
      'Backend Development Course',
    ],
    description:
      'Develop programming knowledge and logical thinking while learning to create software solutions using modern programming languages.',
    modules: [
      {
        title: 'Module 1 – Programming Fundamentals',
        topics: [
          'Introduction to programming',
          'Algorithms and flowcharts',
          'Problem-solving techniques',
          'Variables and data types',
          'Operators',
          'Conditional statements',
        ],
      },
      {
        title: 'Module 2 – Programming Languages',
        topics: [
          'Python fundamentals',
          'Java fundamentals',
          'C programming introduction',
          'C++ introduction',
          'Syntax and programming structures',
        ],
      },
      {
        title: 'Module 3 – Core Programming Concepts',
        topics: [
          'Loops',
          'Functions',
          'Arrays and lists',
          'Strings',
          'Object-oriented programming',
          'Error handling',
        ],
      },
      {
        title: 'Module 4 – Development Skills',
        topics: [
          'Debugging',
          'Code organization',
          'Data structures introduction',
          'File handling',
          'Working with libraries',
          'Basic version control',
        ],
      },
      {
        title: 'Module 5 – Software Project Development',
        topics: [
          'Project planning',
          'Writing reusable code',
          'Application logic',
          'Testing and debugging',
          'Documentation',
          'Project presentation',
        ],
      },
    ],
    practicalProjects: [
      'Calculator application.',
      'Student management program.',
      'Basic quiz application.',
      'Python-based utility project.',
    ],
    careerOpportunities: [
      'Junior Programmer',
      'Python Developer',
      'Software Developer',
      'Application Developer',
    ],
  },
  {
    id: 'photography-professional-skills',
    number: '08',
    title: 'Photography & Professional Skills',
    duration: '6 Months',
    track: 'Creative & Media',
    accent: 'coral',
    includedCourses: [
      'Photography & Photo Editing Course',
      'Resume & CV Design Course',
    ],
    description:
      'Learn photography fundamentals, camera handling, creative composition and professional photography techniques.',
    modules: [
      {
        title: 'Module 1 – Photography Fundamentals',
        topics: [
          'Introduction to photography',
          'Camera types',
          'DSLR and mirrorless cameras',
          'Camera components',
          'Photography terminology',
        ],
      },
      {
        title: 'Module 2 – Camera Techniques',
        topics: [
          'Exposure triangle',
          'Aperture',
          'Shutter speed',
          'ISO',
          'Focus and depth of field',
          'Lens selection',
        ],
      },
      {
        title: 'Module 3 – Composition & Lighting',
        topics: [
          'Rule of thirds',
          'Leading lines',
          'Framing techniques',
          'Natural lighting',
          'Artificial lighting',
          'Portrait lighting',
        ],
      },
      {
        title: 'Module 4 – Photography Styles',
        topics: [
          'Portrait photography',
          'Product photography',
          'Landscape photography',
          'Event photography',
          'Street photography',
          'Creative photography',
        ],
      },
      {
        title: 'Module 5 – Photo Editing',
        topics: [
          'Adobe Lightroom',
          'Adobe Photoshop',
          'Colour correction',
          'Retouching',
          'Photo enhancement',
          'Image export',
        ],
      },
    ],
    practicalProjects: [
      'Portrait photography collection.',
      'Product photography shoot.',
      'Outdoor photography assignment.',
      'Professional photo editing portfolio.',
    ],
    careerOpportunities: [
      'Photographer',
      'Portrait Photographer',
      'Product Photographer',
      'Photo Editor',
    ],
  },
  {
    id: 'office-productivity-skills',
    number: '09',
    title: 'Office & Productivity Skills',
    duration: '4 Months',
    track: 'Career & Skills',
    accent: 'gold',
    includedCourses: [
      'Microsoft Office Course',
      'Advanced Excel Course',
      'PowerPoint Presentation Course',
      'Google Workspace Course',
    ],
    description:
      'Develop essential computer and office productivity skills using popular office applications and digital tools.',
    modules: [
      {
        title: 'Module 1 – Computer Fundamentals',
        topics: [
          'Computer basics',
          'Operating systems',
          'File and folder management',
          'Keyboard shortcuts',
          'Internet usage',
          'Email fundamentals',
        ],
      },
      {
        title: 'Module 2 – Microsoft Word',
        topics: [
          'Document creation',
          'Formatting',
          'Page layout',
          'Tables',
          'Headers and footers',
          'Professional document preparation',
        ],
      },
      {
        title: 'Module 3 – Microsoft Excel',
        topics: [
          'Spreadsheet fundamentals',
          'Data entry',
          'Formulas and functions',
          'Sorting and filtering',
          'Charts',
          'Basic data analysis',
        ],
      },
      {
        title: 'Module 4 – Microsoft PowerPoint',
        topics: [
          'Presentation creation',
          'Slide layouts',
          'Themes and templates',
          'Images and graphics',
          'Animations and transitions',
          'Professional presentations',
        ],
      },
      {
        title: 'Module 5 – Office Productivity',
        topics: [
          'Google Docs',
          'Google Sheets',
          'Google Forms',
          'Google Drive',
          'PDF management',
          'Digital collaboration',
        ],
      },
    ],
    practicalProjects: [
      'Prepare a professional resume.',
      'Create an Excel expense tracker.',
      'Design a business presentation.',
      'Build a Google Form.',
    ],
    careerOpportunities: [
      'Office Assistant',
      'Data Entry Operator',
      'Administrative Assistant',
      'Documentation Executive',
    ],
  },
  {
    id: 'software-application-development',
    number: '10',
    title: 'Software & Application Development',
    duration: '6 Months',
    track: 'Tech & Data',
    accent: 'coral',
    includedCourses: [
      'Mobile App Development Course',
      'Java Programming Course',
      'JavaScript Programming Course',
      'Database Management Course',
      'Software Testing Course',
    ],
    description:
      'Learn the process of planning, designing and developing useful software applications for desktop, web and mobile environments.',
    modules: [
      {
        title: 'Module 1 – Software Development Fundamentals',
        topics: [
          'Introduction to software',
          'Types of applications',
          'Software development lifecycle',
          'Requirement analysis',
          'Project planning',
          'Development environments',
        ],
      },
      {
        title: 'Module 2 – Application Design',
        topics: [
          'UI fundamentals',
          'UX principles',
          'Wireframing',
          'Prototyping',
          'User flows',
          'Application architecture basics',
        ],
      },
      {
        title: 'Module 3 – Application Development',
        topics: [
          'Front-end development basics',
          'Back-end concepts',
          'Database fundamentals',
          'API introduction',
          'User input handling',
          'Application functionality',
        ],
      },
      {
        title: 'Module 4 – Testing & Security',
        topics: [
          'Software testing',
          'Debugging',
          'Functional testing',
          'Error handling',
          'Basic application security',
          'Performance testing',
        ],
      },
      {
        title: 'Module 5 – Deployment & Maintenance',
        topics: [
          'Application deployment',
          'Version control',
          'Software updates',
          'Documentation',
          'Maintenance',
          'User feedback',
        ],
      },
    ],
    practicalProjects: [
      'Build a task management application.',
      'Create a basic inventory application.',
      'Develop a simple student management app.',
      'Prepare an application project presentation.',
    ],
    careerOpportunities: [
      'Application Developer',
      'Software Tester',
      'Junior Software Engineer',
      'Product Development Assistant',
    ],
  },
  {
    id: 'data-science-analytics',
    number: '11',
    title: 'Data Science & Analytics',
    duration: '6 Months',
    track: 'Tech & Data',
    accent: 'gold',
    includedCourses: [
      'Data Analytics Course',
      'Data Science Course',
      'Machine Learning Course',
      'Business Analytics Course',
    ],
    description:
      'Learn how to collect, organize, analyze and visualize data to discover useful insights and support better decision-making.',
    modules: [
      {
        title: 'Module 1 – Data Fundamentals',
        topics: [
          'Introduction to data science',
          'Types of data',
          'Data collection',
          'Data organization',
          'Data quality',
          'Basic statistics',
        ],
      },
      {
        title: 'Module 2 – Excel for Data Analysis',
        topics: [
          'Data cleaning',
          'Formulas and functions',
          'Sorting and filtering',
          'Pivot tables',
          'Charts and graphs',
          'Data reporting',
        ],
      },
      {
        title: 'Module 3 – Python for Data Science',
        topics: [
          'Python fundamentals',
          'NumPy introduction',
          'Pandas introduction',
          'Data manipulation',
          'Data cleaning',
          'Exploratory data analysis',
        ],
      },
      {
        title: 'Module 4 – Data Visualization',
        topics: [
          'Matplotlib',
          'Seaborn introduction',
          'Power BI fundamentals',
          'Dashboards',
          'Visual storytelling',
          'Interactive reports',
        ],
      },
      {
        title: 'Module 5 – Advanced Data Concepts',
        topics: [
          'Statistics and probability',
          'Correlation',
          'Regression introduction',
          'Machine learning fundamentals',
          'Data interpretation',
          'Analytical decision-making',
        ],
      },
    ],
    practicalProjects: [
      'Sales data analysis.',
      'Student performance analysis.',
      'Create a business dashboard.',
      'Develop a data visualization report.',
    ],
    careerOpportunities: [
      'Data Analyst',
      'Business Intelligence Assistant',
      'Junior Data Scientist',
      'Reporting Analyst',
    ],
  },
  {
    id: 'cybersecurity-networking',
    number: '12',
    title: 'Cybersecurity & Networking',
    duration: '6 Months',
    track: 'Tech & Data',
    accent: 'coral',
    includedCourses: [
      'Cybersecurity Fundamentals Course (Network Defense, Ethical Hacking, Threat Analysis)',
      'Networking Fundamentals Course (Routing & Switching, IP Addressing, Network Security)',
    ],
    description:
      'Understand computer networks, cybersecurity fundamentals and methods of protecting systems, information and digital environments.',
    modules: [
      {
        title: 'Module 1 – Networking Fundamentals',
        topics: [
          'Introduction to computer networks',
          'Network types',
          'LAN, WAN and WLAN',
          'IP addresses',
          'DNS and DHCP',
          'Network devices',
        ],
      },
      {
        title: 'Module 2 – Network Technologies',
        topics: [
          'OSI model',
          'TCP/IP model',
          'Routers and switches',
          'Network protocols',
          'Wireless networking',
          'Basic network troubleshooting',
        ],
      },
      {
        title: 'Module 3 – Cybersecurity Fundamentals',
        topics: [
          'Introduction to cybersecurity',
          'Common cyber threats',
          'Malware awareness',
          'Phishing awareness',
          'Password security',
          'Data protection',
        ],
      },
      {
        title: 'Module 4 – Security Practices',
        topics: [
          'Firewalls',
          'Encryption fundamentals',
          'Authentication',
          'Access control',
          'Secure browsing',
          'System updates and backups',
        ],
      },
      {
        title: 'Module 5 – Ethical Security & Protection',
        topics: [
          'Ethical hacking introduction',
          'Security assessment concepts',
          'Vulnerability awareness',
          'Safe lab environments',
          'Incident response fundamentals',
          'Cybersecurity best practices',
        ],
      },
    ],
    practicalProjects: [
      'Create a basic network diagram.',
      'Prepare a cybersecurity awareness presentation.',
      'Configure a safe practice network.',
      'Complete a defensive security assessment in an authorized lab.',
    ],
    careerOpportunities: [
      'IT Support Technician',
      'Network Support Assistant',
      'Cybersecurity Analyst Trainee',
      'Security Operations Trainee',
    ],
  },
  {
    id: 'ecommerce-online-business',
    number: '13',
    title: 'E-commerce & Online Business',
    duration: '6 Months',
    track: 'Marketing & Business',
    accent: 'gold',
    includedCourses: [
      'E-commerce Business Course',
      'Shopify Development Course',
      'Dropshipping Fundamentals Course',
      'Digital Entrepreneurship Course',
    ],
    description:
      'Learn how to establish and manage online businesses, create digital storefronts and understand e-commerce operations.',
    modules: [
      {
        title: 'Module 1 – Online Business Fundamentals',
        topics: [
          'Introduction to e-commerce',
          'Business models',
          'Market research',
          'Product selection',
          'Customer research',
          'Business planning',
        ],
      },
      {
        title: 'Module 2 – E-commerce Platforms',
        topics: [
          'Shopify introduction',
          'WooCommerce introduction',
          'Online store setup',
          'Product listing',
          'Product descriptions',
          'Store design',
        ],
      },
      {
        title: 'Module 3 – Online Store Management',
        topics: [
          'Inventory management',
          'Order management',
          'Payment gateway concepts',
          'Shipping and delivery',
          'Customer support',
          'Return and refund policies',
        ],
      },
      {
        title: 'Module 4 – E-commerce Marketing',
        topics: [
          'Product photography',
          'Social media promotion',
          'Content marketing',
          'Search engine optimization',
          'Advertising fundamentals',
          'Customer engagement',
        ],
      },
      {
        title: 'Module 5 – Business Growth',
        topics: [
          'Sales analysis',
          'Customer retention',
          'Brand development',
          'Conversion optimization',
          'Business automation concepts',
          'Growth strategies',
        ],
      },
    ],
    practicalProjects: [
      'Create a sample online store.',
      'Prepare product listings.',
      'Design an e-commerce promotional campaign.',
      'Create a store management plan.',
    ],
    careerOpportunities: [
      'E-commerce Executive',
      'Online Store Manager',
      'Digital Business Owner',
      'Product Listing Specialist',
    ],
  },
  {
    id: 'communication-professional-development',
    number: '14',
    title: 'Communication & Professional Development',
    duration: '4 Months',
    track: 'Career & Skills',
    accent: 'coral',
    includedCourses: [
      'Communication & Spoken English Training',
      'Professional & Business Communication',
      'Interview Preparation & Career Skills',
      'Personality Development & Leadership',
    ],
    description:
      'Improve communication, workplace confidence, professional behaviour and interpersonal skills for academic and career success.',
    modules: [
      {
        title: 'Module 1 – Communication Fundamentals',
        topics: [
          'Introduction to communication',
          'Verbal communication',
          'Non-verbal communication',
          'Active listening',
          'Communication barriers',
          'Effective expression',
        ],
      },
      {
        title: 'Module 2 – English Communication',
        topics: [
          'Basic spoken English',
          'Vocabulary development',
          'Grammar fundamentals',
          'Sentence formation',
          'Daily conversations',
          'Pronunciation practice',
        ],
      },
      {
        title: 'Module 3 – Professional Communication',
        topics: [
          'Email writing',
          'Business communication',
          'Telephone etiquette',
          'Professional messaging',
          'Meeting communication',
          'Workplace interaction',
        ],
      },
      {
        title: 'Module 4 – Career Development',
        topics: [
          'Resume preparation',
          'Cover letter writing',
          'Interview preparation',
          'Group discussions',
          'Self-introduction',
          'Personal branding',
        ],
      },
      {
        title: 'Module 5 – Personality & Leadership',
        topics: [
          'Confidence building',
          'Time management',
          'Teamwork',
          'Leadership skills',
          'Problem-solving',
          'Goal setting',
        ],
      },
    ],
    practicalProjects: [
      'Deliver a self-introduction.',
      'Participate in mock interviews.',
      'Prepare a professional resume.',
      'Give a short presentation.',
    ],
    careerOpportunities: [
      'Customer Support Executive',
      'Communication Assistant',
      'Team Coordinator',
      'Professional Office Executive',
    ],
  },
  {
    id: 'photography-media-production',
    number: '15',
    title: 'Media Production & Content Creation',
    duration: '6 Months',
    track: 'Creative & Media',
    accent: 'gold',
    includedCourses: [
      'Product Photography Course',
      'Video Production Course',
    ],
    description:
      'Learn to plan, produce and deliver professional multimedia content using photography, videography, audio and creative production techniques.',
    modules: [
      {
        title: 'Module 1 – Media Production Fundamentals',
        topics: [
          'Introduction to media production',
          'Pre-production',
          'Production planning',
          'Storytelling',
          'Script development',
          'Storyboard creation',
        ],
      },
      {
        title: 'Module 2 – Videography',
        topics: [
          'Camera operation',
          'Video composition',
          'Camera movements',
          'Shot types and angles',
          'Lighting setups',
          'Recording techniques',
        ],
      },
      {
        title: 'Module 3 – Audio Production',
        topics: [
          'Microphone types',
          'Audio recording',
          'Voice-over recording',
          'Sound design',
          'Audio cleanup',
          'Background music',
        ],
      },
      {
        title: 'Module 4 – Content Production',
        topics: [
          'Promotional video production',
          'Interview recording',
          'Event coverage',
          'Product videos',
          'YouTube content production',
          'Social media production',
        ],
      },
      {
        title: 'Module 5 – Post-Production',
        topics: [
          'Video editing workflow',
          'Colour grading',
          'Audio synchronization',
          'Titles and graphics',
          'Export settings',
          'Final media delivery',
        ],
      },
    ],
    practicalProjects: [
      'Produce a promotional advertisement.',
      'Record and edit an interview.',
      'Create a product showcase video.',
      'Develop a complete multimedia project.',
    ],
    careerOpportunities: [
      'Media Producer',
      'Videographer',
      'Content Producer',
      'Production Assistant',
    ],
  },
];
