export type TopicId =
  | '2d-materials'
  | 'pcm-memristors'
  | 'photovoltaics'
  | 'photonics-ir'
  | 'comp-ml'
  | 'sensors-heritage';

export interface ResearchTopic {
  id: TopicId;
  shortTitle: string;
  title: string;
  tagline: string;
  description: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  yearSpan: string;
  keyMaterials: string[];
}

export const RESEARCH_TOPICS: ResearchTopic[] = [
  {
    id: '2d-materials',
    shortTitle: '2D Chalcogenides & TMDs',
    title: '2D Layered Chalcogenides, TMDs & van der Waals Heterostructures',
    tagline: 'Wafer-scale monolayer WS₂, MoS₂/WS₂ heterostructures, graded alloys & 2D memristors',
    description:
      'Scalable, transfer-free synthesis of atomically thin MoS₂, WS₂, Mo₁₋ₓWₓS₂ alloys, FLG/MoS₂ lateral heterostructures, and anisotropic Group IV monochalcogenides (SnSe) via magnetron sputtering, confined-space sulfurization, and microreactor-CVD for low-power memristive and catalytic devices.',
    accent: '#0d9488',
    accentSoft: 'rgba(13, 148, 136, 0.10)',
    accentBorder: 'rgba(13, 148, 136, 0.30)',
    yearSpan: '2019–2026',
    keyMaterials: ['MoS₂', 'WS₂', 'Mo₁₋ₓWₓS₂', 'FLG/MoS₂', 'SnSe', 'Fe:SnSe'],
  },
  {
    id: 'pcm-memristors',
    shortTitle: 'Phase-Change & Selectors',
    title: 'Phase-Change Memories (PCM), OTS Selectors & Memristive Chalcogenides',
    tagline: 'Multilevel GeTe memristors, stacked PCM heterostructures & Ovonic threshold switches',
    description:
      'Fundamental and device-oriented studies of chalcogenide memory materials (GeTe, Ge₂Sb₂Te₅, GaSb, SnSe, Si–Ge–Te) covering in-situ crystallization, thermal stability of stacked heterostructures, Ovonic threshold switching (OTS) selector design maps, and multilevel neuromorphic conductance states.',
    accent: '#4f46e5',
    accentSoft: 'rgba(79, 70, 229, 0.10)',
    accentBorder: 'rgba(79, 70, 229, 0.30)',
    yearSpan: '2009–2021',
    keyMaterials: ['GeTe', 'Ge₂Sb₂Te₅', 'GaSb', 'Si–Ge–Te', 'GeTe₆', 'Cu/Ag-Ge(Se,Te)'],
  },
  {
    id: 'photovoltaics',
    shortTitle: 'Kesterite Photovoltaics',
    title: 'Kesterite & Earth-Abundant Chalcogenide Thin-Film Photovoltaics',
    tagline: 'Single-phase CZTS, CZTSe, CZTSSe solar absorbers & Cd-free ZnS buffer layers',
    description:
      'Eco-friendly, earth-abundant thin-film solar absorber layers engineered through sequential magnetron sputtering, hybrid MSPLD co-deposition, and controlled sulfur/tin-selenium annealing to eliminate deleterious secondary phases and tune optical bandgaps across the kesterite and CTS/CTSe families.',
    accent: '#d97706',
    accentSoft: 'rgba(217, 119, 6, 0.10)',
    accentBorder: 'rgba(217, 119, 6, 0.30)',
    yearSpan: '2020–2025',
    keyMaterials: ['Cu₂ZnSnS₄', 'Cu₂ZnSnSe₄', 'CZTSSe', 'Cu₂SnS₃', 'Cu₂SnSe₃', 'ZnS'],
  },
  {
    id: 'photonics-ir',
    shortTitle: 'Photonics & IR Glasses',
    title: 'Chalcogenide Photonics, Laser Patterning & IR Glass-Ceramics',
    tagline: 'Femtosecond laser writing in As–S films, Ag photodiffusion & Ge–Zn–Se IR optics',
    description:
      'Photosensitive amorphous arsenic sulfide thin films (from orpiment to dimorphite), femtosecond-laser-written nano-lenslets and photoexpansion regimes, silver photodiffusion in Ag/As₂S₃ multilayers, fiber-coupled chalcogenide microlenses, and spark-plasma-sintered Ge–Zn–Se infrared glass-ceramics.',
    accent: '#be123c',
    accentSoft: 'rgba(190, 18, 60, 0.10)',
    accentBorder: 'rgba(190, 18, 60, 0.30)',
    yearSpan: '2009–2026',
    keyMaterials: ['As₂S₃', 'As₄S₄ / As₄S₃', 'Ag/As₂S₃', 'Au/As₂S₃', 'Ge–Zn–Se (Ba,I)'],
  },
  {
    id: 'comp-ml',
    shortTitle: 'AI, ML & Modeling',
    title: 'Computational Materials Science, Machine Learning & Atomic Modeling',
    tagline: 'Explainable ensemble ML for chalcogenide glasses & cellular automata switching models',
    description:
      'Data-driven materials design using interpretable ensemble machine learning (CatBoost, SHAP) to predict optical constants of chalcogenide glasses, alongside probabilistic cellular automata simulations of commuton percolation in phase-change memories, amorphous interstitial voids, and biomolecular hydration dynamics.',
    accent: '#059669',
    accentSoft: 'rgba(5, 150, 105, 0.10)',
    accentBorder: 'rgba(5, 150, 105, 0.30)',
    yearSpan: '2010–2025',
    keyMaterials: ['CatBoost + SHAP', 'SciGlass ChGs', 'Cellular Automata', 'Commuton Model', 'a-Si / a-C'],
  },
  {
    id: 'sensors-heritage',
    shortTitle: 'Sensors & Heritage',
    title: 'Functional Nanostructures, Sensors & Cultural Heritage Materials',
    tagline: 'Cryogenic Cr–Se thermometers, hydrophobic Sn nanoparticles & archaeometric diagnostics',
    description:
      'Physical vapor transport growth of micrometer-sized hexagonal Cr–Se flakes for ultra-sensitive cryogenic thermometry down to 0.1 K, clean hydrophobic Sn nanoparticle coatings, Langmuir–Blodgett organic–inorganic photoconductive and chemical sensors, and multi-analytical diagnostics of historic cathedral stone efflorescence.',
    accent: '#7c3aed',
    accentSoft: 'rgba(124, 58, 237, 0.10)',
    accentBorder: 'rgba(124, 58, 237, 0.30)',
    yearSpan: '2010–2024',
    keyMaterials: ['Cr–Se Flakes', 'Sn Nanoparticles', 'Ba-Stearate / CNT', 'Curtea de Argeș Stone'],
  },
];
