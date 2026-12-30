export type ProjectId =
  | 'sebatik'
  | 'skynet'
  | 'psychobot'
  | 'javaskripsi'
  | 'esc'
  | 'loghub'
  | 'grace';

export interface ProjectMockupSlide {
  id: string;
  label: string;
  caption: string;
  /** Optional 16:9 mockup image path (e.g. '/assets/mockups/grace-02.webp') */
  imageSrc?: string;
  /** Optional CSS object-position focal point for panoramic crop framing */
  objectPosition?: string;
  /** Optional image sizing mode (defaults to 'cover'; use 'contain' for full-panoramic graphics) */
  fit?: 'cover' | 'contain';
  /** Optional slide background color (e.g. '#FFFFFF' for white studio sheets) */
  bgColor?: string;
}

export interface ProjectItem {
  id: ProjectId;
  code: string;
  title: string;
  subtitle: string;
  year: number;
  timelineYear: number;
  theme: string;
  role: string;
  edgeColor: string;
  frontImage: string;
  backCell: readonly [col: number, row: number];
  /** Optional per-project audio track URL (e.g. '/assets/audio/grace.mp3') for the Section 3 turntable */
  audioSrc?: string;
  /** Up to 2 widescreen (16:9) mockup showcase slides displayed beneath the project details */
  mockups: readonly ProjectMockupSlide[];
  synopsis: string;
  whatIDo: string;
  techStack: string[];
  /** Optional primary direct link label (e.g. 'VIEW PROJECT' or 'LIVE DEMO') */
  demoLabel?: string;
  /** Optional primary direct link URL (leave empty '' or remove to hide) */
  demoUrl?: string;
  /** Optional secondary direct link label (e.g. 'SOURCE / CASE NOTES' or 'GITHUB REPO') */
  repoLabel?: string;
  /** Optional secondary direct link URL (leave empty '' or remove to hide) */
  repoUrl?: string;
  /** Optional non-clickable label shown when links cannot be shared (e.g. 'Internal Project') */
  accessNote?: string;
}

