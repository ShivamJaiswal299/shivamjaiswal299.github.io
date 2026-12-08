export interface ResumeLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'instagram' | 'aws' | 'leetcode' | 'email' | 'twitter';
}

export interface ResumeEntry {
  id: string;
  year: string;
  topicNumber: string;
  topicName: string;
  period: string;
  place: string;
  role: string;
  badgeCode: string;
  screenshot?: string;
  points: string[];
  links?: ResumeLink[];
}

export type WorkCategory = 'PROJECT' | 'CERTIFICATION' | 'INTERNSHIP' | 'ALGORITHMS' | 'OPEN SOURCE' | 'WORK';

export interface WorkItem {
  id: string;
  title: string;
  displayTitle: string;
  category: WorkCategory;
  filterGroup: 'projects' | 'certifications' | 'work-oss';
  dateLabel: string;
  featured: boolean;
  subtitle: string;
  metrics?: string;
  tags: string[];
  screenshot: string;
  screenshotCaption: string;
  gallery?: { src: string; caption: string }[];
  diagramType: 'trafficmind' | 'extension' | 'ailrsa' | 'webapp' | 'dsa' | 'aws' | 'opensource';
  shortDesc: string;
  kicker: string;
  summary: string;
  highlights: string[];
  techNotes?: string[];
  primaryLink?: { label: string; href: string };
  secondaryLink?: { label: string; href: string };
}

export interface FisheyeTechItem {
  id: string;
  label: string;
  shortLabel: string;
  category: string;
  col: number;
  row: number;
}

export interface WoodPillarCard {
  id: string;
  title: string;
  screenshot: string;
  caption: string;
  bullets: string[];
  projectId: string;
}

export interface RecognitionItem {
  id: string;
  gagQuote: string;
  verifiedQuote: string;
  sourceLabel: string;
  badge: string;
  screenshot: string;
  href?: string;
}

export interface ScrollSectionMeta {
  id: string;
  label: string;
  nextLabel: string;
  iconKey:
    | 'torii'
    | 'stack'
    | 'case'
    | 'quotes'
    | 'wood'
    | 'chart'
    | 'ai'
    | 'enso'
    | 'mail';
}

export const SCROLL_SECTIONS: ScrollSectionMeta[] = [
  { id: 'hero', label: 'HOME', nextLabel: 'Tech Stack', iconKey: 'torii' },
  { id: 'tech-stack', label: 'TECH STACK', nextLabel: 'Projects & Work', iconKey: 'stack' },
  { id: 'projects-work', label: 'PROJECTS & WORK', nextLabel: 'Side Projects', iconKey: 'case' },
  { id: 'side-projects', label: 'SIDE PROJECTS', nextLabel: 'Results', iconKey: 'wood' },
  { id: 'results', label: 'RESULTS', nextLabel: 'Ask AI', iconKey: 'chart' },
  { id: 'ask-ai', label: 'ASK AI', nextLabel: 'Explore', iconKey: 'ai' },
  { id: 'explore', label: 'EXPLORE', nextLabel: 'Contact Me', iconKey: 'enso' },
  { id: 'contact-me', label: 'CONTACT ME', nextLabel: 'Back to Home', iconKey: 'mail' },
];

export const PROFILE = {
  name: 'Shivam Jaiswal',
  shortName: 'Shivam',
  greeting: 'Hellooo! I am',
  displayName: 'SHIVAM JAISWAL',
  displayRole: 'AN ASPIRING SOFTWARE & WEB DEVELOPER',
  mobileEyebrow: "B.TECH CSE AT KIET '29 · AWS CLOUD PRACTITIONER · WEB DEV",
  rotatingTraits: [
    'an open source maker.',
    'a C++ DSA solver.',
    'AWS & Infosys certified.',
    'a Pyodide WebAssembly builder.',
    'a systems thinker.',
  ],
  haikuLines: [
    { jp: '知能とコードの融合', en: 'The fusion of intelligence and code' },
    { jp: '未来を創る設計図', en: 'A blueprint crafting the future' },
    { jp: '想いを動かす技術', en: 'Technology that puts vision in motion' },
  ],
  handle: 'ShivamJaiswal299',
  email: 'shivamjaiswalvg2011@gmail.com',
  githubUrl: 'https://github.com/ShivamJaiswal299',
  linkedinUrl: 'https://www.linkedin.com/in/shivam-jaiswal-5a6400381',
  leetcodeUrl: 'https://leetcode.com/u/ShivamJaiswal299/',
  instagramUrl: 'https://www.instagram.com/shivamjaiswal_299',
  twitterUrl: 'https://x.com',
  awsVerifyUrl: 'https://aws.amazon.com/verification',
  wingspanVerifyUrl: 'https://verify.onwingspan.com',
  awsValidationId: '50f31cf212f14dca86db69833a1e0f9f',
  location: "Delhi NCR, India · KIET Group of Institutions ('29)",
  summaryBio:
    "Computer Science undergraduate at KIET ('29) and AWS & Java Spring certified developer building zero-backend WebAssembly systems, responsive interfaces, browser tooling, and 851+ C++ DSA commits.",
};

