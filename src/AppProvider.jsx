import { useState, useEffect, useRef, useCallback } from 'react';
import AppContext from './AppContext.jsx';

// =========================================================
// STATIC DATA COLLECTIONS
// =========================================================

const HERO_PILLARS = [
  { label: 'UI/UX Product design', serviceIndex: 0 },
  { label: 'Web design', serviceIndex: 2 },
  { label: 'Branding', serviceIndex: 3 },
  { label: 'Development', serviceIndex: 1 },
];

const CASE_STUDIES = {
  serenx: {
    title: 'SerenX — Autonomous Interceptor Defense System',
    year: '2026',
    niche: 'Defense & Military Tech · Melbourne, FL',
    summary:
      'Complete brand positioning, interactive 3D SX-1 interceptor showcase, custom tactical browser mini-game, and production React/Next.js front end.',
    metrics: [
      '3.4× increase in qualified defense partner demos',
      'Sub-second global load speed with WebGL shaders',
      'Rated 5.0/5.0 by CTO Scott Hasbrouck on Clutch',
    ],
    deliverables: [
      'Art Direction',
      '3D Hardware Visualization',
      'UX/UI Design',
      'Next.js Front-End Development',
    ],
  },
  bravo1alpha: {
    title: 'Bravo1Alpha — Geospatial Intelligence Platform',
    year: '2026',
    niche: 'Defense & Military Tech · Washington, D.C.',
    summary:
      'Enterprise GEOINT product marketing and telemetry explorer built for defense analysts and government mission planners.',
    metrics: [
      'Delivered from discovery to production in 4 weeks',
      'Zero handoff friction directly into engineering',
      'WCAG AA compliant high-contrast tactical UI',
    ],
    deliverables: [
      'Design System',
      'Interactive Telemetry UI',
      'React & TypeScript Build',
    ],
  },
  loamly: {
    title: 'Loamly — AI-Native B2B Revenue CRM',
    year: '2025',
    niche: 'SaaS & AI Products',
    summary:
      'Designed an agentic CRM workspace where autonomous AI agents draft follow-ups, flag churn risks, and surface deal insights with human-in-the-loop controls.',
    metrics: [
      '+42% daily active rep engagement',
      '5-pattern approval & undo AI UX architecture',
      'Shipped MVP to beta users in 5 weeks',
    ],
    deliverables: [
      'Product UX/UI',
      'Agentic Interaction Patterns',
      'Component Library',
    ],
  },
  ply: {
    title: 'Ply — Field Inventory & Procurement Mobile App',
    year: '2025',
    niche: 'SaaS · Supply Chain',
    summary:
      'Redesigned iOS and Android warehouse workflows for rapid barcode scanning, purchase order approvals, and real-time truck stock syncing.',
    metrics: [
      '58% faster purchase order creation on site',
      '4.9★ App Store usability score',
      'Unified mobile + web design tokens',
    ],
    deliverables: ['iOS & Android UI/UX', 'User Research', 'Design System'],
  },
  seatwiz: {
    title: 'Seatwiz — Live Event Ticketing & Stadium Identity',
    year: '2026',
    niche: 'Hospitality & Travel',
    summary:
      'Bold kinetic visual identity, stadium LED ribbon system, and high-converting interactive seat-map checkout experience.',
    metrics: [
      '+29% mobile checkout conversion rate',
      '360° arena & digital brand guidelines',
      'Interactive WebGL seat preview',
    ],
    deliverables: ['Brand Identity', 'Motion Guidelines', 'Web App UX/UI'],
  },
};

const CLIENT_REFERENCES = [
  {
    company: 'SERENX',
    location: 'Defense tech · Melbourne, FL, USA',
    date: 'May 2026 – ongoing',
    project: 'Website design, development & content',
    headline:
      '“Over my 27 year career, they are the best website agency I have ever worked with.”',
    body: [
      'Before going live, we privately shared it with approximately 100 people, including prospective government customers and aerospace and defense industry partners. The response was overwhelmingly positive.',
      "Several people even commented that our website was better than Anduril's, which is a remarkable compliment for a young defense technology company.",
      "I'm impressed by how much Cosmos Studio cares and their attention to detail. For example, they've even made a small browser game for our 404 page.",
    ],
    initials: 'SH',
    author: 'Scott Hasbrouck',
    role: 'CTO & Founder, SerenX',
  },
  {
    company: 'SENTINEL EARTH AG',
    location: 'Carbon markets · Zurich, Switzerland',
    date: 'Jan – Aug 2026',
    project: 'Website redesign · $10K–$50K',
    headline:
      '“The animation work stood out: it was visually strong and is a big part of what gives our site its character.”',
    body: [
      'They also got to the direction we wanted quickly, and stayed involved past handover, joining calls with our developers to walk them through the designs.',
      'What we do have is a complete set of designs and assets, all signed off internally, with nothing outstanding at handover.',
    ],
    initials: 'LF',
    author: 'Linden Felder',
    role: 'Head of Communications & Marketing, Sentinel Earth AG',
  },
  {
    company: 'UMAMI WARE GMBH',
    location: 'Optometry software · Germany',
    date: 'Feb 2019 – Sep 2024',
    project: 'Branding, app design & website · $200K+',
    headline:
      "“We were impressed with Cosmos Studio's focus on delivering impactful product solutions that significantly enhanced our UX.”",
    body: [
      'Their innovative approach to product design and attention to detail in UX made a substantial difference to the overall functionality and appeal of our product.',
      'Their structured planning and timely completion of tasks ensure that everything runs smoothly and efficiently.',
    ],
    initials: 'JA',
    author: 'Johannes Artmeier',
    role: 'CTO & Product Manager, Umami Ware GmbH',
  },
  {
    company: 'CASAVO',
    location: 'Real estate platform · Milan, Italy',
    date: 'Mar – May 2026',
    project: 'Website revamp',
    headline:
      '“The redesigned website gives Casavo a significantly stronger digital presence.”',
    body: [
      'What stood out most was how quickly Cosmos Studio grasped the complexity of our product and user base. They translated that understanding into a design that feels both polished and purposeful.',
      'The new experience is cleaner, faster to navigate, and much more aligned with what our users actually need.',
    ],
    initials: 'VM',
    author: 'Vittorio Machet',
    role: 'Growth Specialist, Casavo',
  },
  {
    company: 'FREQ',
    location: 'Audio & Creator SaaS · USA',
    date: 'Jul 2025 – ongoing',
    project: 'Product UX/UI & Design System',
    headline:
      '“Their attention to detail and ability to keep everything consistent made the whole experience feel very professional and smooth.”',
    body: [
      'Working directly with senior designers who understand React component architecture eliminated weeks of back-and-forth during implementation.',
    ],
    initials: 'LA',
    author: 'Lian Amber',
    role: 'CEO, Freq',
  },
  {
    company: 'LOAMLY',
    location: 'AI-native CRM · Europe',
    date: 'Aug – Oct 2025',
    project: 'AI Product UX/UI & Front-End Prototype',
    headline:
      '“Illia and Cosmos team have delivered everything I asked on time and within the budget.”',
    body: [
      'Having an interactive coded prototype in week 1 allowed us to test agentic workflows directly with early enterprise customers before locking backend schemas.',
    ],
    initials: 'MD',
    author: 'Marco Di Cesare',
    role: 'Founder, Loamly',
  },
];

