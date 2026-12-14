export type SkillDomainId =
  | 'applied_ai'
  | 'systems_hardware'
  | 'scientific_space'
  | 'cybersecurity'
  | 'fullstack_products';

export interface CuratedProject {
  id: string;
  name: string;
  subtitle: string;
  domainId: SkillDomainId;
  domainLabel: string;
  tier: 'Substantial System' | 'Functional Application';
  featuredOnHome: boolean;
  summary: string;
  stack: string[];
  repoSlug: string;
  repoUrl: string;
  highlightNote?: string;
}

export interface SkillIdentity {
  id: SkillDomainId;
  label: string;
  shortLabel: string;
  axisIndex: number;
  /** Verified capability breadth score (0 to 100) derived from audited repo depth & production stack breadth */
  depthScore: number;
  verifiedRepoCount: number;
  headline: string;
  studentValue: string;
  coreTechnologies: string[];
  featuredProjectIds: string[];
}

export interface StackCapabilityRow {
  category: string;
  technologies: string;
  projectCount: number;
  proofSystems: string;
}

export interface PortfolioInventoryStats {
  publicRepositories: number;
  totalAccessibleRepositories: number;
  curatedFlagshipCount: number;
  technicalIdentitiesCount: number;
}

export const PORTFOLIO_INVENTORY_STATS: PortfolioInventoryStats = {
  publicRepositories: 86,
  totalAccessibleRepositories: 98,
  curatedFlagshipCount: 15,
  technicalIdentitiesCount: 5,
};

export const SKILL_IDENTITIES: SkillIdentity[] = [
  {
    id: 'applied_ai',
    label: 'Applied AI & Agentic Systems',
    shortLabel: 'Applied AI',
    axisIndex: 0,
    depthScore: 96,
    verifiedRepoCount: 14,
    headline: 'PyTorch, Graph Neural Networks, DuckDB analytics & multi-architecture RAG',
    studentValue:
      'Your AI/ML or Data Science project gets real statistical grounding, automated test suites, and explainable inference instead of brittle notebook copy-paste.',
    coreTechnologies: [
      'Python 3.13',
      'FastAPI',
      'PyTorch & PyG',
      'XGBoost',
      'DuckDB & SQLGlot',
      'Scikit-learn & SciPy',
      'Groq & Gemini',
    ],
    featuredProjectIds: ['astra', 'autonomous-ai-data-scientist', 'rag-eval-platform', 'fraudshield-ai'],
  },
  {
    id: 'systems_hardware',
    label: 'Systems & Hardware Engineering',
    shortLabel: 'Hardware & Systems',
    axisIndex: 1,
    depthScore: 92,
    verifiedRepoCount: 7,
    headline: 'FPGA PCIe architecture, real-time audio DSP, industrial digital twins & embedded firmware',
    studentValue:
      'Deep systems literacy from C/ESP-IDF firmware and KiCad multilayer PCBs to Python WebSocket telemetry pipelines ensures your IoT or systems project actually holds up under examiner scrutiny.',
    coreTechnologies: [
      'KiCad 9 & Multilayer PCB',
      'Kintex-7 FPGA & SystemVerilog',
      'C & ESP-IDF',
      'PySide6 & PortAudio DSP',
      'WebSockets & FastAPI',
      'Raspberry Pi & OpenCV',
    ],
    featuredProjectIds: ['voide', 'adnr-workstation', 'orion-x-r1', 'mosaic-sigma'],
  },
  {
    id: 'scientific_space',
    label: 'Scientific & Space Computing',
    shortLabel: 'Scientific & Space',
    axisIndex: 2,
    depthScore: 90,
    verifiedRepoCount: 6,
    headline: 'NASA satellite harmonization, 3D orbital visualization & reproducible physics pipelines',
    studentValue:
      'Proven across two consecutive NASA Space Apps Global Nominations, translating complex research papers and satellite datasets into clean, interactive visual platforms.',
    coreTechnologies: [
      'Astropy & Lightkurve',
      'Satellite.js & D3.js',
      'Three.js & R3F',
      'TensorFlow / LSTM',
      'PostgreSQL & Redis',
      'SymPy & h5py',
    ],
    featuredProjectIds: ['alex-nasa-modiis', 'afterlight-scascd', 'bloomwatch-pro'],
  },
  {
    id: 'cybersecurity',
    label: 'Cybersecurity Engineering',
    shortLabel: 'Cybersecurity',
    axisIndex: 3,
    depthScore: 86,
    verifiedRepoCount: 6,
    headline: 'Sigma-rule SIEM telemetry, Bayesian SOC consoles & local-first malware triage',
    studentValue:
      'Defensive security architecture, clean input validation, and structured telemetry pipelines built to professional security engineering practices.',
    coreTechnologies: [
      'Sigma Detection Rules',
      'FastAPI & SQLite',
      'Prometheus & Docker',
      'Bayesian Evidence Fusion',
      'React Flow & Recharts',
      'Static File Triage',
    ],
    featuredProjectIds: ['sentinel-x', 'aegis-x-soc'],
  },
  {
    id: 'fullstack_products',
    label: 'Full-Stack Product Engineering',
    shortLabel: 'Full-Stack Products',
    axisIndex: 4,
    depthScore: 94,
    verifiedRepoCount: 10,
    headline: 'React 19, TypeScript, real-time WebSockets, encrypted WebRTC & offline-first PWAs',
    studentValue:
      'Polished, responsive interfaces backed by typed Express/FastAPI APIs and real databases that run cleanly on your laptop during live college evaluations.',
    coreTechnologies: [
      'React 19 & TypeScript',
      'Vite 8 & Tailwind CSS 4',
      'Express & Node.js',
      'WebRTC & AES-GCM 256',
      'Supabase & PostgreSQL',
      'IndexedDB & PWA',
    ],
    featuredProjectIds: ['kaamnote', 'chameleon-p2p'],
  },
];