export const STATIC_SOCIAL_LINKS = [
  { id: 'github', label: 'GitHub', href: PROFILE.githubUrl },
  { id: 'email', label: 'Email', href: `mailto:${PROFILE.email}` },
  { id: 'instagram', label: 'Instagram', href: PROFILE.instagramUrl },
  { id: 'twitter', label: 'Twitter', href: PROFILE.twitterUrl },
];

export const CONTACT_CHANNELS = [
  {
    id: 'email',
    label: 'EMAIL',
    value: PROFILE.email,
    actionLabel: 'Send Mail',
    href: `mailto:${PROFILE.email}?subject=Hello%20Shivam%20Jaiswal`,
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: 'in/shivam-jaiswal-5a6400381',
    actionLabel: 'Connect ↗',
    href: PROFILE.linkedinUrl,
  },
  {
    id: 'github',
    label: 'GITHUB',
    value: '@ShivamJaiswal299 · 593 Contribs',
    actionLabel: 'View Repos ↗',
    href: PROFILE.githubUrl,
  },
  {
    id: 'leetcode',
    label: 'LEETCODE',
    value: 'u/ShivamJaiswal299 · 150+ Solved',
    actionLabel: 'Inspect Profile ↗',
    href: PROFILE.leetcodeUrl,
  },
  {
    id: 'instagram',
    label: 'INSTAGRAM',
    value: '@shivamjaiswal_299',
    actionLabel: 'Follow ↗',
    href: PROFILE.instagramUrl,
  },
];

export const RESUME_ENTRIES: ResumeEntry[] = [
  {
    id: 'education',
    year: '2025',
    topicNumber: '01',
    topicName: 'TIMELINE',
    period: '2025 - 2029',
    place: 'KIET Group of Institutions',
    role: "B.Tech in Computer Science & Engineering '29",
    badgeCode: '01 / EDUCATION',
    screenshot: '/screenshots/github-profile.png',
    points: [
      'Core focus: Web Development, Data Structures & Algorithms, Java Spring & Cloud Foundations',
      "Previous schooling: St. Mary's Academy, Saharanpur (Computer Science)",
    ],
  },
  {
    id: 'achievement',
    year: 'MAR 2026',
    topicNumber: '02',
    topicName: 'ACHIEVEMENTS',
    period: 'MAR 2026',
    place: 'Programmer of the Month',
    role: '1st Position - Dept. of CSE, KIET University',
    badgeCode: '02 / ACHIEVEMENT',
    screenshot: '/screenshots/potm-cert.png',
    points: [
      'Secured 1st position in the monthly Programmer of the Month competition (B.Tech 1st Year, 2nd Sem)',
      'Awarded Certificate of Appreciation by the Department of Computer Science & Engineering',
    ],
  },
  {
    id: 'internship',
    year: 'JUL 2026',
    topicNumber: '03',
    topicName: 'TIMELINE',
    period: 'JUL 2026',
    place: 'AILRSA Website Redesign',
    role: 'Social Internship - Frontend Web Developer',
    badgeCode: '03 / INTERNSHIP',
    screenshot: '/screenshots/ailrsa.png',
    points: [
      'Modernized the official All India Loco Running Staff Association website with HTML, CSS & JS',
      'Preserved 11+ pages while adding mobile responsiveness and a zone-based leader filter',
    ],
  },
  {
    id: 'aws-cert',
    year: 'NOV 2026',
    topicNumber: '04',
    topicName: 'AWS CLOUD',
    period: 'NOV 2026',
    place: 'AWS Certified Cloud Practitioner',
    role: 'Amazon Web Services (CLF-C02)',
    badgeCode: '04 / CLOUD CERT',
    screenshot: '/screenshots/aws-cert.png',
    points: [
      'Validation ID: 50f31cf212f14dca86db69833a1e0f9f (Valid Nov 2026 - Nov 2029)',
      'Core foundation in Cloud Computing, Storage, IAM Security, and Serverless Architecture',
    ],
  },
  {
    id: 'infosys-java-certs',
    year: 'OCT 2026',
    topicNumber: '05',
    topicName: 'CERTIFICATIONS',
    period: 'OCT 2026',
    place: 'Infosys Springboard — Java, Spring & NoSQL',
    role: 'TechA Java Developer, Java Spring & Intro to NoSQL',
    badgeCode: '05 / CERTS',
    screenshot: '/screenshots/java-1-cert.png',
    points: [
      'TechA Java Developer Certification (Oct 27, 2026) & Java Spring Training (Oct 26, 2026)',
      'Introduction to NoSQL Databases (Oct 26, 2026) — verifiable via verify.onwingspan.com',
    ],
  },
  {
    id: 'opensource',
    year: 'PRESENT',
    topicNumber: '06',
    topicName: 'OPEN SOURCE',
    period: '2025 - NOW',
    place: 'Open Source, LeetCode & Striver DSA',
    role: '593 Annual Contributions · 851+ DSA Commits · 150+ LeetCode',
    badgeCode: '06 / OPEN SOURCE',
    screenshot: '/screenshots/github-profile.png',
    points: [
      '593 contributions in the last year across 14 public GitHub repositories & Striver DSA Sheet progress',
      'Languages & Stack: C++, C, Java, Spring Boot, Python, JavaScript, React, TypeScript & NoSQL',
    ],
  },
];