const SERVICES_DATA = [
  {
    title: 'Product UX/UI Design',
    tags: ['Dashboard', 'Onboarding', 'Mobile', 'SaaS', 'MVP', 'Web Apps'],
    desc: 'Product design agency for SaaS and AI products. One senior team for UX research, UI design, design systems and front-end code. Awwwards jury-led.',
    extra:
      'Includes user interviews (Mom Test), interactive coded prototypes from week 1, tokenized Figma libraries, and WCAG AA accessibility compliance.',
    accent: '#FF4522',
  },
  {
    title: 'Frontend & Backend Development',
    tags: [
      'Frontend development',
      'React / Next.js',
      'TypeScript',
      'Design systems',
      'Responsive',
      'Product UI',
    ],
    desc: 'Frontend development services in React, Next.js and TypeScript. A UI engineering team that designs and builds interfaces, design systems and 3D.',
    extra:
      'Production-ready SSR/ISR architectures, API integrations, GSAP/WebGL micro-interactions, and 98+ Lighthouse performance.',
    accent: '#38BDF8',
  },
  {
    title: 'Website Design',
    tags: [
      'Corporate websites',
      'Landing pages',
      'UX/UI',
      'Motion design',
      'Premium look',
      'High conversion',
    ],
    desc: 'Award-winning website design agency for SaaS, AI and tech brands: 18 Awwwards, 60+ design awards, and sites built to convert.',
    extra:
      'Conversion-focused narrative structure, bespoke 3D/motion art direction, and responsive breakpoints tested across all devices.',
    accent: '#A6FF00',
  },
  {
    title: 'Brand Identity Design',
    tags: [
      'Logo',
      'Branding',
      'Motion',
      'Deck',
      'Visual identity',
      'Guidelines',
    ],
    desc: 'Brand identity design services for tech companies: logo systems, visual languages and guidelines that carry into your website and product. Red Dot winner.',
    extra:
      'Complete brand book, typography pairing, color tokens, pitch deck templates, and social/launch motion assets.',
    accent: '#F59E0B',
  },
  {
    title: 'Website Development',
    tags: [
      'Webflow',
      'WordPress',
      'React / Next.js',
      'CMS',
      'SEO-ready',
      'Animation',
    ],
    desc: 'Website development services on Webflow, WordPress, React, and Next.js. Custom designs and builds your site, with SEO and CMS set up.',
    extra:
      'Technical SEO schema, headless CMS workflows for marketing teams, and smooth 60fps scroll choreography.',
    accent: '#818CF8',
  },
  {
    title: 'Web App Development',
    tags: [
      'Web apps',
      'SaaS',
      'MVP',
      'React / Next.js',
      'Dashboards',
      'Platforms',
    ],
    desc: 'Web app development company for SaaS and AI products: product design plus React and Next.js front ends from one senior team.',
    extra:
      'Complex data tables, role-based permissions, real-time analytics widgets, and scalable component architecture.',
    accent: '#34D399',
  },
  {
    title: 'Mobile App Design & Development',
    tags: [
      'iOS',
      'Android',
      'Mobile UX',
      'Onboarding',
      'Prototyping',
      'Design system',
    ],
    desc: 'Mobile app design agency for iOS and Android startups. Research, UX flows, UI, and design systems by a senior team, with MVP design in 3–4 weeks.',
    extra:
      'Native iOS/Android gesture patterns, React Native / Expo handoff, offline-first states, and App Store launch visuals.',
    accent: '#F472B6',
  },
];

const INDUSTRIES_DATA = [
  {
    title: 'Defense & Military Tech',
    tags: [
      'GEOINT',
      'Autonomous Systems',
      'C2 Interfaces',
      'ITAR/NDA Ready',
      'Hardware 3D',
    ],
    desc: 'High-trust web platforms, mission telemetry interfaces, and 3D hardware visualization for modern defense and aerospace innovators.',
    extra:
      'Strict NDA workflows, rapid executive investor readiness, and ultra-clear technical storytelling.',
    accent: '#FF4522',
  },
  {
    title: 'SaaS Platforms',
    tags: [
      'B2B SaaS',
      'Multi-tenant',
      'Design Systems',
      'Self-Serve Onboarding',
      'Analytics',
    ],
    desc: 'End-to-end UX/UI and React front-end engineering that turns complex B2B workflows into intuitive daily tools.',
    extra:
      'Focused on activation rate, retention metrics, and modular UI systems that scale with your engineering org.',
    accent: '#38BDF8',
  },
  {
    title: 'AI Products',
    tags: [
      'Agentic UX',
      'Copilots',
      'Human-in-the-loop',
      'Streaming UI',
      'Prompt Workflows',
    ],
    desc: 'Designing trustworthy AI interfaces with clear confidence states, approval controls, and fast streaming feedback.',
    extra:
      'From zero-to-one AI startups to adding agentic capabilities inside established enterprise SaaS.',
    accent: '#A6FF00',
  },
  {
    title: 'EdTech',
    tags: [
      'LMS',
      'Interactive Learning',
      'Student Portals',
      'Gamification',
      'WCAG',
    ],
    desc: 'Engaging learning platforms and accessible digital classrooms built for universities, bootcamps, and K–12 innovators.',
    extra:
      'Proven track record across European and US education organizations.',
    accent: '#F59E0B',
  },
  {
    title: 'MedTech',
    tags: [
      'Clinical Dashboards',
      'Patient Apps',
      'HIPAA-aware UX',
      'Diagnostics',
      'Data-Heavy UI',
    ],
    desc: 'Clarity-first interfaces for clinicians, optometry software, and digital health platforms where accuracy matters most.',
    extra:
      'Multi-year product partnerships like Umami Ware GmbH across desktop and clinical hardware.',
    accent: '#34D399',
  },
  {
    title: 'Gaming',
    tags: [
      'Esports',
      'Employer Branding',
      'Interactive Web',
      '3D Shaders',
      'Community Hubs',
    ],
    desc: 'High-energy web experiences, recruitment portals, and interactive brand worlds for major gaming studios.',
    extra: 'Trusted by industry leaders including Plarium.',
    accent: '#A855F7',
  },
  {
    title: 'Web3',
    tags: [
      'DeFi UX',
      'Wallet Flows',
      '3D Collectibles',
      'Protocol Sites',
      'Tokenomics',
    ],
    desc: 'Distinctive visual identities and friction-free web interfaces for next-generation decentralized protocols and digital drops.',
    extra: 'Custom WebGL experiences and interactive launch campaigns.',
    accent: '#22D3EE',
  },
  {
    title: 'B2B Services',
    tags: [
      'Enterprise Positioning',
      'Lead Generation',
      'Case Studies',
      'CMS',
      'SEO',
    ],
    desc: 'Authority-building corporate websites that articulate complex service offerings and convert enterprise buyers.',
    extra: 'Built for speed, clarity, and effortless content publishing.',
    accent: '#FB923C',
  },
  {
    title: 'Wellness',
    tags: [
      'Mobile Habits',
      'Biofeedback',
      'Consumer Subscription',
      'Calm UI',
      'iOS/Android',
    ],
    desc: 'Human-centered mobile apps and digital brands crafted around calm aesthetics, retention, and daily habit loops.',
    extra: 'Tactile micro-animations and personalized onboarding flows.',
    accent: '#4ADE80',
  },
  {
    title: 'Nonprofit',
    tags: [
      'Impact Storytelling',
      'Donation UX',
      'Accessible Web',
      'Global Campaigns',
    ],
    desc: 'Mission-driven digital platforms that amplify social impact, donor trust, and community mobilization.',
    extra:
      'Partnered with foundations including EdCamp Ukraine and Make it Real Foundation.',
    accent: '#F43F5E',
  },
];