export const STACK_CAPABILITY_ROWS: StackCapabilityRow[] = [
  {
    category: 'Applied AI, ML & Graph Intelligence',
    technologies: 'Python 3.13 · PyTorch · PyTorch Geometric · XGBoost · Scikit-learn · Chronos · TensorFlow/LSTM',
    projectCount: 9,
    proofSystems: 'ASTRA, FraudShield AI, BLOOMWATCH-PRO, Autonomous AI Data Scientist',
  },
  {
    category: 'Backend APIs & Analytical Data Engines',
    technologies: 'FastAPI · Express · DuckDB · PostgreSQL · SQLite · SQLGlot · Redis · WebSockets',
    projectCount: 12,
    proofSystems: 'RAG Evaluation Platform, SENTINEL-X, V.O.I.D.E., KAAMNOTE',
  },
  {
    category: 'Modern Frontend, 3D & Data Visualization',
    technologies: 'React 19 · TypeScript · Vite 8 · Three.js · D3.js · Plotly · React Flow · Tailwind CSS 4',
    projectCount: 11,
    proofSystems: 'ALEX (NASA-MODIIS), AFTERLIGHT, AEGIS-X, Chameleon P2P',
  },
  {
    category: 'Hardware, FPGA, DSP & Edge Embedded',
    technologies: 'KiCad 9 · Kintex-7 FPGA · SystemVerilog · C / ESP-IDF · PySide6 · PortAudio · Raspberry Pi',
    projectCount: 6,
    proofSystems: 'ORION-X R1.0, MOSAIC-Σ, ADNR Workstation, NIKKI & AURA_AP',
  },
  {
    category: 'Defensive Security, Encryption & DevOps',
    technologies: 'Sigma Rules · Prometheus · Docker · WebRTC AES-GCM 256 · Static Malware Triage',
    projectCount: 5,
    proofSystems: 'SENTINEL-X, AEGIS-X, Q-SAFE, Chameleon P2P',
  },
];

/**
 * Curated 15 high-signal engineering repositories from Hari Nandan K.'s audited GitHub portfolio.
 * Deliberately excludes generic templates, third-party forks, incomplete repositories, and legacy experiments.
 */
