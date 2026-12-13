export type ExpertiseDomainId =
  | 'photonics-laser'
  | 'memory-2d-devices'
  | 'fusion-coatings'
  | 'amorphous-modeling'
  | 'rare-earth-luminescence'
  | 'sensors-archaeometry';

export interface ExpertiseDomain {
  id: ExpertiseDomainId;
  shortTitle: string;
  title: string;
  expertiseProvided: string;
  description: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  yearSpan: string;
  keyPartners: string[];
}

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: 'photonics-laser',
    shortTitle: 'Chalcogenide Photonics & Laser',
    title: 'Chalcogenide Photonics, Femtosecond Laser Writing & Photoinduced Phenomena',
    expertiseProvided: 'Photosensitive As–S/Se thin-film synthesis, fs-laser photoexpansion & Ag photodiffusion physics',
    description:
      'Collaborative photonic-crystal, near-field fs-laser writing, chalcogenide microlens, photo-amorphization, and silver photodiffusion studies with laser-physics and optoelectronics partners.',
    accent: '#be123c',
    accentSoft: 'rgba(190, 18, 60, 0.10)',
    accentBorder: 'rgba(190, 18, 60, 0.30)',
    yearSpan: '2008–2026',
    keyPartners: ['INFLPR / CETAL', 'INOE-2000', 'Bulgarian Acad. Sci.', 'Gifu Univ.'],
  },
  {
    id: 'memory-2d-devices',
    shortTitle: 'Memory, Selectors & 2D Devices',
    title: 'Phase-Change, Resistive Switching & 2D Electronic Devices',
    expertiseProvided: 'Chalcogenide memory switching physics, OTS/RRAM selector characterization & thin-film XRD/optics',
    description:
      'Joint experimental and theoretical advances in Ge–Sb–Te, GeTe, SnSe₂, Ge-rich GeₓSe₁₋ₓ selectors, a-VMCO resistive memories, and nanoscale 2D PdSe₂ Schottky junctions.',
    accent: '#4f46e5',
    accentSoft: 'rgba(79, 70, 229, 0.10)',
    accentBorder: 'rgba(79, 70, 229, 0.30)',
    yearSpan: '2007–2026',
    keyPartners: ['imec (Leuven)', 'Univ. of Twente', 'NIMP HeCoMat', 'ASM Moldova'],
  },
  {
    id: 'fusion-coatings',
    shortTitle: 'Fusion & Plasma Coatings',
    title: 'Nuclear Fusion Coatings, Plasma-Deposited Thin Films & Advanced Alloys',
    expertiseProvided: 'Thin-film structural XRD/microstructural diagnostics & SPS consolidation characterization',
    description:
      'Interdisciplinary characterization of fusion-relevant W–Cr–Fe and W–Al layers, ODS ferritic steels, bipolar HiPIMS Cu, TVA Ti–C multilayers, PLD ITO, and BST electronic ceramics.',
    accent: '#0284c7',
    accentSoft: 'rgba(2, 132, 199, 0.10)',
    accentBorder: 'rgba(2, 132, 199, 0.30)',
    yearSpan: '2007–2022',
    keyPartners: ['INFLPR (Fusion/TVA)', 'UAIC Iași', 'Ovidius Univ.', 'Univ. of Bucharest'],
  },
  {
    id: 'amorphous-modeling',
    shortTitle: 'Amorphous Networks & Modeling',
    title: 'Amorphous Networks, Intermediate Phases & Atomistic Structural Modeling',
    expertiseProvided: 'First Sharp Diffraction Peak (FSDP) analysis, Boolchand intermediate phases & CRN/defect modeling',
    description:
      'Joint structural and optical investigations of non-stoichiometric GeS₄–AsS₃ glasses, continuous random networks of a-Si and disordered graphene, fullerene-embedded chalcogenides, and water anomalies.',
    accent: '#059669',
    accentSoft: 'rgba(5, 150, 105, 0.10)',
    accentBorder: 'rgba(5, 150, 105, 0.30)',
    yearSpan: '2009–2026',
    keyPartners: ['Tech. Univ. of Moldova', 'NIMP Lab 60', 'Springer Monographs'],
  },
  {
    id: 'rare-earth-luminescence',
    shortTitle: 'Rare-Earth Luminescence',
    title: 'Rare-Earth Doped Luminescent Chalcogenides & Ga₂S₃ Ceramics',
    expertiseProvided: 'SPS target fabrication, PLD amorphous chalcogenide films & structural/optical analysis',
    description:
      'Collaborative synthesis and photoluminescence studies of Eu³⁺-, Nd³⁺-, Gd³⁺-, and Er³⁺-doped Ga₂S₃ and As₂S₃ bulk ceramics, dot networks, and amorphous thin films for photonic emitters.',
    accent: '#d97706',
    accentSoft: 'rgba(217, 119, 6, 0.10)',
    accentBorder: 'rgba(217, 119, 6, 0.30)',
    yearSpan: '2010–2016',
    keyPartners: ['INFLPR', 'INOE-2000', 'NIMP Ceramics & Optics'],
  },
  {
    id: 'sensors-archaeometry',
    shortTitle: 'Sensors, Bio & Archaeometry',
    title: 'Sensors, Photoelectrochemistry, Bio-Nanomaterials & Archaeometry',
    expertiseProvided: 'Multi-analytical spectroscopy (Raman/XRD/SEM), LB sensor multilayers & topological analysis',
    description:
      'Cross-disciplinary contributions spanning Chalcolithic pottery archaeometry, laser-enhanced WO₃/TiO₂ photoelectrodes, porphyrin/CNT NO₂ and UV sensors, biogenic nanoparticles, and QSAR drug modeling.',
    accent: '#7c3aed',
    accentSoft: 'rgba(124, 58, 237, 0.10)',
    accentBorder: 'rgba(124, 58, 237, 0.30)',
    yearSpan: '2008–2022',
    keyPartners: ['Bucharest Mun. Museum', 'ICF "Ilie Murgulescu"', 'ICT Timișoara', 'Apel Laser'],
  },
];