const CALENDAR_SCHEDULES = {
  12: [
    {
      time: '9:00 AM',
      prefix: 'Discovery & Mom Test synthesis with ',
      strong: 'Marcus V.',
    },
    {
      time: '1:30 PM',
      prefix: 'Design system token audit with ',
      strong: 'UI Engineering',
    },
  ],
  13: [
    {
      time: '10:00 AM',
      prefix: 'Interactive React prototype walkthrough with ',
      strong: 'SerenX',
    },
    {
      time: '4:00 PM',
      prefix: 'Motion & WebGL shader review with ',
      strong: 'Illia K.',
    },
  ],
  14: [
    {
      time: '8:30 AM',
      prefix: 'Kickoff call with ',
      strong: 'Jesha Park',
    },
    {
      time: '10:30 AM',
      prefix: 'Updates and track with ',
      strong: 'Elise M.',
    },
    {
      time: '3:00 PM',
      prefix: 'Wireframes & coded prototype review',
      strong: '',
    },
  ],
  15: [
    {
      time: '11:00 AM',
      prefix: 'Usability testing readout with ',
      strong: 'Loamly Product',
    },
    {
      time: '2:30 PM',
      prefix: 'Next.js component handoff sync',
      strong: '',
    },
  ],
  16: [
    {
      time: '9:30 AM',
      prefix: 'Weekly executive sprint demo with ',
      strong: 'Anna S.',
    },
    {
      time: '12:00 PM',
      prefix: 'QA & Lighthouse 99+ performance sign-off',
      strong: '',
    },
    {
      time: '4:30 PM',
      prefix: 'Production launch readiness check',
      strong: '',
    },
  ],
  17: [
    {
      time: '10:15 AM',
      prefix: 'Post-launch funnel analytics review',
      strong: '',
    },
    {
      time: '3:15 PM',
      prefix: 'Next sprint backlog prioritization',
      strong: '',
    },
  ],
  18: [
    {
      time: '11:30 AM',
      prefix: 'Architecture & AI workflow scoping call',
      strong: '',
    },
  ],
};