export const VINYL_BACKS_SHEET = '/assets/vinyl/vinyl-backs-sheet.webp';

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'sebatik',
    code: 'D! / 01',
    title: 'SEBATIK',
    subtitle: 'RUMAH BATIK DIGITAL PLATFORM FOR SALES',
    year: 2024,
    timelineYear: 2024.2,
    theme: 'Mobile Android APP',
    role: 'Backend Engineer & Cloud Architect',
    edgeColor: '#1D140B',
    frontImage: '/assets/vinyl/sebatik.webp',
    backCell: [0, 0],
    audioSrc: '/assets/audio/sebatik.mp3',
    mockups: [
      {
        id: 'sebatik-1',
        label: 'MOBILE STOREFRONT & CATALOG',
        caption: '16:9 mockup slot 01 — Batik mobile catalog & regional discovery screens.',
        imageSrc: '/assets/mockups/sebatik-01.webp',
        fit: 'contain',
        bgColor: '#EEF0F1',
      },
      {
        id: 'sebatik-2',
        label: 'ORDER FLOW & SALES DASHBOARD',
        caption: '16:9 mockup slot 02 — Rumah Batik sales flow & product detail preview.',
        imageSrc: '/assets/mockups/sebatik-02.webp',
        objectPosition: '50% 32%',
      },
    ],
    synopsis:
      'Sebatik is an Android mobile app that identifies Indonesian batik motifs from photos, explains regional patterns and heritage, displays available stock, and directs users straight to sales.',
    whatIDo:
      'I handled the backend by building a prediction API to serve the Machine Learning model directly to the mobile app. I also developed database API endpoints to fetch and display stored batik catalog data, and designed the cloud compute architecture on Google Cloud Platform (GCP).',
    techStack: ['Kotlin', 'Node.js', 'Cloud Storage', 'REST API', 'Firebase', 'Cloud APP Engine', 'Cloud SQL', 'Cloud Run', 'Google Cloud Platforms'],
    repoLabel: 'SOURCE / Github Repo',
    repoUrl: 'https://github.com/Sebatik/Back-end.git',
  },
  {
    id: 'skynet',
    code: 'D! / 02',
    title: 'SKYNET',
    subtitle: 'GENESYS CLOUD CX INTEGRATION',
    year: 2024,
    timelineYear: 2024.7,
    theme: 'Cloud & Cloud Architect',
    role: 'Cloud Engineer for CX Solution',
    edgeColor: '#0A1622',
    frontImage: '/assets/vinyl/skynet.webp',
    backCell: [1, 0],
    audioSrc: '/assets/audio/skynet.mp3',
    mockups: [
      {
        id: 'skynet-1',
        label: 'GENESYS CLOUD CX ROUTING FLOW',
        caption: '16:9 mockup slot 01 — Omnichannel call routing & architect flow overview.',
        imageSrc: '/assets/mockups/skynet-01.webp',
        fit: 'contain',
        bgColor: '#EEF0F1',
      },
      {
        id: 'skynet-2',
        label: 'TELEMETRY & AGENT WORKSPACE',
        caption: '16:9 mockup slot 02 — Real-time queue metrics & cloud integration diagram.',
        imageSrc: '/assets/mockups/skynet-02.webp',
        objectPosition: '50% 50%',
      },
    ],
    synopsis:
      'SKYNET is a customer experience solution built on Genesys Cloud that connects customers directly with CS agents. It enables full CRUD management for customer profiles, payment records, activity logs, and more.',
    whatIDo:
      'I designed the core system architecture framework to ensure smooth implementation on the Genesys Cloud platform. I also handled the technical integration between Genesys Cloud and our custom system services, enabling seamless data exchange and real-time workflows.',
    techStack: ['Genesys Cloud CX', 'Node.js', 'REST API', 'Webhooks', 'Cloud IVR', 'Cloud Routing', 'Cloud Storage', 'Linux OS', 'Docker'],
    accessNote: 'Internal Project for SkyNet Solutif Tiga Selaras',

  },
  {
    id: 'psychobot',
    code: 'D! / 03',
    title: 'PSYCHOBOT',
    subtitle: 'AI MENTAL HEALTH COMPANION',
    year: 2025,
    timelineYear: 2025.3,
    theme: 'AI Implementation for detect mental health from sosmed',
    role: 'Web Developer',
    edgeColor: '#151034',
    frontImage: '/assets/vinyl/psychobot.webp',
    backCell: [2, 0],
    audioSrc: '/assets/audio/psychobot.mp3',
    mockups: [
      {
        id: 'psychobot-1',
        label: 'SOCIAL SENTIMENT & AI DETECTION',
        caption: '16:9 mockup slot 01 — Mental health detection flow from social media inputs.',
        imageSrc: '/assets/mockups/psychobot-01.webp',
        fit: 'contain',
        bgColor: '#EEF0F1',
      },
      {
        id: 'psychobot-2',
        label: 'CONVERSATIONAL CHECK-IN UI',
        caption: '16:9 mockup slot 02 — Guided AI dialogue & empathetic prompt interface.',
        imageSrc: '/assets/mockups/psychobot-02.webp',
        objectPosition: '50% 28%',
      },
    ],
    synopsis:
      "Psychobot is a web-based system designed to identify signs of social media addiction by analyzing users' behavioral patterns across the social media apps they actively use, helping raise mental health awareness.",
    whatIDo:
      'I integrated the Gemini LLM into the Psychobot website by implementing a clean, configurable API key placeholder for flexible and secure setup. On the frontend, I also wrote custom design scripts to style the website border lines, giving the interface a polished, structured look.',
    techStack: ['Python', 'NLP / LLM API', 'light GBM', 'Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Gemini LLM', 'Streamlit',],
    accessNote: 'Internal Project',
  },
  {
    id: 'javaskripsi',
    code: 'D! / 04',
    title: 'NATASHA',
    subtitle: 'DESKTOP APP MANAGEMENT SYSTEM for KOST',
    year: 2025,
    timelineYear: 2025.6,
    theme: 'Desktop APP for Money Management and Risk Solution Recommendation',
    role: 'FullStack Developer',
    edgeColor: '#262E2F',
    frontImage: '/assets/vinyl/natasha.webp',
    backCell: [3, 0],
    audioSrc: '/assets/audio/natasha.mp3',
    mockups: [
      {
        id: 'natasha-1',
        label: 'KOST MANAGEMENT DESKTOP VIEW',
        caption: '16:9 mockup slot 01 — Room occupancy & tenant management desktop UI.',
        imageSrc: '/assets/mockups/natasha-01.webp',
        fit: 'contain',
        bgColor: '#EEF0F1',
      },
      {
        id: 'natasha-2',
        label: 'FINANCIAL & BILLING LEDGER',
        caption: '16:9 mockup slot 02 — Automated billing, cashflow tracking & receipts.',
        imageSrc: '/assets/mockups/natasha-02.webp',
        objectPosition: '50% 48%',
      },
    ],
    synopsis:
      "NATASHA is a desktop app for women's boarding houses that manages finances, generates reports, recommends maintenance decisions from cash flow, tracks tenant records, and simplifies monthly transfer notifications.",
    whatIDo:
      'I built the entire application independently from end to end, owning every stage of the product lifecycle. This included system design, UI creation, development, operational management logic, and final deployment to deliver a complete, ready-to-use desktop solution.',
    techStack: ['Java', 'MySQL', 'Desktop UI', 'OOP Architecture', 'Jasper',],
    accessNote: 'Internal Project for Pondok kost Natasha, Depok',
  },
  {
    id: 'esc',
    code: 'D! / 05',
    title: 'ESC',
    subtitle: 'DESKTOP APP FINANCE for EMPLOYEE',
    year: 2025,
    timelineYear: 2025.9,
    theme: 'Desktop APP for Cashier Integration and Finance Integration',
    role: 'Backend Engineer Desktop APP',
    edgeColor: '#F9F9F9',
    frontImage: '/assets/vinyl/esc.webp',
    backCell: [0, 1],
    audioSrc: '/assets/audio/esc.mp3',
    mockups: [
      {
        id: 'esc-1',
        label: 'CASHIER & FINANCE INTEGRATION',
        caption: '16:9 mockup slot 01 — POS cashier sync & employee finance desktop views.',
        imageSrc: '/assets/mockups/esc-01.webp',
        fit: 'contain',
        bgColor: '#EEF0F1',
      },
      {
        id: 'esc-2',
        label: 'DAILY SETTLEMENT & REPORTS',
        caption: '16:9 mockup slot 02 — Automated financial ledger & operational summary.',
        imageSrc: '/assets/mockups/esc-02.webp',
        objectPosition: '50% 48%',
      },
    ],
    synopsis:
      'ESC is a desktop app for Echo Space Coffee Shop that streamlines daily cash flow management, generates monthly financial reports, and supports decision-making to identify the best-performing employee across key criteria.',
    whatIDo:
      'I designed the complete visual experience from initial mockups and styling to interactive animations. I also built key frontend features like PDF report generation and integrated backend API endpoints to power the desktop app with live data.',
    techStack: ['Java', 'MySQL', 'Desktop UI', 'OOP Architecture', 'Jasper',],
    accessNote: 'Internal Project for Echo Space Coffee, Depok',
  },
  {
    id: 'loghub',
    code: 'D! / 06',
    title: 'LogHub',
    subtitle: 'CENTRALIZED LOGBOOK, JOURNAL HUB, REMINDER APP, AND ATTENDANCE',
    year: 2026,
    timelineYear: 2026.5,
    theme: 'Web APP for Maganghub Participant Logbook & Attendance',
    role: 'System Architect & Fullstack Developer',
    edgeColor: '#F6F7F2',
    frontImage: '/assets/vinyl/loghub.webp',
    backCell: [1, 1],
    audioSrc: '/assets/audio/loghub.mp3',
    mockups: [
      {
        id: 'loghub-1',
        label: 'CENTRALIZED LOGBOOK WORKSPACE',
        caption: '16:9 mockup slot 01 — Daily Maganghub logbook & structured journal UI.',
        imageSrc: '/assets/mockups/loghub-01.webp',
        fit: 'contain',
        bgColor: '#EEF0F1',
      },
      {
        id: 'loghub-2',
        label: 'ATTENDANCE & REMINDER SYSTEM',
        caption: '16:9 mockup slot 02 — Daily check-in tracker & automated reminder flow.',
        imageSrc: '/assets/mockups/loghub-02.webp',
        objectPosition: '50% 42%',
      },
    ],
    synopsis:
      'LogHub is an all-in-one web app built for MagangHub interns to streamline daily logbooks, attendance tracking, activity recaps, report generation, schedule calendars, and automated email notifications.',
    whatIDo:
      'I developed the user interface, architected the web deployment setup, and designed the payment system. I also integrated payment features, email alerts, and deployment workflows, while migrating the backend to Golang for stronger performance.',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'Go Language', 'Groq LLM', 'PostgreSQL', 'Caddy', 'Docker'],
    demoLabel: 'VIEW LogHub',
    demoUrl: 'https://loghub.web.id/',
  },
  {
    id: 'grace',
    code: 'D! / 07',
    title: 'GRACE',
    subtitle: 'GRC (Governance Risk and Compliance) TOOLS FOR IT RISK',
    year: 2026,
    timelineYear: 2026.8,
    theme: 'Website to Managing data Internal IT Risk for XLSMART',
    role: 'System Architect, Full-Stack Developer, DevOps',
    edgeColor: '#0B2545',
    frontImage: '/assets/vinyl/grace.webp',
    backCell: [2, 1],
    audioSrc: '/assets/audio/grace.mp3',
    mockups: [
      {
        id: 'grace-1',
        label: 'IT RISK MANAGEMENT DASHBOARD',
        caption: '16:9 mockup slot 01 — Internal IT Risk governance overview for XLSMART.',
        imageSrc: '/assets/mockups/grace-01.webp',
        fit: 'contain',
        bgColor: '#EEF0F1',
      },
      {
        id: 'grace-2',
        label: 'GRC COMPLIANCE & ASSESSMENT',
        caption: '16:9 mockup slot 02 — Risk register matrix & mitigation workflow view.',
        imageSrc: '/assets/mockups/grace-02.webp',
        objectPosition: '50% 45%',
      },
    ],
    synopsis:
      'GRACE is an internal web platform for XLSMART IT Risk team under IT Security. It manages GRC data, monitors Risk and KRI metrics, produces reports and summaries, and uses XLSMART local LLM for AI support.',
    whatIDo:
      'I built interactive UI and dashboards featuring matrix views, Sankey diagrams, and report lists, and integrated backend APIs alongside XLSMART local AI. I also handled internal server deployment, monitored performance, and developed custom features and menus for IT Security.',
    techStack: ['React.js', 'TypeScript', 'Vite', 'FastAPI', 'Python', 'PostgreSQL', 'GitLab', 'Ubuntu', 'Docker', 'Llama LLM'],
    accessNote: 'Internal Project for IT Tech Sec XL SMART',
  },
];

export const INITIAL_PROJECT_INDEX = 6; // Opens on Grace (latest flagship project)
