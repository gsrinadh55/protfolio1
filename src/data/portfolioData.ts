import srinadhHeroImg from '../assets/srinadh-hero.jpg';
import srinadhAboutImg from '../assets/srinadh-about.jpg';

export type ProjectCategory = 'All' | 'Client Projects' | 'College Projects';

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  shortLine: string;
  bullets: string[];
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  engagement: 'Client Project' | 'College Project';
  timelineLabel: string;
  featured?: boolean;
  visualType: 'image' | 'diagram';
  imageSrc?: string;
  imageAlt?: string;
  imageClassName?: string;
  diagramKey?: 'skillkollab' | 'family-safety' | 'pic-to-text' | 'ai-voice-lead';
  problem: string;
  role: string;
  stack: string[];
  features: string[];
  result: string;
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  githubLabel?: string;
}

export interface ServiceItem {
  index: string;
  iconKey: 'globe' | 'shopping-bag' | 'layers' | 'bot' | 'film';
  title: string;
  shortLine: string;
  bullets: string[];
}

export interface ProcessStep {
  index: string;
  title: string;
  tag: string;
  bullets: string[];
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface StatMetric {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

export const CONTACT = {
  name: 'Gudipati Srinadh',
  shortName: 'Srinadh',
  location: 'Hyderabad, India',
  email: 'gsrinadh55@gmail.com',
  phoneDisplay: '+91 91542 90849',
  phoneRaw: '9154290849',
  whatsappUrl:
    'https://wa.me/919154290849?text=Hi%20Srinadh%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.',
  githubUrl: 'https://github.com/gsrinadh55',
  githubHandle: 'gsrinadh55',
  linkedinUrl: 'https://www.linkedin.com/in/gudipati-srinadh-ab1451313',
  linkedinHandle: 'gudipati-srinadh-ab1451313',
  education: {
    institution: 'HITAM — Hyderabad',
    degree: 'B.Tech CSE · Class of 2028',
    cgpa: '7.66',
  },
};

export const PORTRAITS = {
  hero: {
    src: srinadhHeroImg,
    alt: 'Gudipati Srinadh — Full-Stack Developer & Freelancer',
  },
  about: {
    src: srinadhAboutImg,
    alt: 'Gudipati Srinadh portrait',
  },
};

export const HERO_TOP_SKILLS = [
  'React',
  'TypeScript',
  'Node.js',
  'Python',
  'MongoDB',
  'PostgreSQL',
  'Firebase',
  'n8n',
];

export const STATS: StatMetric[] = [
  { value: 8, suffix: '', label: 'Projects (2 Client · 6 College)' },
  { value: 2, suffix: '', label: 'Client E-Commerce Stores' },
  { value: 24, suffix: '+', label: 'Technologies' },
  { value: 7.66, decimals: 2, suffix: '', label: 'HITAM CSE CGPA' },
];

export const MARQUEE_ROW_1 = [
  'React',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Express',
  'Python',
  'FastAPI',
  'Flask',
  'Java',
  'C',
  'Tailwind CSS',
  'Vite',
];

export const MARQUEE_ROW_2 = [
  'PostgreSQL',
  'MongoDB',
  'MySQL',
  'SQL',
  'Firebase',
  'Supabase',
  'n8n',
  'REST APIs',
  'JWT',
  'Razorpay',
  'Cloudinary',
  'Vercel',
  'Railway',
  'Git & GitHub',
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    iconKey: 'globe',
    title: 'Websites',
    shortLine: 'Fast, responsive, SEO-ready builds.',
    bullets: ['React & TypeScript', 'Mobile-first UI', 'Vercel launch'],
  },
  {
    index: '02',
    iconKey: 'shopping-bag',
    title: 'E-Commerce',
    shortLine: 'Stores with checkout & admin.',
    bullets: ['Catalogue & cart', 'Razorpay payments', 'Cloudinary CDN'],
  },
  {
    index: '03',
    iconKey: 'layers',
    title: 'ERP Software',
    shortLine: 'Multi-role business systems.',
    bullets: ['Role dashboards', 'JWT auth', 'Operations tracking'],
  },
  {
    index: '04',
    iconKey: 'bot',
    title: 'Automations',
    shortLine: 'n8n & AI voice lead pipelines.',
    bullets: ['Auto lead calling', 'Custom scripts', 'CRM webhooks'],
  },
  {
    index: '05',
    iconKey: 'film',
    title: 'Video Editing',
    shortLine: 'Edits with captions + voiceover.',
    bullets: ['Synced captions', 'Clean voiceover', 'Reel & web exports'],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  // ---------- FEATURED CLIENT WORK (2 ONLY) ----------
  {
    id: 'primalane',
    index: '01',
    title: 'Primalane',
    shortLine: 'Client mini-Amazon store for gym supplements.',
    bullets: ['Creatine, pre & post-workout', 'Cart, checkout & admin panel', 'Full-stack e-commerce build'],
    subtitle: 'Client mini-Amazon e-commerce store selling gym products — creatine, pre-workout, post-workout, and fitness supplements',
    category: 'Client Projects',
    engagement: 'Client Project',
    timelineLabel: 'Featured Client Work',
    featured: true,
    visualType: 'image',
    imageSrc: '/src/assets/images/case_primalane_supplements_1798189360915.jpg',
    imageAlt: 'Matte black fitness supplement tubs for creatine, pre-workout, and post-workout with shaker bottle on dark stone',
    problem:
      'The fitness brand needed its own dedicated online store ("mini-Amazon") to sell gym supplements directly — including creatine, pre-workout, and post-workout products — without relying on manual DMs or third-party marketplaces.',
    role: 'Full-stack developer — built the storefront, supplement catalogue, cart/checkout experience, backend APIs, database structure, and admin management flow.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    features: [
      'Structured gym supplement catalogue covering creatine, pre-workout, post-workout, and related products',
      'Clean mini-Amazon shopping experience with product details, persistent cart, and checkout flow',
      'Admin workflow for adding supplements, updating pricing/stock, and tracking orders',
      'Mobile-responsive dark-friendly shopping layout built for quick browsing and reorders',
    ],
    result:
      'Delivered a focused, brand-owned fitness e-commerce storefront designed to convert gym buyers directly from catalogue browse to completed order.',
    liveUrl: 'https://primalane.com/',
    liveLabel: 'Live Demo',
  },
  {
    id: 'kesari-cosmetics',
    index: '02',
    title: 'Kesari Cosmetics',
    shortLine: 'Client mini-Amazon cosmetics store.',
    bullets: ['Catalogue, cart & checkout', 'Razorpay + Cloudinary CDN', 'Full owner admin panel'],
    subtitle: 'Client mini-Amazon e-commerce storefront with admin operations, Cloudinary images & Razorpay checkout',
    category: 'Client Projects',
    engagement: 'Client Project',
    timelineLabel: 'Featured Client Work',
    featured: true,
    visualType: 'image',
    imageSrc: '/src/assets/images/case_kesarkosmetics_1798186664340.jpg',
    imageAlt: 'Botanical skincare serum bottles and matte cosmetic jars on dark slate stone',
    problem:
      'The cosmetics brand needed an independent, marketplace-style online store instead of relying on manual WhatsApp orders and high marketplace commissions.',
    role: 'Sole full-stack developer — architected the database schema, REST API, Cloudinary media pipeline, Razorpay payment verification, storefront UX, and owner admin panel.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Cloudinary', 'Razorpay'],
    features: [
      'Multi-category catalogue with structured filters, variants, and rich product detail pages',
      'Persistent shopping cart and guided checkout integrated with Razorpay payment capture',
      'Cloudinary-powered image upload and CDN optimization for fast mobile product browsing',
      'Protected admin console for adding products, managing stock, and tracking customer orders',
    ],
    result:
      'Replaced manual order coordination with a unified self-serve storefront, streamlined catalogue updates, and enabled digital payment collection.',
    liveUrl: 'https://www.kesarkosmetics.com/',
    liveLabel: 'Live Demo',
  },