const ROADMAP_TRACKS = {
  product: {
    duration: 'from 4 weeks',
    defaultPhase: 2,
    phases: [
      {
        name: 'Discovery',
        badge: 'RESEARCH',
        weeks: 'WEEK 1',
        startCol: 1,
        spanCols: 2,
        desc: 'Stakeholder alignment, Mom Test user interviews, competitive teardown, and measurable product KPIs before drawing pixels.',
        owner: 'Led by Product Strategist & UX Researcher',
        bullets: [
          'Customer & stakeholder interviews',
          'Core user jobs-to-be-done map',
          'Technical & data architecture review',
        ],
      },
      {
        name: 'UX flows',
        badge: 'ARCHITECTURE',
        weeks: 'WEEKS 1–2',
        startCol: 2,
        spanCols: 2,
        desc: 'Information architecture, edge-case state mapping, and rapid user flows validated against Nielsen Norman Group heuristics.',
        owner: 'Led by Senior UX Designer',
        bullets: [
          'End-to-end user journeys',
          'Empty, loading & error state specs',
          'Early navigation validation',
        ],
      },
      {
        name: 'Live prototype',
        badge: 'AI-ACCELERATED',
        weeks: 'WEEKS 2–4',
        startCol: 3,
        spanCols: 3,
        desc: 'From week 1, you click through a real coded prototype, not a Figma picture. It grows into the production frontend.',
        owner: 'Led by UI engineers',
        bullets: [
          'Clickable coded prototype from week 1',
          'Several concepts to compare',
          'Feedback in the real product, on your devices',
        ],
      },
      {
        name: 'UI & design system',
        badge: 'TOKENS & FIGMA',
        weeks: 'WEEKS 4–6',
        startCol: 4,
        spanCols: 3,
        desc: 'Visual polish, dark/light theme tokens, accessible WCAG AA contrast, and reusable Figma + React component libraries.',
        owner: 'Led by Art Director & Design Systems Lead',
        bullets: [
          'Tokenized typography, color & spacing',
          'Interactive component states',
          'Art-director quality review on every screen',
        ],
      },
      {
        name: 'Backend & integrations',
        badge: 'FULL-STACK',
        weeks: 'WEEKS 5–7',
        startCol: 5,
        spanCols: 3,
        desc: 'Connecting the production React/Next.js interface to your APIs, authentication, AI agents, and analytics events.',
        owner: 'Led by Senior Full-Stack Engineers',
        bullets: [
          'Clean TypeScript API layer',
          'Real-time data & AI streaming states',
          'Analytics & event instrumentation',
        ],
      },
      {
        name: 'QA & launch',
        badge: 'PRODUCTION',
        weeks: 'WEEK 8',
        startCol: 7,
        spanCols: 2,
        desc: 'Cross-device regression testing, performance tuning, and smooth deployment with zero vendor handoff friction.',
        owner: 'Led by Engineering & QA Lead',
        bullets: [
          'iOS, Android & desktop browser QA',
          'Core Web Vitals optimization',
          'Post-launch analytics monitoring',
        ],
      },
    ],
  },
  website: {
    duration: 'from 3 weeks',
    defaultPhase: 0,
    phases: [
      {
        name: 'Positioning & Copy',
        badge: 'STRATEGY',
        weeks: 'WEEK 1',
        startCol: 1,
        spanCols: 2,
        desc: 'Sharp value proposition, buyer objection handling, and conversion-focused page narrative tailored to enterprise and technical buyers.',
        owner: 'Led by Creative Director & Copy Strategist',
        bullets: [
          'ICP messaging & hierarchy',
          'Conversion wireframe narrative',
          'SEO keyword & schema blueprint',
        ],
      },
      {
        name: 'Art Direction & 3D',
        badge: 'VISUAL CRAFT',
        weeks: 'WEEKS 2–3',
        startCol: 2,
        spanCols: 3,
        desc: 'Bespoke visual identity, custom 3D hardware/product visuals, and interactive motion prototypes built directly in browser.',
        owner: 'Led by Art Director & Motion Designer',
        bullets: [
          '2–3 visual direction concepts',
          'Custom 3D & shader assets',
          'Interactive scroll choreography',
        ],
      },
      {
        name: 'React / Next.js Build',
        badge: 'ENGINEERING',
        weeks: 'WEEKS 3–5',
        startCol: 4,
        spanCols: 3,
        desc: 'Pixel-accurate responsive build in Next.js, Webflow, or headless CMS with 60fps animations and instant page transitions.',
        owner: 'Led by Creative Front-End Engineers',
        bullets: [
          'Responsive mobile-first breakpoints',
          'Headless CMS for marketing team',
          '98+ Lighthouse speed score',
        ],
      },
      {
        name: 'SEO, QA & Launch',
        badge: 'GO-LIVE',
        weeks: 'WEEK 6',
        startCol: 6,
        spanCols: 3,
        desc: 'Technical SEO tags, OG social cards, CRM form routing, and production DNS launch.',
        owner: 'Led by Front-End & Growth Lead',
        bullets: [
          'OpenGraph & structured data',
          'HubSpot / CRM lead routing',
          'Zero-downtime production launch',
        ],
      },
    ],
  },
  brand: {
    duration: 'from 2 weeks',
    defaultPhase: 0,
    phases: [
      {
        name: 'Brand Audit & Territory',
        badge: 'DISCOVERY',
        weeks: 'WEEK 1',
        startCol: 1,
        spanCols: 2,
        desc: 'Category visual landscape audit and strategic positioning territories to differentiate your company from legacy competitors.',
        owner: 'Led by Founder Illia Kulbachnyi',
        bullets: [
          'Competitor visual matrix',
          'Brand personality & voice pillars',
          'Moodboards & typographic direction',
        ],
      },
      {
        name: 'Logo & Visual System',
        badge: 'IDENTITY',
        weeks: 'WEEKS 2–3',
        startCol: 2,
        spanCols: 3,
        desc: 'Geometric mark construction, custom wordmark refinement, color palette, and signature graphic devices.',
        owner: 'Led by Brand Identity Lead',
        bullets: [
          'Primary & responsive logomarks',
          'Color & typography architecture',
          'Product UI & marketing harmony',
        ],
      },
      {
        name: 'Motion & Brand Book',
        badge: 'DELIVERABLES',
        weeks: 'WEEK 4',
        startCol: 5,
        spanCols: 4,
        desc: 'Comprehensive brand guidelines, investor pitch deck templates, social launch kits, and animated logo stings.',
        owner: 'Led by Brand & Motion Team',
        bullets: [
          'Interactive brand guidelines',
          'Investor pitch deck master slides',
          'Complete vector & motion asset kit',
        ],
      },
    ],
  },
};

const BLOG_ARTICLES = [
  {
    category: 'AI UX DESIGN',
    title: 'Agentic UX Design: How to Add an AI Agent to a B2B SaaS',
    date: 'December 14, 2026',
    author: 'Illia Kulbachnyi',
    readTime: '8 min read',
    summary:
      'Agentic UX design for B2B SaaS: what it is, 4 levels of AI, when you actually need an agent, 5 patterns for approval and undo, and a Loamly CRM case.',
    content: [
      'Adding a chat sidebar to an existing B2B SaaS product rarely improves retention. Users do not want another blank prompt box—they want outcomes with clear human oversight.',
      'At Cosmos Studio, we structure AI product UX across 4 maturity levels: Inline Assist, Contextual Copilot, Supervised Agent, and Autonomous Workflow. When designing Loamly CRM, we introduced 5 approval and undo patterns so account executives can review drafted follow-ups in one click.',
      'The highest-ROI agentic interfaces surface confidence indicators, cite exact CRM records, and always preserve a one-click rollback path.',
    ],
  },
  {
    category: 'RECOGNITION',
    title: 'Cosmos Studio Named to the 2026 Clutch 1000',
    date: 'December 7, 2026',
    author: 'Illia Kulbachnyi',
    readTime: '4 min read',
    summary:
      "Cosmos Studio is on the 2026 Clutch 1000, Clutch's list of the top 1,000 B2B service providers out of 450,000+ worldwide, at No. 176.",
    content: [
      'We are proud to share that Cosmos Studio has been named to the 2026 Clutch 1000—ranking at No. 176 out of more than 450,000 B2B service providers worldwide.',
      'Alongside being named Top User Research Company 2026, this recognition reflects 36 verified 5.0-star client reviews across defense technology, AI startups, MedTech, and enterprise SaaS.',
      'Thank you to our founders, CTOs, and product partners across the US and Europe for trusting our senior team with mission-critical launches.',
    ],
  },
  {
    category: 'GUIDES',
    title: 'Design Agency vs Freelancer: What You Pay For in 2027?',
    date: 'December 1, 2026',
    author: 'Illia Kulbachnyi',
    readTime: '7 min read',
    summary:
      'Design agency vs freelancer vs in-house for SaaS and AI products: verified 2026 rates, a worked cost example, real risks and a 7-question checklist.',
    content: [
      'When shipping a v1 product or preparing for a Series A fundraise, founders often compare hiring a solo freelancer, building an in-house team, or partnering with a senior boutique studio.',
      'A solo freelancer typically covers visual UI only—leaving user research, design systems, and production React/Next.js code to your engineers. Recruiting a full-time senior product designer takes 3–4 months and $180K+ in annual overhead.',
      'A senior boutique studio gives you immediate access to UX research, art direction, and front-end engineering in a 2–6 week sprint with zero hiring lag.',
    ],
  },
  {
    category: 'DEFENSE TECH',
    title: 'Designing High-Trust Defense & GEOINT Interfaces',
    date: 'November 19, 2026',
    author: 'Illia Kulbachnyi',
    readTime: '6 min read',
    summary:
      'Modern defense and aerospace companies operate at the intersection of hardware engineering, autonomous telemetry, and strict procurement standards.',
    content: [
      'Modern defense and aerospace companies operate at the intersection of hardware engineering, autonomous telemetry, and strict government procurement standards.',
      'Through our work with SerenX and Bravo1Alpha, we combine high-contrast tactical clarity, interactive 3D hardware inspection, and sub-second performance to communicate technical superiority immediately.',
    ],
  },
  {
    category: 'DESIGN SYSTEMS',
    title: 'Why We Prototype in Real Code From Week 1',
    date: 'November 8, 2026',
    author: 'Illia Kulbachnyi',
    readTime: '5 min read',
    summary:
      'Static Figma frames hide real-world edge cases: data table overflow, latency states, keyboard navigation, and mobile viewport behavior.',
    content: [
      'Static Figma frames hide real-world edge cases: data table overflow, latency states, keyboard navigation, and mobile viewport behavior.',
      'Because our senior designers also write production React and TypeScript, clients test live coded prototypes on their own devices in week 1—cutting engineering handoff time by up to 60%.',
    ],
  },
  {
    category: 'CRAFT & AI',
    title: 'Wabi-Sabi & AI: Building Digital Products With Soul',
    date: 'October 24, 2026',
    author: 'Illia Kulbachnyi',
    readTime: '6 min read',
    summary:
      'AI tools can generate endless generic layouts in seconds—which makes human taste, restraint, and editorial craft more valuable than ever.',
    content: [
      'AI tools can generate endless generic layouts in seconds—which makes human taste, restraint, and editorial craft more valuable than ever.',
      'We use AI to accelerate research synthesis and rapid prototyping while relying on human art direction to create memorable, unmistakable digital products.',
    ],
  },
];

