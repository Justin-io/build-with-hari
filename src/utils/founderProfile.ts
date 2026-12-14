/**
 * Authoritative 2026 Founder Identity & Master Achievement Register for Hari Nandan K.
 * Strictly separates 2026 achievements from earlier 2022-2025 recognition and
 * preserves factual distinctions between competition awards, delivered sessions,
 * software prototypes, and simulation-verified hardware research designs.
 */

export type AchievementCategoryId =
  | 'awards'
  | 'teaching'
  | 'hardware'
  | 'ai_software'
  | 'cybersecurity'
  | 'studolab'
  | 'earlier';

export interface HeadlineMetric {
  value: string;
  label: string;
  detail: string;
}

export interface AchievementItem {
  number: number;
  title: string;
  subtitle?: string;
  meta?: string;
  statusTag?: string;
  summary?: string;
  points: string[];
}

export interface AchievementCategory {
  id: AchievementCategoryId;
  tabLabel: string;
  sectionCode: string;
  heading: string;
  subheading: string;
  items: AchievementItem[];
}

export const FOUNDER_IDENTITY = {
  name: 'Hari Nandan K.',
  registerTitle: '2026 Annual Achievement Register',
  identityLine:
    'Engineering Innovator | AI & Data Science Developer | Hardware Systems Researcher | Technical Educator | Founder of STUDOLAB',
  headlineQuestion: 'Who Am I & Why Me?',
  shortBio:
    'When you work with BUILD WITH HARI, you are not hiring an anonymous freelancer or an AI prompt wrapper. You are working directly 1-on-1 with a national hackathon winner, two-time consecutive NASA Space Apps Global Nominee, hardware systems researcher, invited technical educator, and Founder of STUDOLAB.',
  credibilityQualification:
    'Credibility Note: This register clearly distinguishes competition results, participation, delivered teaching sessions, software prototypes, and simulation-verified research designs. It does not imply every experimental hardware design is physically fabricated or every software prototype is commercially deployed.',
  domains: [
    'Artificial Intelligence',
    'Data Science',
    'FPGA Engineering',
    'Embedded Systems',
    'Cybersecurity',
    'Robotics',
    'Hardware Research',
    'Technical Education',
    'Entrepreneurship',
  ],
} as const;

export const HEADLINE_METRICS_2026: HeadlineMetric[] = [
  {
    value: '2',
    label: 'First-Place Hackathon Wins',
    detail: "SINOVA'26 National & JAIN University Kochi (2026)",
  },
  {
    value: '1',
    label: 'Best AI/ML Solution Award',
    detail: 'YUKTHI 2026 National Hackathon for V.O.I.D.E.',
  },
  {
    value: '2',
    label: 'Consecutive NASA Global Nominations',
    detail: 'NASA Space Apps Challenge (2025-26)',
  },
  {
    value: '2',
    label: 'Documented Teaching Engagements',
    detail: 'GVHSS Chelari & IES College of Engineering (2026)',
  },
];