export const ALL_PROJECTS: WorkItem[] = [
  {
    id: 'trafficmind',
    title: 'TrafficMind',
    displayTitle: 'TRAFFICMIND',
    category: 'PROJECT',
    filterGroup: 'projects',
    dateLabel: 'DEC 2026',
    featured: true,
    subtitle: 'Interactive Traffic Signal Policy Lab · Live Python in Browser',
    metrics: 'Pyodide WASM',
    tags: ['PYODIDE WASM', 'LIVE SVG + CHART.JS', 'ZERO BACKEND'],
    screenshot: '/screenshots/trafficmind.png',
    screenshotCaption: 'TrafficMind live SVG four-way intersection running policy.py in Pyodide',
    gallery: [
      {
        src: '/screenshots/trafficmind-hero.png',
        caption: 'Live telemetry cards and warm blueprint control surface',
      },
      {
        src: '/screenshots/trafficmind-charts.png',
        caption: 'Wait-per-step & reward-per-episode Chart.js plots with CSV export',
      },
    ],
    diagramType: 'trafficmind',
    shortDesc:
      'Browser-native RL traffic signal sandbox executing pure Python (policy.py) directly inside Chrome via Pyodide WebAssembly with live SVG traffic telemetry.',
    kicker: 'Zero servers. Pure Python running live in the tab.',
    summary:
      'A zero-backend educational web app for observing, interrupting, and analyzing a traffic signal control policy step by step. Instead of requiring Flask or Django, TrafficMind executes pure Python (policy.py) directly inside the browser tab via Pyodide WebAssembly.',
    highlights: [
      'Scalable SVG four-way intersection with dashed lanes, zebra crosswalks, glowing 3-lamp signals, and animated car queues.',
      'Live traffic injection controls (+ Car NS / + Car EW) usable mid-run alongside a "Why this action?" signal tooltip.',
      'Transparent longest-wait rule policy with exponential moving average running estimates compared against a random baseline.',
      'Live Chart.js wait-per-step and reward-per-episode plots with CSV export and collapsible policy.py inspector.',
    ],
    techNotes: [
      'JavaScript 55.9% · CSS 23.1% · HTML 15.6% · Python 5.4%',
      'MIT Licensed · Deployed live on GitHub Pages',
    ],
    primaryLink: {
      label: 'Launch Live Lab',
      href: 'https://shivamjaiswal299.github.io/TrafficMind/',
    },
    secondaryLink: {
      label: 'View Source on GitHub',
      href: 'https://github.com/ShivamJaiswal299/TrafficMind',
    },
  },
  {
    id: 'ailrsa',
    title: 'AILRSA Website Redesign',
    displayTitle: 'AILRSA REDESIGN',
    category: 'INTERNSHIP',
    filterGroup: 'work-oss',
    dateLabel: 'JUL 2026',
    featured: true,
    subtitle: 'Social Internship · All India Loco Running Staff Association',
    metrics: '11+ Pages Shipped',
    tags: ['SOCIAL INTERNSHIP', '11+ PAGES SHIPPED', 'ZONE FILTERING'],
    screenshot: '/screenshots/ailrsa.png',
    screenshotCaption: 'Live landing page of the redesigned AILRSA railway staff association website',
    diagramType: 'ailrsa',
    shortDesc:
      'Social internship modernization of the Indian Railways Loco Running Staff Association platform into a responsive 11-page web architecture with zone filtering.',
    kicker: 'Built for everyday mobile clarity and instant federation lookup.',
    summary:
      'Built as a social internship project to modernize the official website of AILRSA — the trade union representing Loco Pilots and Assistant Loco Pilots of Indian Railways — into a fast, mobile-friendly multi-page web experience.',
    highlights: [
      'Rebuilt all 11 core pages from scratch (Home, Leaders, Constitution, History, Mission, News, Railway Board Orders, Reports & Notices, Links, Gallery, Contact).',
      'Signal-red and iron-dark palette with station-board inspired typography.',
      'Interactive railway-zone filter on Leaders page with shared header/footer.',
    ],
    techNotes: [
      'HTML 80.1% · CSS 14.8% · JavaScript 5.1%',
      'Zero framework overhead — deployed live on GitHub Pages',
    ],
    primaryLink: {
      label: 'Visit Live Redesign',
      href: 'https://shivamjaiswal299.github.io/ailrsa-website-redesign/',
    },
    secondaryLink: {
      label: 'View Source on GitHub',
      href: 'https://github.com/ShivamJaiswal299/ailrsa-website-redesign',
    },
  },
  {
    id: 'code-tantrum',
    title: 'Code-Tantrum Blocker',
    displayTitle: 'CODE-TANTRUM',
    category: 'PROJECT',
    filterGroup: 'projects',
    dateLabel: 'SEP 2026',
    featured: true,
    subtitle: "Cross-Browser Extension · Hides CodeTantra's SensAI Nudges",
    metrics: '3★ · Extension',
    tags: ['MANIFEST V3', 'CHROME / FIREFOX', 'LOCAL EXTENSION'],
    screenshot: '/screenshots/code-tantrum.png',
    screenshotCaption: 'GitHub repository & source structure for Code-Tantrum AI Blocker',
    diagramType: 'extension',
    shortDesc:
      'Cross-browser extension blocking CodeTantra SensAI popups, idle nags, auto-opening chat drawers, and MCQ helper toolbars cleanly on the client side.',
    kicker: 'Focused coding with zero distraction.',
    summary:
      "A lightweight browser extension that keeps coding practice distraction-free by hiding CodeTantra's SensAI assistant popups, idle nags, auto-opening chat panels, and MCQ helper toolbars without modifying submissions or server behavior.",
    highlights: [
      'Hides the floating mascot widget across all moods, idle popup dialogs, and auto-opening "Assisting..." chat drawer.',
      'Suppresses both the MCQ helper toolbar and the vertical assistant toolbar.',
      'Master on/off toggle, Dark/Light theme sync, and 100% local CSS execution.',
    ],
    techNotes: [
      'JavaScript 65.3% · CSS 25.1% · HTML 9.6%',
      '27 commits · 3 stars · 1 fork · Co-authored with @jack-sparrow0x',
    ],
    primaryLink: {
      label: 'View Repository',
      href: 'https://github.com/ShivamJaiswal299/Code-Tantrum-AI-blocker',
    },
    secondaryLink: {
      label: 'Structured README',
      href: 'https://shivamjaiswal299.github.io/repo-extras/Code-Tantrum-AI-blocker/readme_bionic.html',
    },
  },
  {
    id: 'aws-clf-cert',
    title: 'AWS Cloud Practitioner',
    displayTitle: 'AWS CLF-C02',
    category: 'CERTIFICATION',
    filterGroup: 'certifications',
    dateLabel: 'NOV 2026',
    featured: true,
    subtitle: 'Amazon Web Services · Cloud Practitioner Certification',
    metrics: 'Valid 2026–2029',
    tags: ['CLOUD ARCHITECTURE', 'IAM SECURITY', 'VERIFIED CLF-C02'],
    screenshot: '/screenshots/aws-cert.png',
    screenshotCaption: 'Official AWS Certified Cloud Practitioner credential for Shivam Jaiswal',
    diagramType: 'aws',
    shortDesc:
      'Certified foundation in Amazon Web Services Cloud Computing, Identity & Access Management (IAM), S3/Compute architecture, billing models, and shared security.',
    kicker: 'Validation ID: 50f31cf212f14dca86db69833a1e0f9f.',
    summary:
      'Earned the AWS Certified Cloud Practitioner (CLF-C02) certification validating foundational mastery of AWS Cloud concepts, security & compliance, core cloud services, and cloud economics.',
    highlights: [
      'Validation ID: 50f31cf212f14dca86db69833a1e0f9f (Valid Nov 29, 2026 – Nov 29, 2029).',
      'Applied cloud concepts across IAM least-privilege access, S3 object storage, EC2/Lambda compute, and static global CDN delivery.',
    ],
    primaryLink: {
      label: 'Verify on AWS',
      href: PROFILE.awsVerifyUrl,
    },
  },
  {
    id: 'techa-java-cert',
    title: 'TechA Java Developer',
    displayTitle: 'JAVA DEVELOPER',
    category: 'CERTIFICATION',
    filterGroup: 'certifications',
    dateLabel: 'OCT 2026',
    featured: true,
    subtitle: 'Infosys Springboard · Certificate of Achievement',
    metrics: 'Oct 27, 2026',
    tags: ['INFOSYS SPRINGBOARD', 'TECHA JAVA', 'OBJECT ORIENTED'],
    screenshot: '/screenshots/java-1-cert.png',
    screenshotCaption: 'Infosys Springboard TechA Java Developer Certification awarded October 27, 2026',
    diagramType: 'aws',
    shortDesc:
      'Completed the TechA Java Developer Certification through Infosys Springboard on October 27, 2026 covering core Java, OOP design, collections, and exception architecture.',
    kicker: 'Verified via Infosys Wingspan QR credential registry.',
    summary:
      'Awarded the TechA Java Developer Certification by Infosys Limited (Infosys Springboard) after completing structured Java engineering coursework and evaluation on October 27, 2026.',
    highlights: [
      'Awarded October 27, 2026 by Infosys Limited Education, Training & Assessment.',
      'Core mastery across object-oriented Java architecture, Collections Framework, exception pipelines, and enterprise code structure.',
    ],
    primaryLink: {
      label: 'Verify via Wingspan',
      href: PROFILE.wingspanVerifyUrl,
    },
  },
  {
    id: 'java-spring-cert',
    title: 'Java Spring Training',
    displayTitle: 'JAVA SPRING',
    category: 'CERTIFICATION',
    filterGroup: 'certifications',
    dateLabel: 'OCT 2026',
    featured: true,
    subtitle: 'Infosys Springboard · Course Completion Certificate',
    metrics: 'Oct 26, 2026',
    tags: ['SPRING FRAMEWORK', 'DEPENDENCY INJECTION', 'BACKEND JAVA'],
    screenshot: '/screenshots/java-2-cert.png',
    screenshotCaption: 'Infosys Springboard Java Spring Training Course Certificate (October 26, 2026)',
    diagramType: 'aws',
    shortDesc:
      'Completed Java Spring Training Courses via Infosys Springboard on October 26, 2026 covering Inversion of Control containers, bean lifecycle, and backend service patterns.',
    kicker: 'Building clean layered Java backend services.',
    summary:
      'Earned the Java Spring Training Courses completion certificate via Infosys Springboard (completed Oct 26, 2026, issued Oct 28, 2026) focusing on Spring container architecture and enterprise backend modularity.',
    highlights: [
      'Completed October 26, 2026; issued October 28, 2026 on Infosys Springboard.',
      'Covers Dependency Injection, Spring IoC containers, layered REST service structuring, and configuration management.',
    ],
    primaryLink: {
      label: 'Verify via Wingspan',
      href: PROFILE.wingspanVerifyUrl,
    },
  },
  {
    id: 'nosql-cert',
    title: 'Intro to NoSQL Databases',
    displayTitle: 'NOSQL DATABASES',
    category: 'CERTIFICATION',
    filterGroup: 'certifications',
    dateLabel: 'OCT 2026',
    featured: false,
    subtitle: 'Infosys Springboard · Data Modeling & Document Stores',
    metrics: 'Oct 26, 2026',
    tags: ['NOSQL CONCEPTS', 'DOCUMENT STORES', 'DATA MODELING'],
    screenshot: '/screenshots/nosql-cert.png',
    screenshotCaption: 'Infosys Springboard Introduction to NoSQL Databases Certificate (October 26, 2026)',
    diagramType: 'aws',
    shortDesc:
      'Completed Introduction to NoSQL Databases via Infosys Springboard on October 26, 2026 exploring key-value, document, columnar, and distributed schema tradeoffs.',
    kicker: 'Schema flexibility matched with distributed scale.',
    summary:
      'Completed the Introduction to NoSQL Databases course on Infosys Springboard (October 26, 2026), building fluency in non-relational persistence models, CAP theorem tradeoffs, and query patterns.',
    highlights: [
      'Completed and issued October 26, 2026 on Infosys Springboard.',
      'Covers document stores, key-value lookups, wide-column patterns, and distributed consistency vs availability decisions.',
    ],
    primaryLink: {
      label: 'Verify via Wingspan',
      href: PROFILE.wingspanVerifyUrl,
    },
  },
  {
    id: 'potm-award',
    title: 'Programmer of the Month',
    displayTitle: '1ST PLACE CSE',
    category: 'CERTIFICATION',
    filterGroup: 'certifications',
    dateLabel: 'MAR 2026',
    featured: true,
    subtitle: 'Dept. of CSE, KIET University · Certificate of Appreciation',
    metrics: '1st Position',
    tags: ['1ST POSITION', 'KIET CSE', 'COMPETITIVE CODING'],
    screenshot: '/screenshots/potm-cert.png',
    screenshotCaption: 'Certificate of Appreciation for 1st Position in Programmer of the Month',
    diagramType: 'dsa',
    shortDesc:
      'Secured 1st Position in the monthly Department of Computer Science & Engineering programming contest at KIET University (B.Tech 1st Year, 2nd Sem).',
    kicker: 'Ranked #1 across competitive algorithmic problem rounds.',
    summary:
      'Awarded Certificate of Appreciation by the Department of Computer Science & Engineering, KIET University for winning 1st place in Programmer of the Month (March 2026).',
    highlights: [
      'Solved algorithmic problem sets under strict time & complexity budgets.',
      'Ranked 1st in the 2nd Semester departmental cohort.',
    ],
  },
  {
    id: 'leetcode-dsa',
    title: 'LeetCode & Striver DSA',
    displayTitle: 'DSA ARCHIVE',
    category: 'ALGORITHMS',
    filterGroup: 'work-oss',
    dateLabel: 'ONGOING',
    featured: true,
    subtitle: '851+ C++ Commits · 150+ LeetCode · Striver DSA Sheet',
    metrics: '851+ Commits',
    tags: ['C++ 100%', '150+ LEETCODE', 'STRIVER SHEET'],
    screenshot: '/screenshots/leetcode-dsa.png',
    screenshotCaption: 'leetcode-dsa repository showing 851+ LeetHub commits and C++ solutions',
    diagramType: 'dsa',
    shortDesc:
      '851+ commits of clean C++ Data Structures & Algorithms solutions spanning 150+ LeetCode problems and Striver DSA Sheet milestones with runtime benchmarks.',
    kicker: 'Consistent daily algorithmic problem-solving discipline.',
    summary:
      'An actively maintained archive of Data Structures and Algorithms solutions written 100% in C++, synced via LeetHub alongside systematic completion of the Striver A2Z / DSA Sheet.',
    highlights: [
      '150+ LeetCode problems & Striver DSA Sheet milestones covering Trees, Graphs, Dynamic Programming, Sliding Window & Binary Search.',
      '851+ commits recording execution runtime and memory percentiles.',
    ],
    primaryLink: {
      label: 'LeetCode Profile',
      href: PROFILE.leetcodeUrl,
    },
    secondaryLink: {
      label: 'View DSA Repo',
      href: 'https://github.com/ShivamJaiswal299/leetcode-dsa',
    },
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic-Tac-Toe',
    displayTitle: 'TIC-TAC-TOE',
    category: 'PROJECT',
    filterGroup: 'projects',
    dateLabel: '2025',
    featured: false,
    subtitle: 'Standalone Interactive Game · Vanilla JS State Machine',
    metrics: 'Playable Live',
    tags: ['VANILLA JS', 'WIN LOGIC', 'DOM STATE'],
    screenshot: '/screenshots/tic-tac-toe.png',
    screenshotCaption: 'Live Tic-Tac-Toe browser game deployed on GitHub Pages',
    diagramType: 'webapp',
    shortDesc:
      'Standalone interactive two-player Tic-Tac-Toe web game with O/X choice selector, instant win-pattern detection, draw state handling, and instant replay.',
    kicker: 'Zero dependencies, clean turn-state architecture.',
    summary:
      'Built from scratch in vanilla HTML, CSS, and JavaScript to master deterministic game board state updates, winning matrix evaluation, and responsive neon UI feedback.',
    highlights: [
      'Interactive starting symbol selector (O or X) with smooth board reset.',
      'Real-time win-line evaluation and automatic draw detection.',
    ],
    primaryLink: {
      label: 'Play Live Game',
      href: 'https://shivamjaiswal299.github.io/Tic-Tac-Toe-Game/',
    },
    secondaryLink: {
      label: 'Source on GitHub',
      href: 'https://github.com/ShivamJaiswal299/Tic-Tac-Toe-Game',
    },
  },
  {
    id: 'rock-paper-scissors',
    title: 'Rock-Paper-Scissors',
    displayTitle: 'RPS GAME',
    category: 'PROJECT',
    filterGroup: 'projects',
    dateLabel: '2025',
    featured: false,
    subtitle: 'Standalone AI Opponent Game · Live Round Scoreboard',
    metrics: 'Playable Live',
    tags: ['VANILLA JS', 'AI OPPONENT', 'SCORE ENGINE'],
    screenshot: '/screenshots/rps-game.png',
    screenshotCaption: 'Live Rock-Paper-Scissors browser game with AI opponent scoreboard',
    diagramType: 'webapp',
    shortDesc:
      'Standalone browser Rock-Paper-Scissors game pitting the player against a randomized computer challenger with instant outcome badges and live score counters.',
    kicker: 'Instant tactile round feedback on every move.',
    summary:
      'Dedicated standalone JavaScript game pitting user moves against a computer challenger with instantaneous outcome computation, streak scoreboard tracking, and crisp hover controls.',
    highlights: [
      'Clean modular choice handlers for Rock, Paper & Scissors moves.',
      'Dynamic live scoreboard tracking User vs Computer wins and status messages.',
    ],
    primaryLink: {
      label: 'Play RPS Live',
      href: 'https://shivamjaiswal299.github.io/Rock-Paper-Scissors-Game/',
    },
    secondaryLink: {
      label: 'Source on GitHub',
      href: 'https://github.com/ShivamJaiswal299/Rock-Paper-Scissors-Game',
    },
  },
  {
    id: 'currency-converter',
    title: 'Currency Converter',
    displayTitle: 'CURRENCY API',
    category: 'PROJECT',
    filterGroup: 'projects',
    dateLabel: '2026',
    featured: false,
    subtitle: 'Live Exchange Rate Utility · Pinned GitHub Project',
    metrics: 'Live App',
    tags: ['FETCH API', 'REAL-TIME RATES', 'GLASS UI'],
    screenshot: '/screenshots/currency-converter.png',
    screenshotCaption: 'Live Currency Converter web app deployed on GitHub Pages',
    diagramType: 'webapp',
    shortDesc:
      'Live browser currency converter fetching real-time exchange rates with clean form UI and instant multi-currency conversion.',
    kicker: 'Real-time FX conversion with instant numeric validation.',
    summary:
      'A live currency conversion web application pinned on GitHub that converts amounts between global currencies using real-time exchange rate lookups and responsive form controls.',
    highlights: [
      'Instant bidirectional currency conversion with live exchange rate API lookups.',
      'Clean frosted glass card UI with dark ambient backdrop and numeric validation.',
    ],
    primaryLink: {
      label: 'Open Live App',
      href: 'https://shivamjaiswal299.github.io/Currency-Converter/',
    },
    secondaryLink: {
      label: 'View on GitHub',
      href: 'https://github.com/ShivamJaiswal299/Currency-Converter',
    },
  },
  {
    id: 'amazon-clone',
    title: 'Amazon UI Clone',
    displayTitle: 'AMAZON UI',
    category: 'WORK',
    filterGroup: 'projects',
    dateLabel: '2025',
    featured: false,
    subtitle: 'Responsive Storefront Layout · HTML5 & CSS3',
    metrics: 'Live UI',
    tags: ['HTML5', 'CSS3 FLEX/GRID', 'STOREFRONT UI'],
    screenshot: '/screenshots/amazon-clone.png',
    screenshotCaption: 'Live Amazon.com UI Clone storefront deployed on GitHub Pages',
    diagramType: 'webapp',
    shortDesc:
      'Responsive Amazon storefront UI recreation built purely in semantic HTML5 and CSS Flexbox/Grid layouts.',
    kicker: 'Multi-row navbars and structured merchandising cards.',
    summary:
      'A responsive storefront UI recreation of Amazon.com built purely with semantic HTML5 and modern CSS layout primitives.',
    highlights: [
      'Multi-row navigation bar with search bar, delivery location badge, account utility slots, and category strip.',
      'Hero campaign banner paired with a structured multi-column product card grid.',
    ],
    primaryLink: {
      label: 'Open Live Storefront',
      href: 'https://shivamjaiswal299.github.io/Amazon.com-Clone/amazon.html',
    },
    secondaryLink: {
      label: 'View on GitHub',
      href: 'https://github.com/ShivamJaiswal299/Amazon.com-Clone',
    },
  },
  {
    id: 'open-source-activity',
    title: 'GitHub & Open Source',
    displayTitle: 'OPEN SOURCE',
    category: 'OPEN SOURCE',
    filterGroup: 'work-oss',
    dateLabel: '2025 - NOW',
    featured: false,
    subtitle: '593 Annual Contributions · 14 Public Repositories',
    metrics: '593 Contribs',
    tags: ['593 CONTRIBS', '14 PUBLIC REPOS', 'FOSSCU / BYTUNE'],
    screenshot: '/screenshots/github-profile.png',
    screenshotCaption: 'GitHub contribution heatmap — 593 contributions across 14 public repositories',
    diagramType: 'opensource',
    shortDesc:
      '593 contributions over the past year across 14 public repositories, community enhancement issues on ByTune & LeetHub-2.0, and FOSSCU.',
    kicker: 'Learning & shipping actively in public.',
    summary:
      'Active open-source learner and contributor across 14 public repositories, reporting UX improvements and feature proposals in community tools while collaborating with peers.',
    highlights: [
      'Opened feature enhancement issues on rishiteja21/ByTune and arunbhardwaj/LeetHub-2.0.',
      'Explored campus & open-source tooling through FOSSCU and collaborative browser extension builds.',
    ],
    primaryLink: {
      label: 'Explore GitHub Profile',
      href: PROFILE.githubUrl,
    },
  },
];