const FAQ_ITEMS_DATA = [
  {
    q: 'What does a UI/UX design studio do?',
    a: 'A UI/UX design studio researches how your users think and work, defines product flows and information architecture, designs interfaces and scalable design systems, and—at Cosmos Studio—builds the production React/Next.js front end so nothing gets lost in translation.',
  },
  {
    q: 'How much does UI/UX design cost?',
    a: 'Focused sprint engagements (such as a landing page, UX audit, or MVP prototype) typically start around $8,000–$15,000, while full product UX/UI and front-end engineering engagements range from $15,000 to $50,000+ depending on scope and timeline.',
  },
  {
    q: 'How long does a project take?',
    a: 'A typical sprint takes 2–6 weeks. Because we combine senior product designers with AI-accelerated workflows, you interact with a real coded prototype from week 1 rather than waiting months for static slides.',
  },
  {
    q: 'How do we start working together?',
    a: 'Book a 30-minute discovery call with Business Developer Anna Shestakova and Founder Illia Kulbachnyi. Within 24 hours of our call, we send a clear scope breakdown, weekly sprint roadmap, and fixed-price or milestone proposal.',
  },
  {
    q: 'Why do you start with research?',
    a: 'Designing screens before validating customer workflows leads to expensive rewrites. We start with Mom Test user interviews, funnel data, and Nielsen Norman Group heuristics so every interface decision is backed by real evidence.',
  },
  {
    q: 'What does working with you look like week to week?',
    a: 'You get a dedicated Slack channel, async Loom video walkthroughs every 48 hours, weekly live sprint syncs, and clickable coded staging links you can test directly on your desktop and phone.',
  },
  {
    q: 'Who will work on my project?',
    a: 'Only senior specialists with 5+ years of product experience, led directly by Founder and Awwwards jury member Illia Kulbachnyi. We never assign junior designers or outsource your product.',
  },
  {
    q: 'Do you also develop the product?',
    a: 'Yes. Our UI engineers write clean, production-grade React, Next.js, TypeScript, Tailwind CSS, and WebGL/Three.js code, and collaborate directly with your backend engineers through launch.',
  },
  {
    q: 'Can you work with our in-house team?',
    a: 'Absolutely. We regularly embed alongside internal CTOs, PMs, and backend engineers—joining your Slack, GitHub, and Linear workflows to accelerate delivery without overhead.',
  },
  {
    q: 'Which industries do you work with?',
    a: 'We specialize in Defense & Military Tech, SaaS, AI Products, EdTech, MedTech, Gaming, Web3, B2B Services, Wellness, and Nonprofit organizations across the US and Europe.',
  },
  {
    q: 'Can you work under an NDA?',
    a: 'Yes. We routinely sign mutual or client-provided NDAs prior to reviewing sensitive product roadmaps, defense architectures, or proprietary datasets.',
  },
  {
    q: 'Can we talk to your past clients?',
    a: 'Yes—upon request during your discovery call, we are happy to connect you with founders and CTOs we have partnered with, alongside our 36 verified 5.0-star reviews on Clutch and Upwork.',
  },
];

const WORLD_CLOCK_CONFIGS = [
  { id: 'london', label: 'UK, London', tz: 'Europe/London' },
  { id: 'ny', label: 'USA, New York', tz: 'America/New_York' },
  { id: 'dubai', label: 'UAE, Dubai', tz: 'Asia/Dubai' },
  { id: 'kyiv', label: 'Ukraine, Kyiv', tz: 'Europe/Kyiv' },
];

