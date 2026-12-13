import type { TopicId } from './topics';

export interface ResearchProject {
  id: string;
  acronym: string;
  title: string;
  status: 'ongoing' | 'completed';
  contractCode: string;
  program: string;
  funder: string;
  period: string;
  role: string;
  partners?: string[];
  summary: string;
  highlights: string[];
  relatedTopic: TopicId;
  accent: string;
  url: string;
}

export const RESEARCH_PROJECTS: ResearchProject[] = [
  // ==================== ONGOING PROJECTS (ACTIVE IN 2026) ====================
  {
    id: 'glassymem',
    acronym: 'GlassyMEM',
    title: 'Machine learning accelerated discovery of chalcogenides for memristors',
    status: 'ongoing',
    contractCode: '60PCE / PN-IV-P1-PCE-2023-1785',
    program: 'PN-IV Ideas · Exploratory Research Project (PCE)',
    funder: 'UEFISCDI',
    period: 'Jan 2025 – Dec 2027',
    role: 'Project Director: Dr. Alin Velea',
    summary:
      'Accelerates the discovery of novel chalcogenide glasses for energy-efficient memristors by combining curated large-scale glass datasets (SciGlass) with combinatorial magnetron co-sputtering libraries (Mo–Ge–Te, Cr–In₂Se₃–WSe₂) and explainable ML/deep-learning predictors.',
    highlights: [
      'ML prediction of glass-forming ability, Tg & refractive index',
      'Combinatorial thin-film libraries & electrical memristor testing',
    ],
    relatedTopic: 'comp-ml',
    accent: '#059669',
    url: 'https://infim.ro/en/project/machine-learning-accelerated-discovery-of-chalcogenides-for-memristors/',
  },
  {
    id: 'dimorphite-romd',
    acronym: 'RO–MD Dimorphite',
    title: 'Artificial dimorphite-based nanostructures with α/β phase ratio control for optoelectronic applications',
    status: 'ongoing',
    contractCode: '10PCBROMD / PN-IV-PCB-RO-MD-2024-0442',
    program: 'PN-IV European & International Cooperation · Bilateral RO–MD',
    funder: 'UEFISCDI',
    period: 'Sep 2025 – Aug 2027',
    role: 'Project Director: Dr. Alin Velea',
    partners: ['Technical University of Moldova (TUM)'],
    summary:
      'Synthesizes artificial dimorphite (As₄S₃) thin films, nanocomposites, and quantum-dot-like inclusions in glassy chalcogenide hosts via magnetron sputtering, controlling the in-situ α/β polymorph ratio for UV photodetectors and chemical vapor sensors.',
    highlights: [
      'In-situ α/β dimorphite polymorph ratio engineering',
      'UV photodetector & vapor-sensing optoelectronic prototypes',
    ],
    relatedTopic: 'photonics-ir',
    accent: '#be123c',
    url: 'https://infim.ro/en/project/artificial-dimorphite-based-nanostructures-with-%ce%b1-%ce%b2-phase-ratio-control-for-optoelectronic-applications/',
  },
  {
    id: 'cvd-2d',
    acronym: 'CVD-2D',
    title: 'Automatic chemical vapor deposition system for the production of two-dimensional nanomaterials',
    status: 'ongoing',
    contractCode: '11PED / PN-IV-P7-7.1-PED-2024-2412',
    program: 'PN-IV Partnership for Innovation · Demonstration Project (PED)',
    funder: 'UEFISCDI',
    period: 'Jan 2025 – Dec 2026',
    role: 'Project Director: Dr. Alin Velea',
    partners: ['Phanos Technology SRL'],
    summary:
      'Designs, constructs, and automates a modular, low-cost three-zone vertical CVD system (up to 1200 °C, atmospheric/low-pressure, PLC 30-step recipe automation, TRL 4) for reproducible wafer-compatible growth of monolayer/bilayer MoS₂ and WS₂–MoS₂ heterostructures.',
    highlights: [
      'Modular automated 3-zone vertical CVD prototype (TRL 4)',
      'Joint OSIM patent application A/00973 with Phanos Technology SRL',
    ],
    relatedTopic: '2d-materials',
    accent: '#0d9488',
    url: 'https://infim.ro/en/project/automatic-chemical-vapor-deposition-system-for-the-production-of-two-dimensional-nanomaterials/',
  },

  // ==================== COMPLETED FLAGSHIP PROJECTS ====================
  {
    id: '2d-spin-mem',
    acronym: '2D-SPIN-MEM',
    title: 'Functional 2D materials and heterostructures for hybrid spintronic-memristive devices',
    status: 'completed',
    contractCode: 'ERANET-M.-2D-SPIN-MEM',
    program: 'M-ERA.NET 2 International Cooperation',
    funder: 'UEFISCDI',
    period: 'Sep 2019 – Dec 2023',
    role: 'Project Director: Dr. Alin Velea',
    partners: ['ICN2 (Barcelona, Spain)'],
    summary:
      'Synthesized 2D Group IV monochalcogenide flakes (SnSe, Cr-doped SnSe) via PVT/CVD down to few atomic layers, demonstrating bipolar Schottky memristive devices and graphene proximity heterostructures.',
    highlights: ['SnSe & Cr-Se 2D nanoflake synthesis & memristors'],
    relatedTopic: '2d-materials',
    accent: '#4f46e5',
    url: 'https://infim.ro/en/project/functional-2d-materials-and-heterostructures-for-hybrid-spintronic-memristive-devices/',
  },
  {
    id: 'amos',
    acronym: 'AMOS',
    title: 'A map for ovonic threshold switching materials',
    status: 'completed',
    contractCode: 'PN-III-P1-1.1-TE-2016-1997',
    program: 'PN-III Young Research Teams (TE)',
    funder: 'UEFISCDI',
    period: 'May 2018 – Apr 2020',
    role: 'Project Director: Dr. Alin Velea',
    summary:
      'Combined 3,326 DFT compositions with experimental chalcogenide records into a 147-descriptor dataset and applied clustering/machine learning in ionicity–covalence space to predict thermally stable OTS selector materials.',
    highlights: ['3,849-material OTS descriptor database & Map1.0'],
    relatedTopic: 'pcm-memristors',
    accent: '#7c3aed',
    url: 'https://infim.ro/en/project/a-map-for-ovonic-threshold-switching-materials-amos/',
  },
  {
    id: 'multibit',
    acronym: 'MULTIBIT',
    title: 'Investigation of phase change in stacked chalcogenide thin films for multistate memory cells',
    status: 'completed',
    contractCode: 'PN-II-RU-TE-2014-4-0498',
    program: 'PN-II Young Research Teams (TE)',
    funder: 'UEFISCDI',
    period: 'Oct 2015 – Nov 2017',
    role: 'Project Director: Dr. Alin Velea',
    partners: ['Swiss Light Source (PSI, Synchrotron)'],
    summary:
      'Fabricated PLD-grown single and stacked bilayer phase-change films (GeTe/SnSe, SnSe/GaSb, GeTe/GaSb), resolving crystallization and interdiffusion via XRD, XRR, synchrotron EXAFS, and cellular automata modeling.',
    highlights: ['Multilevel stacked PCM heterostructures & synchrotron EXAFS'],
    relatedTopic: 'pcm-memristors',
    accent: '#d97706',
    url: 'https://infim.ro/en/project/investigation-of-phase-change-in-stacked-chalcogenide-thin-films-for-multistate-memory-cells/',
  },
];
