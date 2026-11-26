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
} as const;