// Curated Fisheye Grid arranged cleanly across a 5-col x 3-row hex stagger
export const FISHEYE_TECH_ITEMS: FisheyeTechItem[] = [
  { id: 'html', label: 'HTML5', shortLabel: 'H5', category: 'Markup', col: 1, row: 0 },
  { id: 'css', label: 'CSS3', shortLabel: 'CSS', category: 'Styling', col: 2, row: 0 },
  { id: 'js', label: 'JavaScript', shortLabel: 'JS', category: 'Frontend', col: 0, row: 0.4 },
  { id: 'react', label: 'React', shortLabel: 'React', category: 'UI Architecture', col: 1.5, row: 0.9 },
  { id: 'ts', label: 'TypeScript', shortLabel: 'TS', category: 'Type Safety', col: 2.9, row: 0.7 },
  { id: 'python', label: 'Python', shortLabel: 'Py', category: 'Scripting / AI', col: 0, row: 1.45 },
  { id: 'cpp', label: 'C++', shortLabel: 'C++', category: 'Algorithms / DSA', col: 0.9, row: 2.1 },
  { id: 'java', label: 'Java', shortLabel: 'Java', category: 'Infosys Certified', col: 1.85, row: 1.95 },
  { id: 'c', label: 'C', shortLabel: 'C', category: 'Systems', col: 2.85, row: 1.8 },
  { id: 'nosql', label: 'NoSQL', shortLabel: 'NoSQL', category: 'Databases', col: 0.45, row: 2.95 },
  { id: 'aws', label: 'AWS', shortLabel: 'AWS', category: 'Cloud CLF-C02', col: 1.35, row: 3.15 },
  { id: 'github', label: 'GitHub', shortLabel: 'Git', category: 'Version Control', col: 2.35, row: 2.85 },
  { id: 'spring', label: 'Spring', shortLabel: 'Spring', category: 'Java Backend', col: 1.9, row: 3.9 },
  { id: 'pyodide', label: 'Pyodide', shortLabel: 'WASM', category: 'Browser Python', col: 2.95, row: 3.7 },
];