  // ---------- COLLEGE PROJECTS (6) ----------
  {
    id: 'live-appointment',
    index: '03',
    title: 'Live Appointment',
    shortLine: 'User-friendly online booking app.',
    bullets: ['Quick slot selection UI', 'Express/Node + Firebase', 'Public GitHub repo'],
    subtitle: 'User-friendly online appointment booking application built with React, Tailwind, Express, and Firebase',
    category: 'College Projects',
    engagement: 'College Project',
    timelineLabel: 'Academic Build',
    visualType: 'image',
    imageSrc: '/src/assets/images/case_live_appointment_1798186665566.jpg',
    imageAlt: 'Dark minimalist clinic reception desk with illuminated booking tablet',
    problem:
      'Managing appointment slots manually by phone or notes often creates scheduling friction and missed bookings.',
    role: 'Student full-stack developer — built the responsive booking interface, Express/Node server endpoints, Firebase data sync, and slot confirmation flow.',
    stack: ['React', 'Tailwind', 'Express', 'Node.js', 'Firebase'],
    features: [
      'Mobile-first booking interface designed for quick slot selection',
      'Express/Node backend handling scheduling requests cleanly',
      'Firebase persistence for appointment status updates',
      'Responsive layout tested across phones and desktop screens',
    ],
    result:
      'Demonstrates full-stack CRUD scheduling and clean code organization.',
  },
  {
    id: 'meridian-stock',
    index: '04',
    title: 'Meridian Stock',
    shortLine: 'Deployed stock platform with Try Demo.',
    bullets: ['Instant Try Demo flow', 'Dark market views', 'Academic build'],
    subtitle: 'Deployed college project exploring stock platform views with an interactive Try Demo mode',
    category: 'College Projects',
    engagement: 'College Project',
    timelineLabel: 'Try Demo Mode',
    visualType: 'image',
    imageSrc: '/src/assets/images/case_meridian_stock_1798186663979.jpg',
    imageAlt: 'Executive dark monitor displaying sleek amber and slate stock chart curves',
    problem:
      'Stock learning tools often lock core screens behind sign-up walls before visitors can explore the interface.',
    role: 'Student builder — built the frontend views, dark-mode layout, deployment setup, and instant Try Demo flow.',
    stack: ['React', 'TypeScript', 'Tailwind', 'REST APIs', 'Vercel'],
    features: [
      'Zero-friction Try Demo mode letting visitors explore stock views immediately',
      'Focused dark-mode financial dashboard optimized for visual scanning',
      'Clean responsive layouts tested across desktop and mobile screens',
      'Deployed online for fast walkthroughs and review',
    ],
    result:
      'Showcases end-to-end UI engineering and live deployment readiness with an instant demo experience.',
    liveUrl: 'https://meridian-stock-roan.vercel.app/',
    liveLabel: 'Live Demo',
  },
  {
    id: 'ai-voice-lead-calling',
    index: '05',
    title: 'AI Voice Lead Calling',
    shortLine: 'n8n automated outbound voice caller.',
    bullets: ['Calls provided number', 'Custom business script', 'n8n workflow'],
    subtitle: 'College automation project using n8n to call a provided number and speak customized to the business',
    category: 'College Projects',
    engagement: 'College Project',
    timelineLabel: 'n8n Workflow',
    visualType: 'diagram',
    diagramKey: 'ai-voice-lead',
    problem:
      'Manual follow-up calling is slow and inconsistent when handling repeated inquiry numbers and varying business scripts.',
    role: 'Automation builder — designed the n8n orchestration flow, dynamic prompt injection per business profile, and outbound calling trigger.',
    stack: ['n8n', 'REST APIs', 'Webhooks', 'Node.js'],
    features: [
      'Accepts any provided phone number and business context via webhook trigger',
      'Dynamically customizes the spoken pitch and details to match the business',
      'Automates outbound call initiation and status logging',
      'Modular n8n node graph structured for easy testing',
    ],
    result:
      'Explores practical AI voice orchestration and webhook-driven automation inside an n8n pipeline.',
  },
  {
    id: 'pic-to-text',
    index: '06',
    title: 'Pic to Text',
    shortLine: 'Exact OCR, dots only for real shapes.',
    bullets: ['Zero false noise dots', 'Clean exact output', 'Simple image upload'],
    subtitle: 'College computer-vision project focused on exact OCR where dots appear only for real shapes',
    category: 'College Projects',
    engagement: 'College Project',
    timelineLabel: 'Precision OCR',
    visualType: 'diagram',
    diagramKey: 'pic-to-text',
    problem:
      'Standard OCR tools frequently hallucinate stray punctuation dots from image noise, dirt, or scan artifacts, reducing transcription accuracy.',
    role: 'Student developer — built the image-to-text extraction pipeline focusing on exact character fidelity and filtering so dots appear only for genuine shapes.',
    stack: ['Python', 'Flask', 'OCR', 'React'],
    features: [
      'Exact character extraction tuned to minimize noise-induced punctuation',
      'Shape-aware dot filtering keeping dots only for real geometric shapes',
      'Clean copy-ready text output for quick document digitization',
      'Simple upload-to-extract interface minimizing user steps',
    ],
    result:
      'Produces cleaner transcriptions on real-world photos and scans where ordinary OCR introduces stray dots.',
  },
  {
    id: 'skillkollab',
    index: '07',
    title: 'SkillKollab',
    shortLine: 'Pan-India hackathon team connector.',
    bullets: ['Cross-campus matching', 'AI layer planned', 'Live code editor planned'],
    subtitle: 'College project connecting students across India for hackathon teams, AI + live coding editor planned',
    category: 'College Projects',
    engagement: 'College Project',
    timelineLabel: 'Active Roadmap',
    visualType: 'diagram',
    diagramKey: 'skillkollab',
    problem:
      'Engineering students across India often struggle to find reliable, skill-matched teammates beyond their immediate campus circle for hackathons.',
    role: 'Student creator — designed the team-connection concept and roadmap adding AI-assisted matching and collaborative live coding.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Express'],
    features: [
      'Cross-campus student discovery focused on complementary hackathon skills',
      'Structured team-formation workflow to reduce drop-offs',
      'Planned AI integration for idea refinement and teammate matching',
      'Planned real-time collaborative coding editor for sprint sessions',
    ],
    result:
      'Establishes a clear foundation aimed at connecting student builders across India in one shared workspace.',
    liveUrl: 'https://skillkollab1.vercel.app/',
    liveLabel: 'Live Demo',
  },
  {
    id: 'family-safety',
    index: '08',
    title: 'Family Safety',
    shortLine: 'Guardian circle & safety features.',
    bullets: ['One-tap emergency UX', 'Trusted family circle', 'Mobile-first design'],
    subtitle: 'College project focused on calm, rapid family coordination and safety check-in flows',
    category: 'College Projects',
    engagement: 'College Project',
    timelineLabel: 'Mobile-First',
    visualType: 'diagram',
    diagramKey: 'family-safety',
    problem:
      'During commutes, travel, or urgent situations, families need simple safety check-ins without navigating cluttered messaging apps.',
    role: 'Student developer & designer — scoped core guardian workflows, alert states, and responsive mobile-first screens.',
    stack: ['React', 'Tailwind', 'Firebase', 'Node.js'],
    features: [
      'Simple, high-contrast safety check-in and quick emergency flows',
      'Family circle organization keeping trusted guardians one tap away',
      'Calm, uncluttered mobile UX engineered for quick readability',
      'Cloud-backed structure ready for real-time alert notifications',
    ],
    result:
      'Demonstrates human-centered mobile UI design around everyday family safety scenarios.',
    liveUrl: 'https://family-safety-topaz.vercel.app/',
    liveLabel: 'Live Demo',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Scope',
    tag: 'Day 1–2',
    bullets: ['Goals & features', 'Clear timeline'],
  },
  {
    index: '02',
    title: 'Design',
    tag: 'Day 3–5',
    bullets: ['UX flow', 'DB & API plan'],
  },
  {
    index: '03',
    title: 'Build',
    tag: 'Sprints',
    bullets: ['Clean code', 'Staging previews'],
  },
  {
    index: '04',
    title: 'Launch',
    tag: 'Ship',
    bullets: ['SEO & deploy', 'Support'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend',
    skills: ['React', 'TypeScript', 'JavaScript', 'Tailwind', 'Vite'],
  },
  {
    title: 'Backend',
    skills: ['Node', 'Express', 'Python', 'FastAPI', 'Flask', 'Java', 'C', 'REST APIs', 'JWT'],
  },
  {
    title: 'Databases',
    skills: ['SQL', 'PostgreSQL', 'MongoDB', 'MySQL', 'Firebase', 'Supabase'],
  },
  {
    title: 'Automation & Cloud',
    skills: ['n8n', 'Vercel', 'Railway', 'Git/GitHub', 'Cloudinary', 'Razorpay'],
  },
];

export const INTERESTS = [
  'Full-Stack',
  'Real Client Products',
  'Automations',
  'New Technologies',
];
