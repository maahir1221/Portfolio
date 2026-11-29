export interface CredentialImageAsset {
  /** Public URL path relative to `public/` (URI-encoded if spaces exist) */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Exact aspect ratio matching natural dimensions (e.g. '3300 / 2550' or '1 / 1') */
  aspectRatio: string;
}

export interface CredentialRecord {
  id: string;
  indexLabel: string;
  title: string;
  issuer: string;
  date: string;
  duration?: string;
  category: string;
  skills: readonly string[];
  description: string;
  certificateId?: string;
  image: CredentialImageAsset;
  /** Original full-resolution asset URL */
  documentUrl: string;
  /** External verification URL if explicitly supplied */
  credentialUrl?: string | null;
}

export interface CredentialAtelierContent {
  eyebrow: string;
  titleLeading: string;
  titleAccent: string;
  subtitle: string;
  archiveEyebrow: string;
  archiveTitle: string;
  archiveSubtitle: string;
  items: readonly CredentialRecord[];
}

/**
 * Curated exhibition dataset backed exclusively by the six authentic
 * certificate documents inside `public/images/certificates/`.
 * Zero placeholder records or fabricated metadata.
 */
export const CREDENTIAL_ATELIER_DATA: CredentialAtelierContent = {
  eyebrow: '04 / CREDENTIAL ATELIER',
  titleLeading: 'The Record of',
  titleAccent: 'Curiosity.',
  subtitle:
    'Selected credentials and course completions documenting my foundation across AI, systems programming, electronics, and technical leadership.',
  archiveEyebrow: 'EXHIBITION CATALOGUE',
  archiveTitle: 'Archive Ledger',
  archiveSubtitle:
    'Browse all six records, inspect certificate credentials, or focus any plate inside the spatial exhibition.',
  items: [
    {
      id: 'ai-foundations-thinking-machines',
      indexLabel: '01',
      title: 'Artificial Intelligence Foundations: Thinking Machines',
      issuer: 'LinkedIn Learning',
      date: 'Nov 05, 2026',
      duration: '1h 36m',
      category: 'AI & Machine Learning',
      skills: [
        'Machine Learning',
        'Artificial Intelligence (AI)',
        'AI Foundations',
      ],
      description:
        'Explores core machine learning paradigms, thinking-machine architectures, and applied artificial intelligence foundations.',
      certificateId: '38a94ef2af8428565d5973e38496c9c410692d6db3ffff0159befb309d0b4380',
      image: {
        src: '/images/certificates/Fundamental%20of%20AI%20certification.png',
        alt: 'LinkedIn Learning certificate for Artificial Intelligence Foundations: Thinking Machines awarded to Maahir Bhavsar',
        width: 3300,
        height: 2550,
        aspectRatio: '3300 / 2550',
      },
      documentUrl: '/images/certificates/Fundamental%20of%20AI%20certification.png',
      credentialUrl: null,
    },
    {
      id: 'jio-ai-foundation-course',
      indexLabel: '02',
      title: 'AI Foundation Course — AI Classroom',
      issuer: 'Jio Institute · Powered by JioPC',
      date: 'Verified Credential Badge',
      category: 'AI Foundations',
      skills: ['Artificial Intelligence', 'Foundational AI Literacy'],
      description:
        'Course completion badge designed by Jio Institute under the AI Classroom programme powered by JioPC.',
      certificateId: '0pfRH0QZmv23',
      image: {
        src: '/images/certificates/Jio%20Course%20Badge.png',
        alt: 'Jio Institute AI Classroom AI Foundation Course completion badge awarded to Maahir',
        width: 1066,
        height: 1066,
        aspectRatio: '1066 / 1066',
      },
      documentUrl: '/images/certificates/Jio%20Course%20Badge.png',
      credentialUrl: null,
    },
    {
      id: 'complete-guide-c-programming',
      indexLabel: '03',
      title: 'Complete Guide to C Programming Foundations',
      issuer: 'LinkedIn Learning',
      date: 'Nov 04, 2026',
      duration: '5h 52m',
      category: 'Systems & Core Languages',
      skills: ['C (Programming Language)', 'Programming Foundations'],
      description:
        'Comprehensive study of C memory logic, structured control flow, functions, and procedural systems fundamentals.',
      certificateId: 'e40526ce64062ee4bc6895ce1f8680fea95fba07fa2479bcd312349a002105ab',
      image: {
        src: '/images/certificates/C%20program%20certification.png',
        alt: 'LinkedIn Learning certificate for Complete Guide to C Programming Foundations awarded to Maahir Bhavsar',
        width: 3300,
        height: 2550,
        aspectRatio: '3300 / 2550',
      },
      documentUrl: '/images/certificates/C%20program%20certification.png',
      credentialUrl: null,
    },
    {
      id: 'vedam-intro-programming-codesprint',
      indexLabel: '04',
      title: 'Introduction to Programming — CodeSprint',
      issuer: 'Vedam School of Technology',
      date: 'Certificate of Completion',
      category: 'Programming Craft',
      skills: ['Programming Fundamentals', 'Problem Solving'],
      description:
        'Awarded for completing the CodeSprint Introduction to Programming programme led by Vedam School of Technology.',
      image: {
        src: '/images/certificates/Introduction%20to%20Programming.png',
        alt: 'Vedam School of Technology CodeSprint Certificate of Completion for Introduction to Programming awarded to Maahir Bhavsar',
        width: 1100,
        height: 800,
        aspectRatio: '1100 / 800',
      },
      documentUrl: '/images/certificates/Introduction%20to%20Programming.png',
      credentialUrl: null,
    },
    {
      id: 'electronics-foundations-fundamentals',
      indexLabel: '05',
      title: 'Electronics Foundations: Fundamentals',
      issuer: 'LinkedIn Learning',
      date: 'Nov 29, 2026',
      duration: '1h 17m',
      category: 'Hardware & Electronics',
      skills: ['Electronics'],
      description:
        'Covers core electrical principles, circuit behaviour, components, and foundational hardware electronics concepts.',
      certificateId: '2dc2a84848ae8b6a60b399b4e2a3e6bf29f667b93a151ade673a03f317ef8a0c',
      image: {
        src: '/images/certificates/Electricals%20and%20Electronics%20Certification.png',
        alt: 'LinkedIn Learning certificate for Electronics Foundations: Fundamentals awarded to Maahir Bhavsar',
        width: 3300,
        height: 2550,
        aspectRatio: '3300 / 2550',
      },
      documentUrl: '/images/certificates/Electricals%20and%20Electronics%20Certification.png',
      credentialUrl: null,
    },
    {
      id: 'leadership-through-feedback',
      indexLabel: '06',
      title: 'Leadership through Feedback',
      issuer: 'LinkedIn Learning',
      date: 'Nov 05, 2026',
      duration: '1h 21m',
      category: 'Collaboration & Craft',
      skills: ['Constructive Feedback'],
      description:
        'Focuses on delivering thoughtful, structured, and constructive feedback across collaborative engineering teams.',
      certificateId: 'cc66c6d4d609197a4e7eddd211f8c13f6672772472bb5434df7c74b43c28b450',
      image: {
        src: '/images/certificates/Leadership%20Certification.png',
        alt: 'LinkedIn Learning certificate for Leadership through Feedback awarded to Maahir Bhavsar',
        width: 3300,
        height: 2550,
        aspectRatio: '3300 / 2550',
      },
      documentUrl: '/images/certificates/Leadership%20Certification.png',
      credentialUrl: null,
    },
  ],
};
