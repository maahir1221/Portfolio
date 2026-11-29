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
  id: 'surakshit' | 'cybertrace' | 'campusbus';
  href: string;
  number: string;
  title: string;
  subtitle: string;
  fullTitle?: string;
  category: string;
  status?: string;
  achievement?: string;
  description: string;
  overview: string;
  scopeNotes: readonly string[];
  technologies?: readonly string[];
  coverVariant: 'surakshit' | 'cybertrace' | 'campusbus';
  coverEyebrow: string;
  coverCaption: string;
  image?: {
    src: string;
    alt: string;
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
      href: '/files/Maahir-Bhavsar-Resume.pdf' as string | null,
      setupHint: 'Add your résumé PDF path (e.g. /files/Maahir-Bhavsar-Resume.pdf) in src/data/portfolio.ts',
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
      href: 'mailto:maahirbhavsar@gmail.com',
      setupHint: 'Configure mailto: link in src/data/portfolio.ts',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/maahirb/',
      setupHint: 'Configure LinkedIn profile URL in src/data/portfolio.ts',
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/maahir1221',
      setupHint: 'Configure GitHub profile URL in src/data/portfolio.ts',
    },
    {
      id: 'resume',
      label: 'Résumé',
      href: '/files/Maahir-Bhavsar-Resume.pdf',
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
        href: '/work/surakshit',
        number: '01',
        title: 'SURAKSHIT',
        subtitle: 'Intelligent Disaster Management System',
        fullTitle: 'Surakshit — Intelligent Disaster Management System',
        category: 'AI / ML · Geospatial · Full Stack',
        status: 'Working integrated prototype',
        achievement: 'Smart India Hackathon 2026 — Internal Round Cleared',
        description:
          'An intelligent disaster management system combining machine learning and geospatial analysis to identify hazard-prone areas and support safer relocation planning.',
        overview:
          'SURAKSHIT brings together geospatial mapping and machine-learning risk modelling inside a unified full-stack prototype designed to evaluate flood- and hazard-prone zones and assist in safer relocation decisions.',
        scopeNotes: [
          'Geospatial hazard visualization built with React.js, Leaflet, and Tailwind CSS',
          'Python & FastAPI backend service processing environmental features via Pandas and Scikit-learn',
          'Working integrated prototype developed for Smart India Hackathon 2026 (Internal Round Cleared)',
        ],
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
        coverVariant: 'surakshit',
        coverEyebrow: 'Geospatial ML Prototype',
        coverCaption: 'Hazard identification & safer relocation planning',
        image: null,
      },
      {
        id: 'cybertrace',
        href: '/work/cybertrace',
        number: '02',
        title: 'CYBERTRACE',
        subtitle: 'Cybersecurity Web Experience',
        category: 'Web Development · Cybersecurity',
        description:
          'A cybersecurity-focused web experience with a carefully structured and engaging digital interface.',
        overview:
          'CYBERTRACE explores clarity, hierarchy, and visual restraint for a cybersecurity web presence, pairing structured information architecture with an intentionally composed digital interface.',
        scopeNotes: [
          'Focused editorial structure tailored for cybersecurity communication',
          'Clean dark slate contrast and disciplined visual hierarchy',
        ],
        coverVariant: 'cybertrace',
        coverEyebrow: 'Cybersecurity Web Interface',
        coverCaption: 'Structured digital experience for cybersecurity',
        image: null,
      },
      {
        id: 'campusbus',
        href: '/work/campusbus',
        number: '03',
        title: 'CAMPUSBUS',
        subtitle: 'Campus Transportation Concept',
        category: 'Concept · Development',
        status: 'Project in Development',
        description:
          'A developing project exploring a better digital experience for campus transportation and student commuting.',
        overview:
          'CAMPUSBUS is an ongoing concept and software development effort focused on improving everyday clarity and usability around campus bus routes and student commuting.',
        scopeNotes: [
          'Early-stage concept and active exploration in campus transit usability',
          'Focused on commuter clarity without unnecessary interface clutter',
        ],
        coverVariant: 'campusbus',
        coverEyebrow: 'Campus Transit Concept',
        coverCaption: 'Active development — student commuting exploration',
        image: null,
      },
    ] satisfies ProjectShowcaseItem[],
  },
  about: {
    eyebrow: '02 / ABOUT',
    chapters: [
      {
        id: 'chapter-curiosity',
        number: '01',
        label: 'Curiosity',
        headline: 'What makes us curious?',
        narrative:
          'It started with curiosity — an interest in new technology and the desire to understand how things work. I was fascinated by what people could create with code, and that curiosity gradually became something I wanted to explore myself.',
      },
      {
        id: 'chapter-inspiration',
        number: '02',
        label: 'Inspiration',
        headline: 'I saw it. I imagined it. I wanted to build it.',
        narrative:
          'Seeing beautifully designed websites and digital experiences on social media made me wonder how they were created. I started exploring the world behind those interfaces — the design decisions, the interactions, and the code that brought them to life.',
      },
      {
        id: 'chapter-discovery',
        number: '03',
        label: 'Discovery',
        headline: 'Beyond the interface. Into intelligence.',
        narrative:
          'Over time, my curiosity expanded beyond how things look and feel. I became increasingly interested in how technology can learn, interpret information, and solve meaningful problems. That led me towards Python, machine learning, and intelligent systems.',
      },
      {
        id: 'chapter-creation',
        number: '04',
        label: 'Creation',
        headline: 'Ideas into experiments. Experiments into reality.',
        narrative:
          'Learning became more meaningful when I started turning ideas into working projects. Through experimentation, development, and collaboration, I began exploring how software, design, and intelligent systems could come together.',
      },
      {
        id: 'chapter-aspiration',
        number: '05',
        label: 'Aspiration',
        headline: 'What can we build next?',
        narrative:
          "I'm still learning, experimenting, and discovering new possibilities. My goal is to grow into an AI/ML Engineer — someone who brings together strong software engineering foundations and intelligent systems to create technology that is genuinely useful.",
        closingStatement: 'Still curious. Always building.',
        cta: {
          label: 'Get in touch',
          href: '#contact',
        },
      },
    ],
  },
  toolkit: {
    eyebrow: '03 / TOOLKIT',
    headlineLeading: 'The tools',
    headlineMiddle: 'behind the',
    headlineAccent: 'thinking.',
    description:
      'Languages, machine-learning frameworks, and interface craft brought together in practice.',
    aiMlCluster: {
      number: '01',
      eyebrow: '01 / CORE COLLECTION',
      title: 'AI & Machine Learning',
      subtitle: 'Foundations for data-driven and intelligent systems.',
      items: [
        {
          id: 'python',
          name: 'Python',
          role: 'Primary language',
          monogram: 'Py',
          tier: 'anchor',
          description:
            'Primary language used across my programming, data analysis and AI/ML learning and project work.',
        },
        {
          id: 'numpy',
          name: 'NumPy',
          role: 'Numerical computing',
          monogram: 'Np',
          tier: 'secondary',
          description:
            'Numerical computing and foundational data manipulation for working with structured data and ML workflows.',
        },
        {
          id: 'pandas',
          name: 'Pandas',
          role: 'Data analysis',
          monogram: 'Pd',
          tier: 'secondary',
          description: 'Data manipulation, preprocessing and exploratory analysis.',
        },
        {
          id: 'scikit-learn',
          name: 'Scikit-learn',
          role: 'Model training',
          monogram: 'Sk',
          tier: 'balanced',
          description: 'Machine learning experimentation, model training and evaluation.',
        },
        {
          id: 'machine-learning',
          name: 'Machine Learning',
          role: 'Domain focus',
          monogram: 'ML',
          tier: 'concept',
          description:
            'Exploring predictive modelling, data-driven systems and practical ML applications.',
        },
        {
          id: 'artificial-intelligence',
          name: 'Artificial Intelligence',
          role: 'Core direction',
          monogram: 'AI',
          tier: 'concept',
          description:
            'Developing an understanding of intelligent systems and their practical applications.',
        },
      ],
    },
    softwareCluster: {
      number: '02',
      eyebrow: '02 / SOFTWARE & ARCHITECTURE',
      title: 'Building the web.',
      subtitle: 'Languages, frameworks and the architecture behind the experiences I build.',
      items: [
        {
          id: 'react',
          name: 'React',
          category: 'UI Architecture',
          monogram: 'Re',
          tier: 'anchor',
          description: 'Component-driven interface development.',
        },
        {
          id: 'typescript',
          name: 'TypeScript',
          category: 'Typed Development',
          monogram: 'Ts',
          tier: 'structural',
          description: 'Building structured and type-safe frontend applications.',
        },
        {
          id: 'nextjs',
          name: 'Next.js',
          category: 'Web Framework',
          monogram: 'Nx',
          tier: 'structural',
          description: 'Building modern full-stack web experiences.',
        },
        {
          id: 'javascript',
          name: 'JavaScript',
          category: 'Core Language',
          monogram: 'Js',
          tier: 'secondary',
          description: 'Interactive web experiences and application logic.',
        },
        {
          id: 'tailwind',
          name: 'Tailwind CSS',
          category: 'Styling System',
          monogram: 'Tw',
          tier: 'supporting',
          description: 'Utility-driven styling and responsive UI development.',
        },
        {
          id: 'fastapi',
          name: 'FastAPI',
          category: 'Backend',
          monogram: 'Fa',
          tier: 'backend',
          description: 'Developing Python APIs and backend services.',
        },
        {
          id: 'git-github',
          name: 'Git & GitHub',
          category: 'Version Control',
          monogram: 'Git',
          tier: 'infrastructure',
          description: 'Source management, version control and collaborative development workflows.',
        },
      ],
    },
    studioCluster: {
      number: '03',
      eyebrow: '03 / INTERFACES & MOTION',
      title: 'Creative Studio',
      subtitle:
        'Interface design, visual exploration and motion that bring digital experiences to life.',
      items: [
        {
          id: 'figma',
          name: 'Figma',
          category: 'Interface Design Tool',
          monogram: 'Fg',
          tier: 'anchor',
          description:
            'Component systems, interface layouts and interactive design prototyping.',
        },
        {
          id: 'ui-ux-design',
          name: 'UI/UX Design',
          category: 'Design Discipline',
          monogram: 'UX',
          tier: 'discipline',
          description:
            'Shaping clear visual hierarchy, usability and thoughtful user flows.',
        },
        {
          id: 'motion-design',
          name: 'Motion Design',
          category: 'Animation & Motion',
          monogram: 'Mn',
          tier: 'kinetic',
          description:
            'Expressive timing, spatial transitions and restrained interaction feedback.',
        },
        {
          id: 'canva',
          name: 'Canva',
          category: 'Visual Design Tool',
          monogram: 'Cv',
          tier: 'supporting',
          description:
            'Rapid visual exploration, editorial compositions and presentation graphics.',
        },
        {
          id: 'blender',
          name: 'Blender',
          category: '3D Creative Tool',
          monogram: 'Bl',
          tier: 'dimensional',
          description:
            'Spatial form exploration, lighting studies and lightweight 3D visuals.',
        },
      ],
    },
  },
} as const;
