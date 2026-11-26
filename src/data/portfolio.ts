export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface SocialLinkItem {
  id: 'email' | 'linkedin' | 'github' | 'resume';
  label: string;
  href: string | null;
  setupHint: string;
}

export interface ProjectShowcaseItem {
  id: string;
  number: string;
  title: string;
  fullTitle?: string;
  category: string;
  status?: string;
  achievement?: string;
  description: string;
  highlights?: readonly string[];
  technologies?: readonly string[];
  layout: 'media-right' | 'media-left';
  coverVariant: 'surakshit' | 'cybertrace' | 'campusbus';
  coverEyebrow: string;
  coverCaption: string;
  image?: {
    src: string;
    alt: string;
  } | null;
  action?: {
    label: string;
    href: string;
  } | null;
}

export const PORTFOLIO_CONFIG = {
  brand: {
    name: 'MAAHIR BHAVSAR',
    firstName: 'MAAHIR',
    lastName: 'BHAVSAR',
    monogramText: 'M',
    roleTitle: 'Maahir Bhavsar | Software Developer & AI/ML Enthusiast',
    description:
      'Software Developer & AI/ML Enthusiast based in Ahmedabad, India — building meaningful digital experiences.',
  },
  navigation: [
    { label: 'Work', href: '#work', id: 'work' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Process', href: '#process', id: 'process' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Toolkit', href: '#toolkit', id: 'toolkit' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ] satisfies NavItem[],
  hero: {
    availability: 'Building meaningful digital experiences',
    location: 'Ahmedabad, India',
    headlineLeading: 'Software Developer &',
    headlineAccent: 'AI/ML',
    headlineTrailing: 'Enthusiast',
    backgroundOutlineText: 'SOFTWARE DEVELOPER',
    primaryCta: {
      label: 'SEE MY WORK',
      href: '#work',
    },
    secondaryCta: {
      label: 'RÉSUMÉ',
      href: null as string | null,
      setupHint: 'Add your résumé PDF path (e.g. /resume/Maahir-Bhavsar-Resume.pdf) in src/data/portfolio.ts',
    },
    portrait: {
      /**
       * Single asset reference for easy portrait replacement.
       * Cutout generated from public/images/maahir-portrait.png with grey backdrop removed.
       */
      src: '/images/maahir-portrait-cutout.png',
      fallbackSrc: '/images/maahir-portrait.png',
      alt: 'Maahir Bhavsar, Software Developer and AI/ML Enthusiast',
    },
  },
  socials: [
    {
      id: 'email',
      label: 'Email',
      href: null,
      setupHint: 'Configure mailto: link in src/data/portfolio.ts',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: null,
      setupHint: 'Configure LinkedIn profile URL in src/data/portfolio.ts',
    },
    {
      id: 'github',
      label: 'GitHub',
      href: null,
      setupHint: 'Configure GitHub profile URL in src/data/portfolio.ts',
    },
    {
      id: 'resume',
      label: 'Résumé',
      href: null,
      setupHint: 'Configure résumé PDF URL in src/data/portfolio.ts',
    },
  ] satisfies SocialLinkItem[],
  selectedWork: {
    eyebrow: '01 / SELECTED WORK',
    heading: 'Engineering intelligent systems & crafted interfaces.',
    description:
      'A selection of projects exploring software engineering, intelligent systems and thoughtful digital experiences.',
    projects: [
      {
        id: 'surakshit',
        number: '01',
        title: 'SURAKSHIT',
        fullTitle: 'Surakshit — Intelligent Disaster Management System',
        category: 'AI/ML & Geospatial Platform',
        status: 'Working integrated prototype',
        achievement: 'Smart India Hackathon 2026 — Internal Round Cleared',
        description:
          'An intelligent disaster management system combining machine learning and geospatial analysis to identify hazard-prone areas and support safer relocation planning.',
        technologies: [
          'React.js',
          'Vite',
          'JavaScript',
          'Tailwind CSS',
          'Leaflet',
          'Python',
          'FastAPI',
          'Pandas',
          'Scikit-learn',
        ],
        layout: 'media-right',
        coverVariant: 'surakshit',
        coverEyebrow: 'Geospatial ML Prototype',
        coverCaption: 'Hazard identification, flood prediction & safer relocation',
        image: null,
        action: null,
      },
      {
        id: 'cybertrace',
        number: '02',
        title: 'CYBERTRACE',
        category: 'Cybersecurity / Web Development',
        description:
          'A cybersecurity-focused web experience with a carefully structured and engaging digital interface.',
        layout: 'media-left',
        coverVariant: 'cybertrace',
        coverEyebrow: 'Cybersecurity Interface',
        coverCaption: 'Structured digital interface for cybersecurity',
        image: null,
        action: null,
      },
      {
        id: 'campusbus',
        number: '03',
        title: 'CampusBus',
        category: 'Software Development',
        status: 'In Development',
        description:
          'A developing project exploring a better digital experience for campus transportation and student commuting.',
        layout: 'media-right',
        coverVariant: 'campusbus',
        coverEyebrow: 'Transit Experience',
        coverCaption: 'Campus transportation & student commuting',
        image: null,
        action: null,
      },
    ] satisfies ProjectShowcaseItem[],
  },
} as const;
