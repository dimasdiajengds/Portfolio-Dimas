export const PROFILE = {
  fullName: 'Dimas Di Ajeng Duwi Saputra',
  shortName: 'DIMAS SAPUTRA',
  brandMark: 'D!',
  location: 'Indonesia',
  hero: {
    staticPrefix: 'Engineering',
    typingPhrases: [
      'clean digital systems with purpose.',
      'fast interfaces that feel physical.',
      'practical AI for everyday workflows.',
      'web, mobile & desktop solutions.',
      'reliable web & cloud architectures.',
    ],
    primaryCta: {
      label: 'Explore Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Get in Touch',
      href: '#contact',
    },
  },
  navLinks: [
    { label: 'Project', href: '#projects', id: 'projects' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],
  headerSocials: [
    { id: 'linkedin', name: 'LinkedIn', href: 'https://www.linkedin.com/in/dimas-di-ajeng-duwi-saputra' },
    { id: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/dimassaputra_dj' },
    { id: 'tiktok', name: 'TikTok', href: 'https://www.tiktok.com/@lifelikeatheresnotomorrw' },
  ],
  about: {
    headline: "Hi, I'm\nDimas Saputra.",
    subheadline:
      'AI Engineer, Software Engineer, Cloud Engineer, Full-Stack Dev, Systems / Solutions Architect, Product Engineer.',
    rightHeadline:
      'I build complete Digital Systems bridging interactive interfaces, scalable Cloud architectures, and practical AI integrations.',
    rightHeadlineBold: ['digital systems', 'cloud', 'AI'],
    portraitSrc: '/assets/profile/dimas.webp',
    experiences: [
      {
        period: '2022 Feb - 2022 Jul',
        role: 'Data Entry & Database Admin',
        org: 'Partai Ummat',
        summary:
          'Managed document data entry and SIPOL web database uploads, verifying records to eliminate errors and duplicates while performing regular security backups and preparing summary reports.',
      },
      {
        period: '2024 Feb - 2024 Aug',
        role: 'Cloud Computing Cohort',
        org: 'Bangkit Academy 2024 By Google, GoTo, Tokopedia, Traveloka - Cloud Computing',
        summary:
          'Deployed scalable JavaScript and Python backends using Compute Engine, Cloud Run, App Engine, Cloud SQL, Cloud Storage, Docker, and IAM to deliver reliable capstone APIs, and completed Bangkit Academy on time.',
      },
      {
        period: '2024 Sep - 2024 Dec',
        role: 'Systems Solutions Architect & Cloud Engineer',
        org: 'PT Solutif Tiga Selaras',
        summary:
          'Configured Genesys Cloud routing workflows, CRM API integrations, IVR scripts, and chatbots for Skynet to reduce wait times, track KPIs, and uphold strict security standards.',
      },
      {
        period: '2021 Aug - 2025 Aug',
        role: 'Informatics Engineering Graduate',
        org: 'Universitas Indraprasta PGRI',
        summary:
          'Graduated in Informatics Engineering, mastering structured system development, project leadership, Git, Linux servers, databases, and monitoring tools to deliver reliable IT solutions.',
      },
      {
        period: '2026 Aug - Present',
        role: 'Full-Stack Dev & DevOps',
        org: 'Digital Channel - PT. XLSMART Telecom Sejahtera Tbk. Batch 1 Maganghub',
        summary:
          'Developed GRACE end-to-end by migrating its UI and tech stack, designing a modern, interactive interface, building the supporting backend system, implementing custom features requested by the team, and managing internal server deployment and monitoring.',
      },
    ],
    capabilities: [
      {
        category: 'Frontend & Interface',
        items: [
          'Next.js',
          'React / React.js',
          'TypeScript',
          'Tailwind CSS',
          'Vite',
          'Kotlin (Android)',
          'Streamlit',
          'Desktop UI & Jasper',
        ],
      },
      {
        category: 'Backend & Systems',
        items: [
          'Node.js',
          'Python & FastAPI',
          'Go (Go Language)',
          'Java & OOP Architecture',
          'REST APIs & Webhooks',
          'PostgreSQL & MySQL',
          'Prisma ORM',
          'Firebase',
        ],
      },
      {
        category: 'Cloud & Intelligent Tools',
        items: [
          'Google Cloud (Run, App Engine)',
          'Cloud SQL & Cloud Storage',
          'Genesys Cloud CX (IVR & Routing)',
          'Docker',
          'Caddy, Linux OS & Ubuntu',
          'GitLab',
          'Gemini, Groq & Llama LLM',
          'NLP / LLM API & LightGBM',
        ],
      },
    ],
  },
  contact: {
    headline: "Let's build something thoughtful together.",
    subtext:
      'Open for full-time roles, product collaborations, and custom builds across web, mobile, systems, and cloud bringing clean architecture and scalable engineering to your next big idea.',
    email: 'dimasdduwisaputra@gmail.com',
    linktree: 'https://linktr.ee/Dimasdduwisaputra',
    socials: [
      { id: 'linkedin', name: 'LinkedIn', href: 'https://www.linkedin.com/in/dimas-di-ajeng-duwi-saputra' },
      { id: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/dimassaputra_dj' },
    ],
  },
} as const;