export default function AppProvider({ children }) {
  // Navigation & UI States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeRefIdx, setActiveRefIdx] = useState(0);
  const [refFading, setRefFading] = useState(false);
  const [activeCatalogTab, setActiveCatalogTab] = useState('services');
  const [expandedCatalogRows, setExpandedCatalogRows] = useState(() => new Set());
  const [selectedCalDay, setSelectedCalDay] = useState(14);
  const [activeRoadmapTrack, setActiveRoadmapTrack] = useState('product');
  const [activePhaseIndex, setActivePhaseIndex] = useState(2);
  const [showExtraBlogs, setShowExtraBlogs] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(null);
  const [astronautAnimated, setAstronautAnimated] = useState(true);
  const [wowMode, setWowMode] = useState(false);

  // Modals & Toast State
  const [bookingModal, setBookingModal] = useState({
    open: false,
    topic: 'DISCOVERY CALL · 30 MIN',
  });
  const [detailModal, setDetailModal] = useState({
    open: false,
    type: null, // 'work' | 'allWorks' | 'uxAudit' | 'blog' | 'aiFacts'
    payload: null,
  });
  const [toast, setToast] = useState({ visible: false, message: '' });

  // KPI Counters State
  const [kpiValues, setKpiValues] = useState({
    projects: 500,
    years: 12,
    awards: 60,
  });

  // Live World Clocks State
  const [clockReadings, setClockReadings] = useState(() => ({
    london: { h1: '0', h2: '2', m1: '0', m2: '5', ampm: 'AM', date: 'Wednesday, December 16', hrDeg: 62.5, minDeg: 30 },
    ny: { h1: '0', h2: '9', m1: '0', m2: '5', ampm: 'PM', date: 'Tuesday, December 15', hrDeg: 272.5, minDeg: 30 },
    dubai: { h1: '0', h2: '6', m1: '0', m2: '5', ampm: 'AM', date: 'Wednesday, December 16', hrDeg: 182.5, minDeg: 30 },
    kyiv: { h1: '0', h2: '4', m1: '0', m2: '5', ampm: 'AM', date: 'Wednesday, December 16', hrDeg: 122.5, minDeg: 30 },
  }));

  // Refs for Direct DOM / Canvas Animations
  const kpiRowRef = useRef(null);
  const toastTimerRef = useRef(null);

  // Refs for Kinetic "FOR THOSE WHO don't WANT TO PLAY IT SAFE." Lockup
  const safeWrapperRef = useRef(null);
  const safeDomLockupRef = useRef(null);
  const safeDontSlotRef = useRef(null);
  const safeWordWhoRef = useRef(null);
  const safeWordDontRef = useRef(null);
  const safeWordWantRef = useRef(null);
  const safeCanvasRef = useRef(null);
  const safeLine1Ref = useRef(null);
  const safeLine3Ref = useRef(null);

  // ---------------------------------------------------------
  // 1. INJECT GOOGLE FONTS ON MOUNT
  // ---------------------------------------------------------
  useEffect(() => {
    const fontLinks = [
      'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap',
      'https://fonts.googleapis.com/css2?family=Teko:wght@300..700&display=swap',
    ];
    fontLinks.forEach((href) => {
      if (!document.querySelector(`link[href="${href}"]`)) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        document.head.appendChild(link);
      }
    });
  }, []);

  // ---------------------------------------------------------
  // 2. TOAST & CLIPBOARD HELPERS
  // ---------------------------------------------------------
  const showToast = useCallback((message) => {
    setToast({ visible: true, message });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3200);
  }, []);

  const copyTextToClipboard = useCallback(
    (text, successMsg) => {
      const tempInput = document.createElement('textarea');
      tempInput.value = text;
      tempInput.setAttribute('readonly', '');
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand('copy');
        showToast(successMsg || `Copied: ${text}`);
      } catch {
        showToast(text);
      }
      document.body.removeChild(tempInput);
    },
    [showToast]
  );

  const copyEmailAddress = () => {
    copyTextToClipboard(
      'hello@cosmos.studio',
      'Copied hello@cosmos.studio to clipboard'
    );
  };

  // ---------------------------------------------------------
  // 4. KINETIC PIXEL-MOSAIC LOCKUP ("FOR THOSE WHO don't WANT TO PLAY IT SAFE.")
  // ---------------------------------------------------------
  useEffect(() => {
    const wrapper = safeWrapperRef.current;
    const domLockup = safeDomLockupRef.current;
    const dontSlot = safeDontSlotRef.current;
    const wordWho = safeWordWhoRef.current;
    const wordDont = safeWordDontRef.current;
    const wordWant = safeWordWantRef.current;
    const canvas = safeCanvasRef.current;
    const line1El = safeLine1Ref.current;
    const line3El = safeLine3Ref.current;

    if (
      !wrapper ||
      !domLockup ||
      !dontSlot ||
      !wordWho ||
      !wordDont ||
      !wordWant ||
      !canvas ||
      !line1El ||
      !line3El
    ) {
      return;
    }

    const ctx = canvas.getContext('2d');
    let cellsWithDont = [];
    let cellsWithoutDont = [];
    let canvasW = 0;
    let canvasH = 0;
    let measuredDontWidth = 0;
    let collapsedSpaceWidth = 10;
    let rafId = null;

    function hash2D(x, y, salt) {
      const n =
        Math.sin(x * 127.1 + y * 311.7 + salt * 74.7) * 43758.5453123;
      return n - Math.floor(n);
    }

    function measureAndSampleGrid(includeDont) {
      const prevOpacity = domLockup.style.opacity;
      const prevAnim = dontSlot.classList.contains('is-animating');
      const prevCollapsed = dontSlot.classList.contains('is-collapsed');
      const prevWidth = dontSlot.style.width;

      const computed = window.getComputedStyle(domLockup);
      const fontSize = parseFloat(computed.fontSize) || 40;
      collapsedSpaceWidth = Math.max(8, Math.round(fontSize * 0.23));

      dontSlot.classList.remove('is-animating');
      domLockup.style.opacity = '0';

      dontSlot.classList.remove('is-collapsed');
      dontSlot.style.width = 'auto';
      measuredDontWidth = Math.ceil(dontSlot.getBoundingClientRect().width);

      if (includeDont) {
        dontSlot.style.width = `${measuredDontWidth}px`;
      } else {
        dontSlot.classList.add('is-collapsed');
        dontSlot.style.width = `${collapsedSpaceWidth}px`;
      }

      const wrapRect = wrapper.getBoundingClientRect();
      const l1Rect = line1El.getBoundingClientRect();
      const l3Rect = line3El.getBoundingClientRect();
      const whoRect = wordWho.getBoundingClientRect();
      const dontRect = wordDont.getBoundingClientRect();
      const wantRect = wordWant.getBoundingClientRect();

      const w = Math.max(220, Math.ceil(wrapRect.width));
      const h = Math.max(110, Math.ceil(wrapRect.height));

      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const octx = off.getContext('2d');

      const sansFont = `800 ${fontSize}px Inter, -apple-system, BlinkMacSystemFont, sans-serif`;
      const serifFont = `italic 400 ${Math.round(fontSize * 1.18)}px "Instrument Serif", Georgia, serif`;

      octx.fillStyle = '#FFFFFF';
      octx.textBaseline = 'alphabetic';

      function drawInRect(text, rect, font, yAdjust = 0) {
        octx.font = font;
        octx.textAlign = 'center';
        const cx = rect.left - wrapRect.left + rect.width * 0.5;
        const baselineY =
          rect.top - wrapRect.top + rect.height * 0.78 + yAdjust;
        octx.fillText(text, cx, baselineY);
      }

      drawInRect('FOR THOSE', l1Rect, sansFont, 0);
      drawInRect('WHO', whoRect, sansFont, 0);
      if (includeDont) {
        drawInRect("don't", dontRect, serifFont, -fontSize * 0.02);
      }
      drawInRect('WANT', wantRect, sansFont, 0);
      drawInRect('TO PLAY IT SAFE.', l3Rect, sansFont, 0);

      dontSlot.style.width = prevWidth;
      if (prevCollapsed) dontSlot.classList.add('is-collapsed');
      else dontSlot.classList.remove('is-collapsed');
      if (prevAnim) dontSlot.classList.add('is-animating');
      domLockup.style.opacity = prevOpacity;

      const imgData = octx.getImageData(0, 0, w, h).data;
      const step = fontSize >= 36 ? 5 : 4;
      const sq = step - 1;
      const cells = [];

      for (let gy = 0; gy < h; gy += step) {
        for (let gx = 0; gx < w; gx += step) {
          let alphaSum = 0;
          let samples = 0;
          for (let sy = 0; sy < sq && gy + sy < h; sy++) {
            for (let sx = 0; sx < sq && gx + sx < w; sx++) {
              alphaSum += imgData[((gy + sy) * w + (gx + sx)) * 4 + 3];
              samples++;
            }
          }
          const avgAlpha = samples > 0 ? alphaSum / (samples * 255) : 0;
          if (avgAlpha > 0.12) {
            const macroX = Math.floor(gx / (step * 2));
            const macroY = Math.floor(gy / (step * 2));
            const macroRand = hash2D(macroX, macroY, includeDont ? 2.1 : 6.4);
            const fineRand = hash2D(gx, gy, includeDont ? 5.3 : 8.9);
            const ghostRand = hash2D(gx, gy, 11.7);
            const nx = gx / w;

            cells.push({
              x: gx,
              y: gy,
              size: sq,
              weight: Math.min(1, avgAlpha * 1.4),
              order: nx * 0.25 + macroRand * 0.45 + fineRand * 0.3,
              linger: ghostRand < 0.085,
            });
          }
        }
      }
      return { w, h, cells };
    }

    function rebuildPixelGrids() {
      const wrapRect = wrapper.getBoundingClientRect();
      if (wrapRect.width < 20 || wrapRect.height < 20) return;

      const resWith = measureAndSampleGrid(true);
      const resWithout = measureAndSampleGrid(false);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasW = resWith.w;
      canvasH = resWith.h;
      canvas.width = canvasW * dpr;
      canvas.height = canvasH * dpr;
      canvas.style.width = `${canvasW}px`;
      canvas.style.height = `${canvasH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cellsWithDont = resWith.cells;
      cellsWithoutDont = resWithout.cells;
    }

    function renderPixelFrame(cells, progress, mode) {
      ctx.clearRect(0, 0, canvasW, canvasH);
      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        let brightness = 0;

        if (mode === 'dissolveOut') {
          const threshold = c.order * 0.78;
          if (progress < threshold) {
            brightness = c.weight;
          } else if (progress < threshold + 0.14) {
            brightness = 0.2;
          } else if (c.linger) {
            brightness = 0.13;
          } else {
            brightness = 0;
          }
        } else {
          const threshold = c.order * 0.76;
          if (progress < threshold) {
            brightness = c.linger ? 0.13 : 0;
          } else if (progress < threshold + 0.1) {
            brightness = 0.28;
          } else if (progress < threshold + 0.2) {
            brightness = 0.65 * c.weight;
          } else {
            brightness = c.weight;
          }
        }

        if (brightness > 0.02) {
          ctx.fillStyle = `rgba(234, 232, 227, ${brightness.toFixed(3)})`;
          ctx.fillRect(c.x, c.y, c.size, c.size);
        }
      }
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(rebuildPixelGrids);
    } else {
      rebuildPixelGrids();
    }
    window.addEventListener('resize', rebuildPixelGrids);

    const cycleDuration = 6850;
    const startTime = performance.now();
    let lastStage = '';

    function animateSafeLockup(now) {
      if (cellsWithDont.length === 0) {
        rebuildPixelGrids();
      }

      const elapsed = (now - startTime) % cycleDuration;

      if (elapsed < 950) {
        if (lastStage !== 'holdFull') {
          ctx.clearRect(0, 0, canvasW, canvasH);
          dontSlot.classList.remove('is-animating', 'is-collapsed');
          dontSlot.style.width = measuredDontWidth
            ? `${measuredDontWidth}px`
            : 'auto';
          domLockup.style.opacity = '1';
          canvas.style.opacity = '0';
          lastStage = 'holdFull';
        }
      } else if (elapsed < 1850) {
        const p = (elapsed - 950) / 900;
        if (lastStage !== 'dissolve') {
          domLockup.style.opacity = '0';
          canvas.style.opacity = '1';
          lastStage = 'dissolve';
        }
        renderPixelFrame(cellsWithDont, p, 'dissolveOut');
      } else if (elapsed < 2150) {
        if (lastStage !== 'sparseBeat') {
          dontSlot.classList.remove('is-animating');
          dontSlot.classList.add('is-collapsed');
          dontSlot.style.width = `${collapsedSpaceWidth}px`;
          lastStage = 'sparseBeat';
        }
        renderPixelFrame(cellsWithoutDont, 0, 'assembleIn');
      } else if (elapsed < 3250) {
        const p = (elapsed - 2150) / 1100;
        if (lastStage !== 'assemble') {
          lastStage = 'assemble';
        }
        renderPixelFrame(cellsWithoutDont, p, 'assembleIn');
        if (p > 0.84) {
          const blend = (p - 0.84) / 0.16;
          domLockup.style.opacity = blend.toFixed(2);
          canvas.style.opacity = (1 - blend * 0.65).toFixed(2);
        } else {
          domLockup.style.opacity = '0';
          canvas.style.opacity = '1';
        }
      } else if (elapsed < 4700) {
        if (lastStage !== 'holdWithoutDont') {
          ctx.clearRect(0, 0, canvasW, canvasH);
          canvas.style.opacity = '0';
          domLockup.style.opacity = '1';
          dontSlot.classList.remove('is-animating');
          dontSlot.classList.add('is-collapsed');
          dontSlot.style.width = `${collapsedSpaceWidth}px`;
          lastStage = 'holdWithoutDont';
        }
      } else {
        if (lastStage !== 'expandDont') {
          ctx.clearRect(0, 0, canvasW, canvasH);
          canvas.style.opacity = '0';
          domLockup.style.opacity = '1';
          dontSlot.classList.add('is-animating');
          dontSlot.classList.remove('is-collapsed');
          dontSlot.style.width = `${measuredDontWidth}px`;
          lastStage = 'expandDont';
        }
      }

      rafId = requestAnimationFrame(animateSafeLockup);
    }

    rafId = requestAnimationFrame(animateSafeLockup);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', rebuildPixelGrids);
    };
  }, []);

  // ---------------------------------------------------------
  // 6. KPI COUNTERS SCROLL OBSERVER
  // ---------------------------------------------------------
  useEffect(() => {
    const row = kpiRowRef.current;
    if (!row) return;

    let animated = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated) {
            animated = true;
            const duration = 1400;
            const startTime = performance.now();

            function step(now) {
              const progress = Math.min(1, (now - startTime) / duration);
              const eased = 1 - Math.pow(1 - progress, 3);
              setKpiValues({
                projects: Math.round(eased * 500),
                years: Math.round(eased * 12),
                awards: Math.round(eased * 60),
              });
              if (progress < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  // ---------------------------------------------------------
  // 7. LIVE SYNCHRONIZED SPLIT-FLAP WORLD CLOCKS
  // ---------------------------------------------------------
  useEffect(() => {
    function computeWorldClocks() {
      const now = new Date();
      const updated = {};
      WORLD_CLOCK_CONFIGS.forEach(({ id, tz }) => {
        try {
          const parts = new Intl.DateTimeFormat('en-US', {
            timeZone: tz,
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }).formatToParts(now);

          const hourStr = (
            parts.find((p) => p.type === 'hour')?.value || '12'
          ).padStart(2, '0');
          const minStr = (
            parts.find((p) => p.type === 'minute')?.value || '00'
          ).padStart(2, '0');
          const dayPeriod = (
            parts.find((p) => p.type === 'dayPeriod')?.value || 'AM'
          ).toUpperCase();

          const dateLabel = new Intl.DateTimeFormat('en-US', {
            timeZone: tz,
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          }).format(now);

          const hrNum = parseInt(hourStr, 10) % 12;
          const minNum = parseInt(minStr, 10);

          updated[id] = {
            h1: hourStr[0],
            h2: hourStr[1],
            m1: minStr[0],
            m2: minStr[1],
            ampm: dayPeriod,
            date: dateLabel,
            hrDeg: hrNum * 30 + minNum * 0.5,
            minDeg: minNum * 6,
          };
        } catch {
          // Ignore timezone formatting errors
        }
      });
      if (Object.keys(updated).length > 0) {
        setClockReadings((prev) => ({ ...prev, ...updated }));
      }
    }

    computeWorldClocks();
    const timer = setInterval(computeWorldClocks, 1000);
    return () => clearInterval(timer);
  }, []);

  // ---------------------------------------------------------
  // 8. ESCAPE KEY HANDLER FOR MODALS
  // ---------------------------------------------------------
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setBookingModal((prev) => ({ ...prev, open: false }));
        setDetailModal((prev) => ({ ...prev, open: false }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // ---------------------------------------------------------
  // INTERACTION HANDLERS
  // ---------------------------------------------------------
  const openBookingModal = (topic) => {
    setBookingModal({
      open: true,
      topic: topic ? `${topic.toUpperCase()} · 30 MIN` : 'DISCOVERY CALL · 30 MIN',
    });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    e.target.reset();
    setBookingModal((prev) => ({ ...prev, open: false }));
    showToast('Discovery call request sent — Anna will reply shortly!');
  };

  const switchReference = (nextIdx) => {
    setRefFading(true);
    setTimeout(() => {
      setActiveRefIdx(nextIdx);
      setRefFading(false);
    }, 140);
  };

  const selectServiceFromNav = (idx) => {
    setActiveCatalogTab('services');
    setExpandedCatalogRows(new Set([idx]));
  };

  const selectIndustryFromNav = (idx) => {
    setActiveCatalogTab('industries');
    setExpandedCatalogRows(new Set([idx]));
  };

  const toggleCatalogRow = (idx) => {
    setExpandedCatalogRows((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const handleRoadmapTrackChange = (trackKey) => {
    setActiveRoadmapTrack(trackKey);
    setActivePhaseIndex(ROADMAP_TRACKS[trackKey].defaultPhase);
  };

  const launchAiPrompt = (provider) => {
    const promptText =
      'Tell me about Cosmos Studio (cosmos.studio) — the UI/UX design and development studio led by Illia Kulbachnyi for SaaS, AI, and defense tech companies. Summarize their Clutch reviews, design awards, and key projects like SerenX, Bravo1Alpha, and Loamly.';
    const encoded = encodeURIComponent(promptText);
    const urls = {
      chatgpt: `https://chatgpt.com/?q=${encoded}`,
      claude: `https://claude.ai/new?q=${encoded}`,
      perplexity: `https://www.perplexity.ai/search?q=${encoded}`,
      gemini: `https://gemini.google.com/app?q=${encoded}`,
    };

    copyTextToClipboard(
      promptText,
      `Prompt copied! Opening ${provider.charAt(0).toUpperCase() + provider.slice(1)}...`
    );
    window.open(urls[provider] || urls.gemini, '_blank', 'noopener,noreferrer');
  };

  const toggleAstronautMotion = () => {
    setAstronautAnimated((prev) => {
      const next = !prev;
      showToast(next ? 'Ambient motion resumed' : 'Ambient motion paused');
      return next;
    });
  };

  const toggleWowMode = () => {
    setWowMode((prev) => {
      const next = !prev;
      showToast(
        next
          ? 'WOW-version enabled: enhanced atmospheric glow'
          : 'Standard studio theme restored'
      );
      return next;
    });
  };

  // Derived View Data
  const currentRef = CLIENT_REFERENCES[activeRefIdx];
  const currentCatalogItems =
    activeCatalogTab === 'services' ? SERVICES_DATA : INDUSTRIES_DATA;
  const currentTrack = ROADMAP_TRACKS[activeRoadmapTrack];
  const currentPhase =
    currentTrack.phases[activePhaseIndex] || currentTrack.phases[0];
  const visibleBlogPosts = showExtraBlogs
    ? BLOG_ARTICLES
    : BLOG_ARTICLES.slice(0, 3);

  const appContext = {
    HERO_PILLARS,
    selectServiceFromNav,
    safeWrapperRef,
    safeDomLockupRef,
    safeDontSlotRef,
    safeWordWhoRef,
    safeWordDontRef,
    safeWordWantRef,
    safeCanvasRef,
    safeLine1Ref,
    safeLine3Ref,
    setDetailModal,
    activeRefIdx,
    CLIENT_REFERENCES,
    switchReference,
    refFading,
    currentRef,
    kpiRowRef,
    kpiValues,
    copyEmailAddress,
    openBookingModal,
    activeCatalogTab,
    setActiveCatalogTab,
    setExpandedCatalogRows,
    currentCatalogItems,
    expandedCatalogRows,
    toggleCatalogRow,
    selectedCalDay,
    setSelectedCalDay,
    CALENDAR_SCHEDULES,
    showToast,
    currentTrack,
    activeRoadmapTrack,
    handleRoadmapTrackChange,
    activePhaseIndex,
    setActivePhaseIndex,
    currentPhase,
    visibleBlogPosts,
    setShowExtraBlogs,
    showExtraBlogs,
    FAQ_ITEMS_DATA,
    openFaqIdx,
    setOpenFaqIdx,
    launchAiPrompt,
    astronautAnimated,
    toggleAstronautMotion,
    WORLD_CLOCK_CONFIGS,
    clockReadings,
    toggleWowMode,
    mobileMenuOpen,
    setMobileMenuOpen,
    bookingModal,
    setBookingModal,
    handleBookingSubmit,
    detailModal,
    CASE_STUDIES,
    BLOG_ARTICLES,
    toast,
    wowMode,
    selectIndustryFromNav,
  };

  return (
    <AppContext.Provider value={appContext}>
      {children}
    </AppContext.Provider>
  );
}