export const CURATED_PROJECTS: CuratedProject[] = [
  // 1. Applied AI & Agentic Systems (4)
  {
    id: 'astra',
    name: 'ASTRA',
    subtitle: 'Astronomical Research & Exoplanet ML Platform',
    domainId: 'applied_ai',
    domainLabel: 'Applied AI & Agentic Systems',
    tier: 'Substantial System',
    featuredOnHome: true,
    summary:
      'Astronomical research platform for exoplanet detection, variable-star classification, and light-curve anomaly analysis combining astrophysics tooling with modern ML ensembles.',
    stack: ['Python 3.13', 'FastAPI', 'PyTorch', 'XGBoost', 'Astropy', 'Lightkurve', 'Chronos', 'UMAP', 'React', 'TypeScript'],
    repoSlug: 'ASTRA',
    repoUrl: 'https://github.com/Justin-io/ASTRA',
    highlightNote: 'Scientific ML + Time-Series Foundation Models',
  },
  {
    id: 'autonomous-ai-data-scientist',
    name: 'Autonomous AI Data Scientist',
    subtitle: 'Evidence-Backed Statistical Investigation Workbench',
    domainId: 'applied_ai',
    domainLabel: 'Applied AI & Agentic Systems',
    tier: 'Substantial System',
    featuredOnHome: false,
    summary:
      'Autonomous business-data investigation engine with 21 orchestration states, SQL validation, hypothesis testing, anomaly detection, causal analysis, and 46 automated tests.',
    stack: ['Python', 'FastAPI', 'DuckDB', 'SQLGlot', 'Pandas', 'SciPy', 'Scikit-learn', 'Plotly', 'React', 'TypeScript'],
    repoSlug: 'autonomous-ai-data-scientist',
    repoUrl: 'https://github.com/Justin-io/autonomous-ai-data-scientist',
    highlightNote: '46 Automated Tests · 21 Orchestration States',
  },
  {
    id: 'rag-eval-platform',
    name: 'Six-Architecture RAG Evaluation Platform',
    subtitle: 'Retrieval, Grounding & Hallucination Benchmark Suite',
    domainId: 'applied_ai',
    domainLabel: 'Applied AI & Agentic Systems',
    tier: 'Substantial System',
    featuredOnHome: false,
    summary:
      'Benchmarks six RAG architectures (Naive, Hybrid, Reranked, Query-Rewrite, GraphRAG, and Agentic RAG) across retrieval quality, grounding, hallucination, and statistical significance.',
    stack: ['Python', 'FastAPI', 'DuckDB', 'NetworkX', 'NumPy', 'SciPy', 'Scikit-learn', 'React', 'TypeScript'],
    repoSlug: 'rag-eval-platform',
    repoUrl: 'https://github.com/Justin-io/rag-eval-platform',
    highlightNote: '6 Benchmarked RAG Architectures',
  },
  {
    id: 'fraudshield-ai',
    name: 'FraudShield AI',
    subtitle: 'Realtime Graph Fraud Detection Platform',
    domainId: 'applied_ai',
    domainLabel: 'Applied AI & Agentic Systems',
    tier: 'Substantial System',
    featuredOnHome: true,
    summary:
      'Financial fraud detection architecture using heterogeneous transaction graphs, temporal behavioral features, and Graph Neural Networks paired with gradient boosting.',
    stack: ['Python 3.13', 'FastAPI', 'PyTorch', 'PyTorch Geometric', 'XGBoost', 'NetworkX', 'Scikit-learn', 'React'],
    repoSlug: 'Realtime-Graph-Fraud-Platform',
    repoUrl: 'https://github.com/Justin-io',
    highlightNote: 'Heterogeneous Graph Neural Networks',
  },

  // 2. Systems & Hardware Engineering (4)
  {
    id: 'voide',
    name: 'V.O.I.D.E.',
    subtitle: 'Autonomous Industrial Intelligence & Digital Twin',
    domainId: 'systems_hardware',
    domainLabel: 'Systems & Hardware Engineering',
    tier: 'Substantial System',
    featuredOnHome: true,
    summary:
      'Industrial telemetry anomaly detection and digital twin for equipment health, chiller monitoring, and predictive maintenance using Mahalanobis contextual analysis and live WebSockets.',
    stack: ['Python', 'FastAPI', 'WebSockets', 'NumPy', 'Pandas', 'Scikit-learn', 'Pydantic', 'Flutter'],
    repoSlug: 'V.O.I.D.E',
    repoUrl: 'https://github.com/Justin-io/V.O.I.D.E',
    highlightNote: 'Best AI/ML Solution · YUKTHI 2026',
  },
  {
    id: 'adnr-workstation',
    name: 'ADNR Workstation',
    subtitle: 'Real-Time Adaptive Digital Noise Reduction DSP',
    domainId: 'systems_hardware',
    domainLabel: 'Systems & Hardware Engineering',
    tier: 'Substantial System',
    featuredOnHome: false,
    summary:
      'Desktop adaptive digital noise reduction workstation delivering real-time audio signal processing, live spectral visualization, and companion ESP32-S3 reference firmware.',
    stack: ['Python 3.11+', 'PySide6', 'Qt', 'NumPy', 'SciPy', 'PyQtGraph', 'PortAudio', 'C', 'ESP-IDF'],
    repoSlug: 'ADNR-Workstation',
    repoUrl: 'https://github.com/Justin-io',
    highlightNote: 'Real-Time Audio DSP + ESP32-S3 Firmware',
  },
  {
    id: 'orion-x-r1',
    name: 'ORION-X R1.0',
    subtitle: 'FPGA Computing & PCIe Accelerator Board Design',
    domainId: 'systems_hardware',
    domainLabel: 'Systems & Hardware Engineering',
    tier: 'Substantial System',
    featuredOnHome: true,
    summary:
      'Custom Kintex-7 FPGA computing and PCIe Gen2 x4 accelerator board engineering covering DDR3L memory architecture, high-speed routing, and multilayer PCB signal and power integrity.',
    stack: ['KiCad 9', 'Kintex-7 FPGA', 'PCIe Gen2 x4', 'DDR3L', 'Multilayer PCB', 'Signal & Power Integrity'],
    repoSlug: 'ORION-X-R1',
    repoUrl: 'https://github.com/Justin-io/ORION-X-R1',
    highlightNote: 'Hardware Architecture & PCB Design',
  },
  {
    id: 'mosaic-sigma',
    name: 'MOSAIC-Σ',
    subtitle: 'Multi-Physics Composite Interrogation Design',
    domainId: 'systems_hardware',
    domainLabel: 'Systems & Hardware Engineering',
    tier: 'Substantial System',
    featuredOnHome: false,
    summary:
      'Experimental multi-physics instrumentation design combining RF, ultrasound, and impedance measurements for composite-material inspection. Digitally verified via simulation; physical fabrication excluded.',
    stack: ['KiCad 9', 'Python 3.13', 'GCC 14', 'SystemVerilog', 'Embedded Firmware', 'Circuit Simulation'],
    repoSlug: 'MOSAIC-SIGMA',
    repoUrl: 'https://github.com/Justin-io/MOSAIC-SIGMA',
    highlightNote: 'Simulation-Verified Hardware R&D',
  },

  // 3. Scientific & Space Computing (3)
  {
    id: 'alex-nasa-modiis',
    name: 'ALEX (NASA-MODIIS)',
    subtitle: 'MODIS & VIIRS Satellite Fire Intelligence System',
    domainId: 'scientific_space',
    domainLabel: 'Scientific & Space Computing',
    tier: 'Substantial System',
    featuredOnHome: true,
    summary:
      'Environmental intelligence platform harmonizing NASA MODIS and VIIRS orbital wildfire observations with 3D Earth visualization, orbital tracking, and AI-assisted environmental briefing.',
    stack: ['React 19', 'TypeScript', 'Vite 8', 'Express', 'PostgreSQL', 'Satellite.js', 'D3.js', 'Three.js', 'Groq'],
    repoSlug: 'NASA-MODIIS',
    repoUrl: 'https://github.com/Justin-io/NASA-MODIIS',
    highlightNote: 'NASA Space Apps 2026 Global Nominee',
  },
  {
    id: 'afterlight-scascd',
    name: 'AFTERLIGHT (SCASCD)',
    subtitle: '3D Planetary Archaeology & Mission Provenance',
    domainId: 'scientific_space',
    domainLabel: 'Scientific & Space Computing',
    tier: 'Substantial System',
    featuredOnHome: false,
    summary:
      'Interactive planetary archaeology platform presenting 3D planetary models, spacecraft heritage sites, mission timelines, and verifiable scientific provenance.',
    stack: ['React 19', 'TypeScript', 'Three.js', 'Express', 'Vite 8', 'Tailwind CSS 4', 'Gemini', 'Motion'],
    repoSlug: 'SCASCD',
    repoUrl: 'https://github.com/Justin-io',
    highlightNote: 'Interactive 3D Planetary Science UI',
  },
  {
    id: 'bloomwatch-pro',
    name: 'BLOOMWATCH-PRO',
    subtitle: 'Global Satellite Phenology Prediction Platform',
    domainId: 'scientific_space',
    domainLabel: 'Scientific & Space Computing',
    tier: 'Substantial System',
    featuredOnHome: false,
    summary:
      'Global ecological phenology platform monitoring and forecasting flowering patterns from satellite and observational feeds using LSTM sequence models and geospatial mapping.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'TensorFlow/Keras', 'LSTM', 'Scikit-learn', 'Leaflet'],
    repoSlug: 'BLOOMWATCH-PRO',
    repoUrl: 'https://github.com/Justin-io/BLOOMWATCH-PRO',
    highlightNote: 'NASA Space Apps 2025 Global Nominee',
  },

  // 4. Cybersecurity Engineering (2)
  {
    id: 'sentinel-x',
    name: 'SENTINEL-X',
    subtitle: 'Synthetic Telemetry SIEM & Detection Engine',
    domainId: 'cybersecurity',
    domainLabel: 'Cybersecurity Engineering',
    tier: 'Substantial System',
    featuredOnHome: true,
    summary:
      'Security event ingestion and SIEM correlation platform implementing Sigma-style detection rules, incident triage workflows, Prometheus telemetry, and containerized deployment.',
    stack: ['Python 3.11+', 'FastAPI', 'SQLite', 'PyYAML', 'Sigma Rules', 'Prometheus', 'Docker'],
    repoSlug: 'SENTINEL-X',
    repoUrl: 'https://github.com/Justin-io/SENTINEL-X',
    highlightNote: 'Defensive SIEM & Sigma Rule Engine',
  },
  {
    id: 'aegis-x-soc',
    name: 'AEGIS-X (SOC Console)',
    subtitle: 'Autonomous Security Operations Console',
    domainId: 'cybersecurity',
    domainLabel: 'Cybersecurity Engineering',
    tier: 'Substantial System',
    featuredOnHome: false,
    summary:
      'Security operations workbench uniting specialist analytical agents, Bayesian evidence fusion graphs, threat emulation flows, and interactive incident visualization.',
    stack: ['React 19', 'TypeScript', 'Vite', 'Express', 'Gemini', 'React Flow', 'Recharts', 'KaTeX'],
    repoSlug: 'SOC',
    repoUrl: 'https://github.com/Justin-io',
    highlightNote: 'Bayesian Evidence Fusion SOC',
  },

  // 5. Full-Stack Product Engineering (2)
  {
    id: 'kaamnote',
    name: 'KAAMNOTE',
    subtitle: 'Voice-First Multilingual Field Intelligence PWA',
    domainId: 'fullstack_products',
    domainLabel: 'Full-Stack Product Engineering',
    tier: 'Substantial System',
    featuredOnHome: false,
    summary:
      'Voice-first multilingual companion for field technicians featuring live voice streaming, persistent customer memory, repair histories, offline IndexedDB sync, and proactive follow-ups.',
    stack: ['React 19', 'TypeScript', 'Vite 8', 'Express', 'WebSockets', 'Gemini Live', 'Supabase', 'PostgreSQL', 'IndexedDB', 'PWA'],
    repoSlug: 'KAAMNOTE',
    repoUrl: 'https://github.com/Justin-io',
    highlightNote: 'Real-Time Voice + Offline-First PWA',
  },
  {
    id: 'chameleon-p2p',
    name: 'Chameleon P2P',
    subtitle: 'AES-GCM Encrypted WebRTC Communication App',
    domainId: 'fullstack_products',
    domainLabel: 'Full-Stack Product Engineering',
    tier: 'Functional Application',
    featuredOnHome: false,
    summary:
      'Browser-native peer-to-peer communication system delivering AES-GCM 256 encrypted messaging, voice notes, image sharing, and live WebRTC audio and video calls.',
    stack: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind CSS 4', 'WebRTC', 'AES-GCM', 'Supabase Realtime', 'PWA'],
    repoSlug: 'Chameleon-P2P',
    repoUrl: 'https://github.com/Justin-io/Chameleon-P2P',
    highlightNote: 'Zero-Knowledge Encrypted WebRTC',
  },
];