// Strictly only the 4 requested builds in Side Projects (#12)
export const SIDE_PROJECTS_WOOD: WoodPillarCard[] = [
  {
    id: 'rps-wood',
    title: 'Rock-Paper-Scissors',
    screenshot: '/screenshots/rps-game.png',
    caption: 'Standalone Rock-Paper-Scissors game vs AI opponent',
    bullets: [
      'Interactive browser game contrasting player moves against computer choices with instant win badges & live round counters.',
    ],
    projectId: 'rock-paper-scissors',
  },
  {
    id: 'currency-wood',
    title: 'Currency Converter',
    screenshot: '/screenshots/currency-converter.png',
    caption: 'Real-time exchange rate utility built with Fetch API',
    bullets: [
      'Pinned live converter fetching real-time FX rates with clean frosted UI controls, bidirectional math & numeric checks.',
    ],
    projectId: 'currency-converter',
  },
  {
    id: 'ttt-wood',
    title: 'Tic-Tac-Toe',
    screenshot: '/screenshots/tic-tac-toe.png',
    caption: 'Standalone Tic-Tac-Toe browser game',
    bullets: [
      'Clean DOM turn-state machine with O/X starting selector, full winning matrix evaluation, draw state handling & replay.',
    ],
    projectId: 'tic-tac-toe',
  },
  {
    id: 'amazon-wood',
    title: 'Amazon UI Clone',
    screenshot: '/screenshots/amazon-clone.png',
    caption: 'Responsive Amazon storefront recreation in semantic HTML5 & CSS3',
    bullets: [
      'Multi-row navigation bar, location strip, hero banner, and Flexbox/Grid merchandising catalog built without frameworks.',
    ],
    projectId: 'amazon-clone',
  },
];