export const ACHIEVEMENT_CATEGORIES: AchievementCategory[] = [
  {
    id: 'awards',
    tabLabel: 'Awards & NASA',
    sectionCode: 'Section A',
    heading: 'Awards, Competitions & International Recognition',
    subheading: 'Verified 2026 national hackathon wins, AI/ML awards, and NASA Space Apps honors.',
    items: [
      {
        number: 1,
        title: "First Place: SINOVA'26 National-Level Intercollegiate Hackathon",
        meta: 'SCMS School of Technology and Management, Aluva | March 17-18, 2026',
        statusTag: '1st Place | ₹30,000 Prize',
        points: [
          'SCMS School of Technology and Management, Aluva.',
          'Held March 17-18, 2026.',
          'Reported prize: ₹30,000.',
        ],
      },
      {
        number: 2,
        title: 'Best AI/ML Solution: YUKTHI 2026',
        meta: 'Baselios Mathews II College of Engineering | September 18-19, 2026',
        statusTag: 'Best AI/ML Award',
        points: [
          'National-level hackathon at Baselios Mathews II College of Engineering.',
          'Held September 18-19, 2026.',
          'Team: HOPE-INT-CORE.',
          'Project: V.O.I.D.E.',
        ],
      },
      {
        number: 3,
        title: 'First Place: 24-Hour Hackathon, JAIN University, Kochi',
        meta: 'JAIN University, Kochi | 2026',
        statusTag: '1st Place | ₹15,000 Prize',
        points: [
          'Reported prize: ₹15,000.',
          'Teammates: Jannath K R and Amna Shareef.',
        ],
      },
      {
        number: 4,
        title: 'NASA Space Apps Challenge 2026: Global Nominee',
        meta: 'Thrissur Local Event | Team: HOPE INT CORE',
        statusTag: 'Global Nominee',
        points: [
          'Team: HOPE INT CORE.',
          'Thrissur Local Event.',
          'Challenge: Harmonization of MODIS and VIIRS Hot Spots.',
        ],
      },
      {
        number: 5,
        title: 'NASA Space Apps Challenge 2026: Galactic Problem Solver',
        meta: 'Individual Participation Recognition | 2026',
        statusTag: 'Certificate',
        points: [
          'Individual participation certificate.',
          'Recognised for outstanding participation and contribution.',
        ],
      },
      {
        number: 6,
        title: 'Second Consecutive NASA Space Apps Global Nomination',
        meta: '2025 & 2026 Consecutive Recognition',
        statusTag: '2-Year Streak',
        points: [
          '2025: BloomWatch Pro.',
          '2026: MODIS and VIIRS Hot Spots.',
          'Two consecutive years of Global Nominee recognition.',
        ],
      },
    ],
  },
  {
    id: 'teaching',
    tabLabel: 'Teaching & Talks',
    sectionCode: 'Section B',
    heading: 'Speaking Engagements, Workshops & Technical Education',
    subheading: 'Invited resource sessions, college workshops, live hardware demos, and developer mentorship.',
    items: [
      {
        number: 7,
        title: 'Invited Resource Person: Government Vocational Higher Secondary School, Chelari',
        meta: 'December 4, 2026 | Co-presenter: Aidan Tom Lawrence',
        statusTag: 'Invited Session',
        summary:
          'Returned to former higher secondary school as an invited resource person to deliver an Expert Interaction Session on IoT and Embedded Engineering.',
        points: [
          'Internet of Things, Embedded Systems, microcontrollers, and hardware prototyping.',
          'Robotics, Artificial Intelligence, and automotive technology.',
          'Engineering career opportunities and practical engineering applications.',
        ],
      },
      {
        number: 8,
        title: 'Technical Workshop Instructor: Portfolio Development & Vibe Coding',
        meta: 'October 16, 2026 | IES College of Engineering (Under IES IEDC)',
        statusTag: 'Workshop',
        summary: 'Co-conducted hands-on developer workshop with Amna Shareef under IES IEDC.',
        points: [
          'Git and GitHub workflows plus Vercel deployment.',
          'Portfolio development and AI-powered Vibe Coding.',
          'Building and deploying practical web applications.',
        ],
      },
      {
        number: 9,
        title: 'Live Hardware Demonstration & Engineering Awareness Session',
        meta: 'VHSE Chelari | 2026',
        statusTag: 'Live Demo',
        points: [
          'Demonstrated the possibilities of practical hardware engineering.',
          'Introduced students to project-based engineering education.',
          'Introduced STUDOLAB and its engineering vision.',
        ],
      },
      {
        number: 10,
        title: 'Google DevFest Chennai 2026: Developer Community Participation',
        meta: 'Chennai | 2026',
        statusTag: 'Community',
        points: [
          'Participated in the Google Developer Community event.',
          'Engaged with developers and technology enthusiasts.',
          'Shared technical experiences and interacted with aspiring developers.',
        ],
      },
      {
        number: 11,
        title: 'Peer Technical Mentorship & Knowledge Sharing',
        meta: 'Developer Community | 2026',
        statusTag: 'Mentorship',
        points: [
          'Publicly acknowledged for providing technical guidance, feedback, and ideas to younger developers.',
          'Informal mentorship through developer-community interactions.',
        ],
      },
    ],
  },
  {
    id: 'hardware',
    tabLabel: 'Hardware & R&D',
    sectionCode: 'Section C',
    heading: 'Hardware Engineering & Advanced Research Projects',
    subheading: 'Custom FPGA accelerators, multi-physics instrumentation research designs, and embedded boards.',
    items: [
      {
        number: 12,
        title: 'ORION-X R1.0: FPGA-Based Computing Accelerator',
        meta: 'KiCad 9.0.2 | 12-Layer Controlled-Impedance PCB',
        statusTag: 'Hardware Architecture',
        summary: 'Designed a custom FPGA computing and PCI Express accelerator architecture.',
        points: [
          'AMD Xilinx Kintex-7 XC7K160T FPGA with 162,240 logic cells and 600 DSP48E1 slices.',
          'PCIe Gen2 x4 interface and 1 GB DDR3L-1600 memory (6.4 GB/s theoretical bandwidth).',
          '12-layer controlled-impedance PCB designed in KiCad 9.0.2.',
        ],
      },
      {
        number: 13,
        title: 'MOSAIC-Σ: Autonomous Matter Intelligence Engine',
        meta: 'Multi-Physics Instrumentation Research Design',
        statusTag: 'Simulation-Verified Design',
        summary:
          'Experimental multi-physics instrumentation research design for non-destructive composite material inspection. Digitally developed and simulation-verified; physical fabrication and experimental validation remain future milestones.',
        points: [
          'Five integrated subsystems: CORE (Zynq UltraScale+ computing), WAVE (programmable electromagnetic metasurface), SENSE (ultrasonic, EIS, and microwave acquisition), RADAR (60-64 GHz FMCW surface metrology), and RESERVOIR (nonlinear analog physical reservoir computing).',
          'Bayesian Experimental Design, Expected Information Gain, automated measurement selection, FPGA RTL, embedded firmware, and multilayer PCB design and simulation.',
          'Reported simulation results include 50% fewer measurement steps against a fixed raster baseline.',
        ],
      },
      {
        number: 14,
        title: 'H-MARK-01: Custom Engineering Development Board',
        meta: 'ESP32-S3 | Four-Layer PCB Design Direction',
        statusTag: 'Hardware Design',
        points: [
          'ESP32-S3-based hardware architecture with integrated OLED display.',
          'Sensor integration, RGB LED, buzzer, and expansion interfaces.',
          'Four-layer PCB design direction.',
        ],
      },
    ],
  },
  {
    id: 'ai_software',
    tabLabel: 'AI & Software',
    sectionCode: 'Section D',
    heading: 'Artificial Intelligence & Software Engineering',
    subheading: 'Award-winning industrial AI systems, multi-architecture RAG suites, and local LLM prototypes.',
    items: [
      {
        number: 15,
        title: 'V.O.I.D.E.: Autonomous Industrial Intelligence System',
        meta: 'Best AI/ML Solution at YUKTHI 2026',
        statusTag: 'Award-Winning System',
        points: [
          'Industrial telemetry anomaly detection and equipment health monitoring.',
          'Multivariate statistical modelling with Mahalanobis-based contextual analysis and temporal anomaly persistence.',
          'Evidence-based AI reasoning paired with a Flutter engineering dashboard.',
        ],
      },
      {
        number: 16,
        title: 'Autonomous AI Data Scientist',
        meta: '21 Orchestration States | 10+ Modules | 46 Automated Tests',
        statusTag: 'AI Workbench',
        points: [
          '21 orchestration states, 10+ analytical modules, and 46 automated tests.',
          'SQL generation and validation, statistical analysis, and hypothesis testing.',
          'Anomaly detection, segmentation, and causal analysis.',
        ],
      },
      {
        number: 17,
        title: 'Six-Architecture RAG Evaluation Platform',
        meta: 'Comparative Retrieval & Grounding Benchmark Suite',
        statusTag: 'Evaluation Suite',
        points: [
          'Covers six architectures: Naive RAG, Hybrid RAG, Reranked RAG, Query-Rewrite RAG, GraphRAG, and Agentic RAG.',
          'Comparative retrieval and answer-quality evaluation.',
          'Grounding, citation, latency, cost, and security analysis.',
        ],
      },
      {
        number: 18,
        title: 'LexiQuery AI: Legal Document Intelligence',
        meta: 'FAISS + Hugging Face + Groq',
        statusTag: 'RAG Application',
        points: [
          'PDF processing with hierarchical document chunking and Hugging Face embeddings.',
          'FAISS semantic retrieval and Groq-powered generation with page-level source references.',
        ],
      },
      {
        number: 19,
        title: 'J.A.R.V.I.S. M1: Local Desktop AI Assistant',
        meta: 'Ollama + Llama 3.2 + Flask + Three.js',
        statusTag: 'Local LLM Prototype',
        points: [
          'Local LLM integration powered by Ollama and Llama 3.2 with voice-activated workflows.',
          'Flask, Socket.IO, Three.js visualisation, and Linux system interaction.',
        ],
      },
      {
        number: 20,
        title: 'AI-Powered Personalized Cold Email Generator',
        meta: 'Python + FastAPI + Next.js + OpenRouter',
        statusTag: 'Full-Stack AI',
        points: [
          'Automated prospect research, context extraction, and AI-powered personalized outreach.',
          'Python and FastAPI backend with Next.js frontend and OpenRouter integration.',
        ],
      },
    ],
  },
  {
    id: 'cybersecurity',
    tabLabel: 'Cybersecurity',
    sectionCode: 'Section E',
    heading: 'Cybersecurity & Distributed Systems',
    subheading: 'Automated open-source reconnaissance frameworks and encrypted peer-to-peer communication.',
    items: [
      {
        number: 21,
        title: 'Subdomain Enumerator: Automated Reconnaissance Framework',
        meta: 'Open-Source Security Tooling',
        statusTag: 'Security R&D',
        points: [
          'Passive subdomain discovery, DNS and HTTP probing, infrastructure pattern mutation, and recursive discovery.',
          'Automated security checks, AI-assisted analysis, and interactive HTML reporting.',
        ],
      },
      {
        number: 22,
        title: 'Chameleon: Peer-to-Peer Communication System',
        meta: 'WebRTC + AES-GCM 256 + Supabase Signalling',
        statusTag: 'Encrypted P2P',
        points: [
          'WebRTC communication with AES-GCM 256 encryption and Supabase signalling.',
          'Supports voice messages, image sharing, live audio and video.',
          'Experimental decoy interface and emergency wipe functionality.',
        ],
      },
    ],
  },
  {
    id: 'studolab',
    tabLabel: 'STUDOLAB',
    sectionCode: 'Section F',
    heading: 'Entrepreneurship, Leadership & STUDOLAB',
    subheading: 'Founding and architecting an engineering education and hardware innovation initiative.',
    items: [
      {
        number: 23,
        title: 'Founder: STUDOLAB',
        meta: 'Engineering Education & Hardware Innovation Initiative',
        statusTag: 'Founder',
        points: [
          'Founded an engineering education and hardware innovation initiative.',
          'Focused on IoT, Embedded Systems, Robotics, Electronics, and Hardware Development.',
        ],
      },
      {
        number: 24,
        title: 'STUDOLAB Product & Business Architecture',
        meta: 'Product + Education + Technology Model',
        statusTag: 'Strategy',
        points: [
          'Product + Education + Technology model.',
          'B2C, B2B, and B2B2C business directions.',
          'Engineering education and hardware innovation positioning.',
        ],
      },
      {
        number: 25,
        title: 'STUDOLAB Engineering Education Development',
        meta: 'Curriculum & Student Handbook',
        statusTag: 'Curriculum',
        points: [
          'IoT and embedded engineering curriculum and hardware-oriented practical learning initiatives.',
          'Student handbook and structured educational resources.',
        ],
      },
      {
        number: 26,
        title: 'STUDOLAB Organisational & Digital Infrastructure',
        meta: 'Supabase-Backed Operations Platform',
        statusTag: 'Systems',
        points: [
          'Team management architecture, department and organisational reporting.',
          'Growth and CRM workflows, finance and ecosystem management, and Supabase-backed application development.',
        ],
      },
    ],
  },
  {
    id: 'earlier',
    tabLabel: 'Earlier (2022-25)',
    sectionCode: 'Section G',
    heading: 'Earlier Achievements & Lifetime Record (2022 to 2025)',
    subheading: 'Maintained separately from 2026 records for clear chronological accuracy.',
    items: [
      {
        number: 27,
        title: '2022: Vocational Expo, Third Place',
        meta: '2022',
        statusTag: '3rd Place',
        points: ['Awarded Third Place at the 2022 Vocational Expo.'],
      },
      {
        number: 28,
        title: '2023: Vocational Expo, Second Place',
        meta: '2023',
        statusTag: '2nd Place',
        points: ['Awarded Second Place at the 2023 Vocational Expo.'],
      },
      {
        number: 29,
        title: '2024: Junior Software Developer Certification',
        meta: '2024',
        statusTag: 'Certification',
        points: ['Completed Junior Software Developer Certification in 2024.'],
      },
      {
        number: 30,
        title: '2025: NASA Space Apps Challenge, Global Nominee',
        meta: 'Team HOPE-INT-CORE | Project: BloomWatch Pro',
        statusTag: 'Global Nominee',
        points: [
          'Project: BloomWatch Pro.',
          'Team: HOPE-INT-CORE.',
        ],
      },
      {
        number: 31,
        title: '2025: NASA Space Apps Challenge, Thrissur Local Event',
        meta: 'Thrissur Local Event | Project: BloomWatch Pro',
        statusTag: 'Local 1st Place',
        points: [
          'Senior-level first-place result previously reported.',
          'Project: BloomWatch Pro.',
        ],
      },
      {
        number: 32,
        title: '2025: HOPE IoT Workshop & Summer Camp Initiatives',
        meta: '2025 Technical Education',
        statusTag: 'Education',
        points: [
          'IoT education workshop and IoT and AI summer camp.',
          'Four-week IoT Beta Camp curriculum.',
        ],
      },
    ],
  },
];