export interface RadarPoint {
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  angleRad: number;
}

/**
 * Pure deterministic polar-to-cartesian geometry for the 5-axis skill capability radar.
 * Starts at -90 deg (12 o'clock) and steps clockwise evenly across N axes.
 */
export function computeRadarPoint(
  index: number,
  totalAxes: number,
  radius: number,
  centerX: number,
  centerY: number,
  labelOffset = 30
): RadarPoint {
  const angleRad = -Math.PI / 2 + (2 * Math.PI * index) / totalAxes;
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);
  return {
    x: Number((centerX + radius * cos).toFixed(2)),
    y: Number((centerY + radius * sin).toFixed(2)),
    labelX: Number((centerX + (radius + labelOffset) * cos).toFixed(2)),
    labelY: Number((centerY + (radius + labelOffset) * sin).toFixed(2)),
    angleRad,
  };
}

export function computeRadarPolygonPoints(
  scores: number[],
  maxRadius: number,
  centerX: number,
  centerY: number
): string {
  return scores
    .map((score, idx) => {
      const clamped = Math.max(0, Math.min(100, score));
      const r = (clamped / 100) * maxRadius;
      const pt = computeRadarPoint(idx, scores.length, r, centerX, centerY);
      return `${pt.x},${pt.y}`;
    })
    .join(' ');
}

export function filterCuratedProjects(
  domain: SkillDomainId | 'all'
): CuratedProject[] {
  if (domain === 'all') return CURATED_PROJECTS;
  return CURATED_PROJECTS.filter((project) => project.domainId === domain);
}

export function getFeaturedHomeProjects(): CuratedProject[] {
  return CURATED_PROJECTS.filter((project) => project.featuredOnHome);
}