export const RECOGNITION_ITEMS: RecognitionItem[] = [
  {
    id: 'potm',
    gagQuote: '"Solves Dynamic Programming while asleep."',
    verifiedQuote:
      '1st Position — Programmer of the Month, Dept. of CSE at KIET University (Mar 2026).',
    sourceLabel: 'Dept. of CSE · Certificate Verified',
    badge: '1ST PLACE · MAR 2026',
    screenshot: '/screenshots/potm-cert.png',
  },
  {
    id: 'ailrsa-rec',
    gagQuote: '"Rewrote the entire internet in a weekend."',
    verifiedQuote:
      'Modernized 11+ union pages & built an interactive railway-zone leader filter for AILRSA.',
    sourceLabel: 'AILRSA Social Internship · Live on GitHub Pages',
    badge: '11+ PAGES SHIPPED',
    screenshot: '/screenshots/ailrsa.png',
    href: 'https://shivamjaiswal299.github.io/ailrsa-website-redesign/',
  },
  {
    id: 'aws-git-rec',
    gagQuote: '"Commits cleaner than a Kyoto tea room."',
    verifiedQuote:
      'AWS Cloud Practitioner (CLF-C02) + Infosys Java Spring & NoSQL certified alongside 593 GitHub contribs.',
    sourceLabel: 'AWS · Infosys Springboard · GitHub',
    badge: 'CERTIFIED · 593 CONTRIBS',
    screenshot: '/screenshots/aws-cert.png',
    href: PROFILE.awsVerifyUrl,
  },
];

// Requirement #13 & #8: full spacing inside 3640px canvas so every word renders cleanly unclipped
export const RESULTS_METRICS = [
  { stat: '851+ DSA COMMITS IN C++', x: 110, y: 120 },
  { stat: '593 GITHUB CONTRIBUTIONS', x: 640, y: 486 },
  { stat: '150+ LEETCODE QUESTIONS', x: 1180, y: 124 },
  { stat: 'AWS CLF-C02 CERTIFIED', x: 1710, y: 486 },
  { stat: 'STRIVER DSA SHEET COMPLETION', x: 2170, y: 124 },
  { stat: 'OPEN SOURCE CONTRIBUTION', x: 2710, y: 486 },
];

const AI_SUMMARY_PROMPT = encodeURIComponent(
  `Please summarize why Shivam Jaiswal (Email: ${PROFILE.email}, GitHub: ShivamJaiswal299, LeetCode: ${PROFILE.leetcodeUrl}, B.Tech CSE '29 at KIET Group of Institutions, AWS Certified Cloud Practitioner CLF-C02, Infosys Java & Spring Certified) would be a strong hire/intern. Highlight TrafficMind (Python-in-WASM via Pyodide), AILRSA 11-page redesign, Code-Tantrum browser extension, 851+ C++ DSA commits, 150+ LeetCode questions & Striver DSA sheet progress, 1st place Programmer of the Month, and 593 annual GitHub contributions.`
);

export const ASK_AI_LINKS = [
  {
    id: 'claude',
    name: 'Ask Claude',
    subtitle: 'Open summary prompt in Claude',
    href: `https://claude.ai/new?q=${AI_SUMMARY_PROMPT}`,
    image: '/art/sage-claude.jpg',
  },
  {
    id: 'chatgpt',
    name: 'Ask ChatGPT',
    subtitle: 'Open summary prompt in ChatGPT',
    href: `https://chatgpt.com/?q=${AI_SUMMARY_PROMPT}`,
    image: '/art/sage-gpt.jpg',
  },
];

export const WORK_REASONS_CAROUSEL = [
  'AWS Cloud Practitioner (CLF-C02) & Infosys Java Spring Certified',
  '1st Place — Programmer of the Month, KIET CSE',
  '150+ LeetCode Problems & Striver DSA Sheet Completion',
  '593 Annual GitHub Contributions Across 14 Repositories',
  'Zero-Backend Python-in-Browser Systems Builder (TrafficMind)',
];
