import type { TopicId } from './topics';

export type ArticleType = 'Research Article' | 'Review' | 'Invited Paper' | 'Book Chapter';

export interface Paper {
  id: string;
  idx: number;
  topic: TopicId;
  year: number;
  title: string;
  authors: string;
  leadAuthorIds: string[];
  coAuthorHighlightIds?: string[];
  coFirstNote?: string;
  correspondingNote?: string;
  journal: string;
  citation: string;
  articleType: ArticleType;
  doi?: string;
  url: string;
  image: string;
  figureCaption: string;
  whatWeDid: string;
  mainFindings: string[];
  tags: string[];
}

export const PAPERS_PART_1: Paper[] = [
  // ================= TOPIC 1: 2D LAYERED CHALCOGENIDES, TMDs & HETEROSTRUCTURES (13) =================
  {
    id: 'paper-126',
    idx: 126,
    topic: '2d-materials',
    year: 2026,
    title: 'A Processing Window for MoS₂/WS₂ Heterostructures by Sulphurisation of Sputtered Precursors',
    authors: 'F. Sava, I.-D. Simandan, C. Mihai, M. Y. Zaki, D. N. Becherescu Barbu, A. Velea',
    leadAuthorIds: ['florinel-sava'],
    journal: 'Nanomaterials',
    citation: 'Nanomaterials 16, 1491 (2026)',
    articleType: 'Research Article',
    doi: '10.3390/nano16221491',
    url: 'https://doi.org/10.3390/nano16221491',
    image: './figures/paper_126.webp',
    figureCaption: 'Precursor stack architectures (metallic Mo/W and sulphide MoSₓ/WSₓ), thermal sulphurisation profiles, and processing-window matrix.',
    whatWeDid:
      'We systematically mapped the thermal processing window for large-area MoS₂/WS₂ heterostructures by depositing metallic Mo/W and sulphide MoSₓ/WSₓ stacks via magnetron sputtering (at room temperature and 500 °C) followed by 15 min confined-space sulphurisation in a graphite box from 500 to 700 °C, characterizing interface integrity via XRR, GIXRD, dual-wavelength Raman (532/633 nm), and SEM.',
    mainFindings: [
      'Identified an optimal 550–650 °C window for room-temperature sputtered precursors, yielding crystalline, c-axis textured MoS₂ and WS₂ layers with distinct A₁g Raman separation of 9.3–10.3 cm⁻¹.',
      'Metallic Mo/W precursors already crystallized both disulphides at 500 °C, whereas the WSₓ layer in sulphide stacks required ≥550 °C.',
      'Pinpointed the upper thermal limit at 650–700 °C, where Mo–W interdiffusion collapses the A₁g separation, doubles crystallite size, and damps XRR layer fringes.'
    ],
    tags: ['MoS2/WS2', 'Heterostructures', 'Confined Sulfurization', 'XRR', 'Raman'],
  },
  {
    id: 'paper-124',
    idx: 124,
    topic: '2d-materials',
    year: 2026,
    title: 'Direct synthesis of vertically graded Mo₁₋ₓWₓS₂ multilayer alloys by confined-space sulphurisation of magnetron-sputtered MoSₓ/W precursors',
    authors: 'A. Velea, I.-D. Simandan, C. Mihai, M. Baibarac, M. Vaduva, C. C. Negrila, T. Tite, A. Kuncser, F. Sava',
    leadAuthorIds: ['alin-velea'],
    journal: 'Nanoscale',
    citation: 'Nanoscale 18, 19143 (2026)',
    articleType: 'Research Article',
    doi: '10.1039/d6nr01504b',
    url: 'https://doi.org/10.1039/d6nr01504b',
    image: './figures/paper_124.webp',
    figureCaption: 'Depth-resolved tungsten concentration profile x^W(z) across sub-10 nm Mo₁₋ₓWₓS₂ multilayer films sulphurised at 550–850 °C.',
    whatWeDid:
      'We developed a wafer-compatible, sub-10 nm route to vertically composition-graded Mo₁₋ₓWₓS₂ multilayer alloys by sequentially sputtering W and amorphous MoSₓ precursors and sulphurising them in a confined space at 550, 800, and 850 °C for 45–60 min, combining XRR/GIXRD, Raman, XPS, and cross-sectional STEM.',
    mainFindings: [
      'Demonstrated continuous vertical Mo–W compositional grading across sub-10 nm van der Waals multilayers aligned parallel to the substrate ((002)-textured).',
      'Showed that the sulphur-containing MoSₓ overlayer acts as an internal local sulphur reservoir, initiating buried W sulphurisation and driving controlled cation intermixing.',
      'Established 800 °C for 45 min as the optimum trade-off between high crystallinity, preserved lamellar ordering, and graded alloy continuity.'
    ],
    tags: ['Mo1-xWxS2', 'Graded Alloys', '2D TMDs', 'Nanoscale', 'Magnetron Sputtering'],
  },
  {
    id: 'paper-122',
    idx: 122,
    topic: '2d-materials',
    year: 2025,
    title: 'Large-scale synthesis of monolayer WS₂ by low-temperature sulfurization of oxidized magnetron sputtered monolayer W precursors in a microreactor',
    authors: 'A. Velea, I.-D. Simandan, C. Mihai, M. Baibarac, M. Vaduva, A. Udrescu, I. Smaranda, A. E. Bocirnea, T. Tite, M. Y. Zaki, A. Kuncser, F. Sava',
    leadAuthorIds: ['alin-velea'],
    journal: 'Nanotechnology',
    citation: 'Nanotechnology 36, 265601 (2025)',
    articleType: 'Research Article',
    doi: '10.1088/1361-6528/ade25f',
    url: 'https://doi.org/10.1088/1361-6528/ade25f',
    image: './figures/paper_122.webp',
    figureCaption: 'Schematic comparison of open face-up CVD sulfurization vs. face-to-face microreactor configurations for monolayer WOₓ precursor conversion.',
    whatWeDid:
      'To overcome the ~800 °C thermal barrier that blocks CMOS back-end-of-line (BEOL) integration of 2D TMDs, we sputtered ultrathin W monolayers (0.27–0.43 nm, naturally oxidized to 0.72–1.44 nm WOₓ in air) and sulfurized them inside a face-to-face silicon microreactor at only 450 °C.',
    mainFindings: [
      'Achieved wafer-scale monolayer WS₂ synthesis at 450 °C—approaching the 400 °C BEOL thermal budget—while suppressing precursor evaporation.',
      'Confirmed parallel-oriented monolayer domains (~4 × 4 nm² crystallites), stoichiometric WS₂ composition via XPS, and a direct optical bandgap of 1.86 eV with trion/defect-bound exciton emission.',
      'Integrated monolayer WS₂ into Au/WS₂(1L)/FLG vertical heterostructures demonstrating non-volatile resistive switching.'
    ],
    tags: ['Monolayer WS2', 'Low-Temperature CVD', 'BEOL', 'Microreactor', '2D Electronics'],
  },
  {
    id: 'paper-121',
    idx: 121,
    topic: '2d-materials',
    year: 2025,
    title: 'Fabrication of High-Quality MoS₂/Graphene Lateral Heterostructure Memristors',
    authors: 'C. Mihai†, I.-D. Simandan†, F. Sava, T. Tite, A. Bocirnea, M. Vaduva, M. Y. Zaki, M. Baibarac, A. Velea',
    leadAuthorIds: ['claudia-mihai', 'iosif-daniel-simandan'],
    coFirstNote: 'Co-first authors (equal contribution)',
    journal: 'Nanomaterials',
    citation: 'Nanomaterials 15, 1239 (2025)',
    articleType: 'Research Article',
    doi: '10.3390/nano15161239',
    url: 'https://doi.org/10.3390/nano15161239',
    image: './figures/paper_121.webp',
    figureCaption: 'Electrical I–V characteristics of FLG–MoS₂ lateral heterostructures showing reproducible non-volatile memristive switching and device micrographs.',
    whatWeDid:
      'We eliminated polymer wet-transfer contamination and toxic H₂S gas by RF-sputtering Å-scale amorphous MoS₂ precursors directly onto CVD few-layer graphene (FLG) and crystallizing them via confined-space sulfurization at 800 °C over 1.5 × 2 cm² coupons, then fabricating lateral memristors.',
    mainFindings: [
      'Produced residue-free, 3–4 layer 2H-MoS₂ (RMS roughness 0.8–0.9 nm, near-ideal Mo:S ≈ 1:2 stoichiometry) directly on intact graphene (sheet resistance ~1.9 kΩ/sq).',
      'Demonstrated reproducible non-volatile resistive switching with a SET voltage near +6 V and an analogue ON/OFF ratio of ~2.1.',
      'Attributed switching to electric-field-driven sulfur-vacancy accumulation modulating the MoS₂/graphene Schottky barrier.'
    ],
    tags: ['MoS2/Graphene', 'Memristors', 'Transfer-Free', 'Neuromorphic', '2D Heterostructures'],
  },
  {
    id: 'paper-119',
    idx: 119,
    topic: '2d-materials',
    year: 2025,
    title: 'Advances in 2D Group IV Monochalcogenides: Synthesis, Properties, and Applications',
    authors: 'A.-T. Buruiana†, C. Mihai†, V. Kuncser, A. Velea',
    leadAuthorIds: ['angel-theodor-buruiana', 'claudia-mihai'],
    coFirstNote: 'Co-first authors (equal contribution)',
    journal: 'Materials',
    citation: 'Materials 18, 1530 (2025)',
    articleType: 'Review',
    doi: '10.3390/ma18071530',
    url: 'https://doi.org/10.3390/ma18071530',
    image: './figures/paper_119.webp',
    figureCaption: 'Schematic illustration of chemical vapor deposition (CVD) growth of anisotropic 2D Group IV monochalcogenide layers.',
    whatWeDid:
      'We authored a comprehensive 52-page critical review of phosphorene-analog 2D Group IV monochalcogenides (GeS, GeSe, SnS, SnSe, GeTe, SnTe), systematically connecting crystal symmetries, electronic band structures, scalable synthesis routes (CVD, PVD, exfoliation), and emerging device applications.',
    mainFindings: [
      'Mapped how puckered orthorhombic crystal symmetry produces strong in-plane electronic, optical, and thermal anisotropy alongside earth-abundance and eco-friendliness.',
      'Compared bottom-up vapor-phase growth against top-down mechanical and liquid-phase exfoliation across thickness control, crystallinity, and scalability.',
      'Highlighted high-impact frontiers in flexible photodetectors, ferroelectrics, thermoelectrics, photocatalysis, and low-power 2D memristors.'
    ],
    tags: ['Group IV Monochalcogenides', 'SnSe', 'GeSe', '2D Anisotropy', 'Review'],
  },
  {
    id: 'paper-118',
    idx: 118,
    topic: '2d-materials',
    year: 2024,
    title: 'Two-step process for the fabrication of direct FLG\\MoS₂ heterostructures',
    authors: 'A. T. Buruiana, A. E. Bocirnea, F. Sava, E. Matei, T. Tite, M. Apostol, I.-D. Simandan, A. C. Galca, A. Velea',
    leadAuthorIds: ['angel-theodor-buruiana'],
    journal: 'Materials Chemistry and Physics',
    citation: 'Mater. Chem. Phys. 322, 129530 (2024)',
    articleType: 'Research Article',
    doi: '10.1016/j.matchemphys.2024.129530',
    url: 'https://doi.org/10.1016/j.matchemphys.2024.129530',
    image: './figures/paper_118.webp',
    figureCaption: 'X-ray reflectometry (XRR) fits and grazing-incidence XRD patterns confirming textured hexagonal 2H-MoS₂ growth on few-layer graphene.',
    whatWeDid:
      'We developed a direct two-step process combining magnetron sputtering and sulfur-rich thermal annealing to grow uniform MoS₂ thin films and direct few-layer graphene (FLG)/MoS₂ heterostructures over 1.5 × 2 cm² substrates without mechanical transfer.',
    mainFindings: [
      'Achieved smooth, large-area, c-axis-textured hexagonal 2H-MoS₂ with (00L) planes oriented parallel to the underlying graphene in ultrathin films and heterostructures.',
      'Quantified film mass density via XRR (4.3–5.8 g/cm³ vs. 5.03 g/cm³ bulk) and correlated thickness-dependent orientation transitions from mixed to strictly horizontal basal planes.',
      'Confirmed preserved graphene Raman signatures and clean interfacial chemistry by SEM, AFM, Raman, and XPS.'
    ],
    tags: ['FLG/MoS2', 'Two-Step Growth', 'XRR', 'GIXRD', '2D Heterostructures'],
  },
  {
    id: 'paper-117',
    idx: 117,
    topic: '2d-materials',
    year: 2024,
    title: 'Synthesis of Wrinkled MoS₂ Thin Films Using a Two-Step Method Consisting of Magnetron Sputtering and Sulfurization in a Confined Space',
    authors: 'C. Mihai†, I.-D. Simandan†, F. Sava, A.-T. Buruiana, A. E. Bocirnea, T. Tite, M. Y. Zaki, A. Velea',
    leadAuthorIds: ['claudia-mihai', 'iosif-daniel-simandan'],
    coFirstNote: 'Co-first authors (equal contribution)',
    journal: 'Sustainability',
    citation: 'Sustainability 16, 3819 (2024)',
    articleType: 'Research Article',
    doi: '10.3390/su16093819',
    url: 'https://doi.org/10.3390/su16093819',
    image: './figures/paper_117.webp',
    figureCaption: 'Two-step sustainable fabrication workflow: RF magnetron sputtering of Mo/MoS₂ precursors followed by confined-space graphite-box sulfurization.',
    whatWeDid:
      'We engineered an eco-friendly two-step synthesis of wrinkled sub-20 nm MoS₂ thin films by magnetron-sputtering Mo and MoS₂ precursor targets onto Si substrates and sulfurizing them inside a sealed graphite box, then characterizing structure and morphology via XRR, GIXRD, Raman, SEM, AFM, and XPS.',
    mainFindings: [
      'Cut sulfur consumption by up to 10× compared to open-tube furnaces while avoiding toxic H₂S or SO₂ emissions.',
      'Demonstrated superior crystallinity, lower defect density, and thinner converted layers from MoS₂ precursors compared to metallic Mo precursors.',
      'Produced thermally induced, (00L)-textured MoS₂ surface wrinkles with near-ideal 1:2 Mo:S stoichiometry beneficial for energy-storage and strain-engineered applications.'
    ],
    tags: ['Wrinkled MoS2', 'Sustainable Synthesis', 'Graphite Box', 'Confined Sulfurization'],
  },
  {
    id: 'paper-116',
    idx: 116,
    topic: '2d-materials',
    year: 2024,
    title: 'Synthesis of WS₂ Ultrathin Films by Magnetron Sputtering Followed by Sulfurization in a Confined Space',
    authors: 'F. Sava, I.-D. Simandan, A.-T. Buruiana, A. E. Bocirnea, O. El Khouja, T. Tite, M. Y. Zaki, C. Mihai, A. Velea',
    leadAuthorIds: ['florinel-sava'],
    journal: 'Surfaces',
    citation: 'Surfaces 7, 108–119 (2024)',
    articleType: 'Research Article',
    doi: '10.3390/surfaces7010008',
    url: 'https://doi.org/10.3390/surfaces7010008',
    image: './figures/paper_116.webp',
    figureCaption: 'Surface SEM micrographs comparing sulfurized WS₂ ultrathin films grown from metallic W (a) and compound WS₂ (b) sputtered precursors.',
    whatWeDid:
      'We compared RF magnetron-sputtered metallic W and compound WS₂ ultrathin precursor layers converted inside a closed graphite box, evaluating precursor-dependent structural, vibrational, and chemical evolution by XRR, 0D/1D XRD, dual-wavelength Raman, SEM, AFM, and XPS.',
    mainFindings: [
      'Demonstrated direct, transfer-free synthesis of textured 2H-WS₂ ultrathin films with (00L) planes aligned within ±7.2° of the substrate.',
      'Found that metallic W precursors yielded markedly better crystalline quality and stoichiometry than sputtered WS₂ precursors under confined-space sulfurization.',
      'Identified nanoscale surface clusters contributing to controlled roughness alongside clear E¹₂g and A₁g Raman modes.'
    ],
    tags: ['WS2 Ultrathin Films', 'Confined Space', 'Magnetron Sputtering', 'XPS'],
  },
  {
    id: 'paper-111',
    idx: 111,
    topic: '2d-materials',
    year: 2024,
    title: 'Fabrication and Characterization of Fe-Doped SnSe Flakes Using Chemical Vapor Deposition',
    authors: 'F. Sava, C. Mihai, A.-T. Buruiana, A. E. Bocirnea, A. Velea',
    leadAuthorIds: ['florinel-sava'],
    journal: 'Crystals',
    citation: 'Crystals 14, 790 (2024)',
    articleType: 'Research Article',
    doi: '10.3390/cryst14090790',
    url: 'https://doi.org/10.3390/cryst14090790',
    image: './figures/paper_111.webp',
    figureCaption: 'Spatially resolved micro-Raman spectra and optical micrographs across diverse Fe-doped SnSe crystal morphologies (discs, hexagons, rectangles).',
    whatWeDid:
      'We synthesized Fe-doped SnSe 2D semiconductor flakes by impregnating SnSe source powder with aqueous FeCl₃ followed by high-temperature CVD at 820 °C, characterizing doping-driven morphology, phonon shifts, bonding (XPS), and two-terminal memristive device operation.',
    mainFindings: [
      'Controlled Fe doping steered crystal morphology across rectangles, discs, stripes, and wires while inducing measurable Raman vibrational shifts and confirmed Fe–Se bonding.',
      'Integrated individual Fe-doped SnSe flakes into memristors exhibiting stable, repeatable non-volatile resistive switching with a low ~1.6 V threshold voltage.',
      'Linked switching performance to Fe-induced chalcogen vacancies and anisotropic conductivity enabling dynamic Schottky-barrier tuning.'
    ],
    tags: ['Fe-Doped SnSe', 'CVD Flakes', '2D Memristors', 'Raman Spectroscopy'],
  },
  {
    id: 'paper-109',
    idx: 109,
    topic: '2d-materials',
    year: 2024,
    title: 'Abundant Catalytic Edge Sites in Few-Layer Horizontally Aligned MoS₂ Nanosheets Grown by Space-Confined Chemical Vapor Deposition',
    authors: 'A. Velea, A.-T. Buruiana, C. Mihai, E. Matei, T. Tite, F. Sava',
    leadAuthorIds: ['alin-velea'],
    journal: 'Crystals',
    citation: 'Crystals 14, 551 (2024)',
    articleType: 'Research Article',
    doi: '10.3390/cryst14060551',
    url: 'https://doi.org/10.3390/cryst14060551',
    image: './figures/paper_109.webp',
    figureCaption: 'Space-confined face-to-face microreactor CVD tube-furnace configuration used to grow edge-rich few-layer 2H-MoS₂ nanosheets.',
    whatWeDid:
      'Using a colloidal dispersion of MoS₂ in saline solution as precursor inside a face-to-face microreactor (extreme space-confined CVD), we grew few-layer horizontally aligned 2H-MoS₂ nanosheets decorated with secondary nanoscale flakes and studied their defect-activated double-resonance Raman signatures.',
    mainFindings: [
      'Synthesized 5–60 µm wide, 2–4 layer 2H-MoS₂ nanosheets densely decorated with secondary flakes via a Stranski–Krastanov (layer-plus-island) growth mechanism.',
      'Greatly multiplied the density of undercoordinated catalytic edge atoms directly on horizontal electrodes.',
      'Resolved six double-resonance Raman bands (147–375 cm⁻¹) governed predominantly by M-point phonons, revealing tunable vacancy, anti-site, and strain landscapes.'
    ],
    tags: ['MoS2 Catalysis', 'Microreactor CVD', 'Edge Sites', 'Double-Resonance Raman'],
  },
  {
    id: 'paper-098',
    idx: 98,
    topic: '2d-materials',
    year: 2022,
    title: 'Layered SnSe nanoflakes with anharmonic phonon properties and memristive characteristics',
    authors: 'A. T. Buruiana, A. E. Bocirnea, A. C. Kuncser, T. Tite, E. Matei, C. Mihai, N. Zawadzka, K. Olkowska-Pucko, Ł. Kipczak, A. Babiński, M. R. Molas, A. Velea, A. C. Galca',
    leadAuthorIds: ['angel-theodor-buruiana'],
    journal: 'Applied Surface Science',
    citation: 'Appl. Surf. Sci. 599, 153983 (2022)',
    articleType: 'Research Article',
    doi: '10.1016/j.apsusc.2022.153983',
    url: 'https://doi.org/10.1016/j.apsusc.2022.153983',
    image: './figures/paper_098.webp',
    figureCaption: 'Cryogenic (5 K) Raman spectrum of an a-axis-oriented orthorhombic SnSe nanoflake with inset polarized optical image showing crystal axes.',
    whatWeDid:
      'We synthesized sub-100 nm orthorhombic SnSe nanoflakes oriented along the a-axis via atmospheric-pressure physical vapor transport (PVT), investigating lattice anharmonicity and anisotropy by cryogenic (5 K) polarization-resolved Raman spectroscopy alongside TEM/SAED, AFM, XPS, and two-terminal memristive testing.',
    mainFindings: [
      'Confirmed high-crystallinity orthorhombic SnSe (3.04 Å lattice spacing) with strong in-plane optical and phonon anisotropy across A_g and B_3g modes.',
      'Demonstrated mode-dependent anharmonic phonon decay from 5 K to room temperature, particularly pronounced in B_3g and A_g modes.',
      'Built a two-terminal SnSe nanoflake memristor exhibiting non-volatile resistive switching at a low ~3 V threshold driven by charged defect migration toward grain boundaries.'
    ],
    tags: ['SnSe Nanoflakes', 'Anharmonic Phonons', 'Polarized Raman', '2D Memristor'],
  },
  {
    id: 'paper-088',
    idx: 88,
    topic: '2d-materials',
    year: 2020,
    title: 'Low power non-volatile memory switching in monolayer-rich 2D WS₂ and MoS₂ devices',
    authors: 'C. Mihai, F. Sava, A. C. Galca, A. Velea',
    leadAuthorIds: ['claudia-mihai'],
    journal: 'AIP Advances',
    citation: 'AIP Advances 10, 025102 (2020)',
    articleType: 'Research Article',
    doi: '10.1063/1.5140717',
    url: 'https://doi.org/10.1063/1.5140717',
    image: './figures/paper_088.webp',
    figureCaption: 'Liquid cascade centrifugation (LCC) enrichment of monolayer-rich WS₂ and MoS₂ nanosheets, TEM micrographs, and optical extinction spectra.',
    whatWeDid:
      'We prepared monolayer-enriched 2D WS₂ and MoS₂ nanosheet dispersions via liquid-phase exfoliation and liquid cascade centrifugation (LCC), then drop-cast them onto electrochemically inert lateral electrodes to realize ultra-low-power non-volatile memristive devices.',
    mainFindings: [
      'Used LCC relative centrifugal force tuning to isolate narrow size and thickness distributions strongly enriched in WS₂ and MoS₂ monolayers.',
      'Achieved reliable non-volatile resistive switching in simple solution-processed lateral MX₂ devices without active metallic filaments.',
      'Demonstrated remarkably low switching energy consumption suited for brain-inspired neuromorphic computing architectures.'
    ],
    tags: ['WS2', 'MoS2', 'Liquid Exfoliation', 'Low-Power Memristors', 'Neuromorphic'],
  },
  {
    id: 'paper-080',
    idx: 80,
    topic: '2d-materials',
    year: 2019,
    title: 'Nonvolatile resistance switching in monolayer transition metal dichalcogenides: an explanation',
    authors: 'C. Mihai, A. Velea, F. Sava',
    leadAuthorIds: ['claudia-mihai'],
    journal: 'Semiconductor Science and Technology',
    citation: 'Semicond. Sci. Technol. 34, 115014 (2019)',
    articleType: 'Research Article',
    doi: '10.1088/1361-6641/ab4b85',
    url: 'https://doi.org/10.1088/1361-6641/ab4b85',
    image: './figures/paper_080.webp',
    figureCaption: '3D atomic structural models illustrating trigonal-prismatic to octahedral/planar coordination transitions in monolayer MX₂.',
    whatWeDid:
      'We performed atomistic structural modeling of Group VIB monolayer transition-metal dichalcogenides (MoS₂, MoSe₂, WS₂, WSe₂) under intense electric field and local stress to explain the physical origin of filament-free non-volatile resistive switching.',
    mainFindings: [
      'Proposed two distinct atomic-scale pathways for the high-to-low resistance transition in monolayer MX₂.',
      'Pathway 1: field/pressure-induced transition from semiconducting trigonal prismatic (2H) to metallic octahedral (1T) metal coordination.',
      'Pathway 2: two-step M–X bond breaking from trigonal prismatic through tetrahedral to square-planar coordination, bringing metal atoms into direct contact with top and bottom electrodes.'
    ],
    tags: ['Monolayer TMDs', 'Switching Mechanism', 'Atomic Modeling', '2H-to-1T Transition'],
  },

  // ================= TOPIC 2: PHASE-CHANGE MEMORIES, OTS SELECTORS & MEMRISTORS (14) =================
  {
    id: 'paper-094',
    idx: 94,
    topic: 'pcm-memristors',
    year: 2021,
    title: 'Thermal stability of amorphous metal chalcogenide thin films',
    authors: 'F. Sava, I.-D. Simandan, I. Stavarache, C. Porosnicu, C. Mihai, A. Velea',
    leadAuthorIds: ['florinel-sava'],
    journal: 'Journal of Non-Crystalline Solids',
    citation: 'J. Non-Cryst. Solids 559, 120663 (2021)',
    articleType: 'Research Article',
    doi: '10.1016/j.jnoncrysol.2021.120663',
    url: 'https://doi.org/10.1016/j.jnoncrysol.2021.120663',
    image: './figures/paper_094.webp',
    figureCaption: 'GIXRD thermal evolution (100–550 °C), XRR fits, and density/thickness profiles of amorphous GeSe, Cu–GeSe, and Ag–GeSe solid electrolytes.',
    whatWeDid:
      'We magnetron-sputtered ion-conducting amorphous solid-electrolyte films (Cu₀.₉₁GeSe, Ag₀.₅₁GeSe, Cu₀.₉₄GeTe, Ag₀.₅₇GeTe) and monitored their structural and density stability under rapid thermal annealing from 100 to 550 °C via GIXRD and XRR.',
    mainFindings: [
      'Showed that both Cu and Ag diffuse interstitially into amorphous GeSe and GeTe networks already in the as-deposited state, with slight surface metal enrichment.',
      'Found that Cu or Ag lowers the crystallization onset of GeSe dramatically from 370 °C to 190 °C, whereas GeTe retains its 280 °C crystallization threshold.',
      'Demonstrated that Ag is far less prone than Cu to form parasitic crystalline compounds upon annealing, guiding thermally stable CBRAM electrolyte design.'
    ],
    tags: ['Solid Electrolytes', 'CBRAM', 'Cu/Ag-GeSe', 'Thermal Stability', 'XRR'],
  },
  {
    id: 'paper-091',
    idx: 91,
    topic: 'pcm-memristors',
    year: 2021,
    title: 'Structural and optical properties of amorphous Si–Ge–Te thin films prepared by combinatorial sputtering',
    authors: 'C. Mihai, F. Sava, I.-D. Simandan, A. C. Galca, I. Burducea, N. Becherescu, A. Velea',
    leadAuthorIds: ['claudia-mihai'],
    journal: 'Scientific Reports',
    citation: 'Scientific Reports 11, 11755 (2021)',
    articleType: 'Research Article',
    doi: '10.1038/s41598-021-91138-x',
    url: 'https://doi.org/10.1038/s41598-021-91138-x',
    image: './figures/paper_091.webp',
    figureCaption: 'Si–Ge–Te ternary compositional diagram mapping the combinatorial sputtered amorphous library beyond the bulk glass-formation domain.',
    whatWeDid:
      'We used combinatorial magnetron co-sputtering to synthesize a broad thin-film library across previously unexplored Si–Ge–Te compositions outside the bulk glass-formation domain (GFD), analyzing composition (RBS), structure (GIXRD), optical functions (spectroscopic ellipsometry), and topological constraint theory.',
    mainFindings: [
      'Explored an uncharted amorphous domain spanning Si 7.7–45.6 at%, Ge 11.2–62.5 at%, and Te 15–69.8 at%, with network ordering increasing toward the bulk GFD.',
      'Mapped continuous tunability of the optical bandgap (0.71–1.02 eV, peaking near average coordination ⟨r⟩ ≈ 2.75) and near-IR refractive index (2.7–3.6).',
      'Established composition–property design rules for high-thermal-stability Si–Ge–Te OTS selectors and IR photonic coatings.'
    ],
    tags: ['Combinatorial Sputtering', 'Si-Ge-Te', 'OTS Selectors', 'Ellipsometry'],
  },
  {
    id: 'paper-089',
    idx: 89,
    topic: 'pcm-memristors',
    year: 2021,
    title: 'Influence of Deposition Method on the Structural and Optical Properties of Ge₂Sb₂Te₅',
    authors: 'I.-D. Simandan, F. Sava, A.-T. Buruiana, A.-C. Galca, N. Becherescu, I. Burducea, C. Mihai, A. Velea',
    leadAuthorIds: ['iosif-daniel-simandan'],
    journal: 'Materials',
    citation: 'Materials 14, 3663 (2021)',
    articleType: 'Research Article',
    doi: '10.3390/ma14133663',
    url: 'https://doi.org/10.3390/ma14133663',
    image: './figures/paper_089.webp',
    figureCaption: 'Optical reflectivity (a) and relative optical contrast (b) at BD-RE, DVD-RAM, and CD-RW wavelengths for MS, PLD, and hybrid MSPLD GST-225 films.',
    whatWeDid:
      'We directly benchmarked three physical vapor deposition routes—magnetron sputtering (MS), pulsed laser deposition (PLD), and a simultaneous hybrid MSPLD technique on the same Ge₂Sb₂Te₅ target—characterizing as-deposited and annealed films by RBS, XRR, GIXRD, Raman, and ellipsometry.',
    mainFindings: [
      'Magnetron sputtering produced fully amorphous as-deposited films, single-phase crystalline annealed films, the smallest density shift, and the highest optical contrast.',
      'PLD achieved the closest stoichiometric transfer from the bulk GST-225 target, while hybrid MSPLD yielded the highest annealed mass density.',
      'All three methods yielded a ~0.7 eV amorphous optical bandgap and characteristic fcc-GST-225 Raman bands at 123 and 141 cm⁻¹.'
    ],
    tags: ['Ge2Sb2Te5', 'MSPLD', 'Optical Contrast', 'Phase-Change Memory'],
  },
  {
    id: 'paper-085',
    idx: 85,
    topic: 'pcm-memristors',
    year: 2020,
    title: 'Multilevel Memristive GeTe Devices',
    authors: 'A. Velea, V. Dumitru, F. Sava, A.-C. Galca, C. Mihai',
    leadAuthorIds: ['alin-velea'],
    journal: 'Physica Status Solidi RRL',
    citation: 'Phys. Status Solidi RRL 14, 2000475 (2020)',
    articleType: 'Research Article',
    doi: '10.1002/pssr.202000475',
    url: 'https://doi.org/10.1002/pssr.202000475',
    image: './figures/paper_085.webp',
    figureCaption: 'Lateral GeTe memristive device schematic (a) and 10 stable, distinct multilevel conductance states programmed via controlled voltage sweeps (b).',
    whatWeDid:
      'We fabricated and electrically characterized thin-film GeTe memristive devices to achieve controllable multi-state resistive programming for high-density non-volatile storage and neuromorphic synaptic weights, modeling transport across states via trap-controlled space-charge-limited conduction (SCLC).',
    mainFindings: [
      'Demonstrated repeatable multilevel resistive switching across numerous distinct, stable intermediate conductance states tuned by programming voltage amplitude.',
      'Correlated structural phase evolution (GIXRD) with electrical conductance spanning multiple orders of magnitude.',
      'Explained subthreshold transport across all programmed levels using trap-controlled SCLC modeling.'
    ],
    tags: ['GeTe', 'Multilevel Memristor', 'Neuromorphic Synapses', 'SCLC'],
  },
  {
    id: 'paper-078',
    idx: 78,
    topic: 'pcm-memristors',
    year: 2019,
    title: 'Structural characterisation and thermal stability of SnSe\\GaSb stacked films',
    authors: 'F. Sava, C. N. Borca, A. C. Galca, G. Socol, D. Grolimund, C. Mihai, A. Velea',
    leadAuthorIds: ['florinel-sava'],
    journal: 'Philosophical Magazine',
    citation: 'Philos. Mag. 99, 130–145 (2019)',
    articleType: 'Research Article',
    doi: '10.1080/14786435.2018.1529442',
    url: 'https://doi.org/10.1080/14786435.2018.1529442',
    image: './figures/paper_078.webp',
    figureCaption: 'XRD patterns of amorphous vs. annealed SnSe (a) and GaSb (b) thin films showing orthorhombic and fcc crystallization.',
    whatWeDid:
      'We deposited single and stacked SnSe/GaSb phase-change films via pulsed laser deposition and probed their local atomic coordination and thermal interdiffusion up to 350 °C using synchrotron X-ray absorption spectroscopy (EXAFS/XANES), XRD, SEM, and electrical R(T) measurements.',
    mainFindings: [
      'Measured distinct crystallization thresholds for single films: 198 °C for GaSb (fcc) and 292 °C for SnSe (orthorhombic).',
      'Revealed progressive interlayer mixing in stacked films: partial GaSb crystallization at 160 °C, rhombohedral SnSb emergence at 250 °C, and a brand-new quaternary body-centered orthorhombic Ga–Sn–Sb–Se phase at 350 °C.',
      'Resolved local coordination via EXAFS: Ga stays 4-fold coordinated, while Se switches from 2-fold (amorphous) to 6-fold (crystalline).'
    ],
    tags: ['SnSe/GaSb', 'EXAFS', 'Stacked PCM', 'Thermal Stability'],
  },
  {
    id: 'paper-076',
    idx: 76,
    topic: 'pcm-memristors',
    year: 2018,
    title: 'Thermal Stress Effect on the Structure and Properties of Single and Double Stacked Films of GeTe and SnSe',
    authors: 'F. Sava, C. N. Borca, A. C. Galca, G. Socol, D. Grolimund, C. Mihai, A. Velea',
    leadAuthorIds: ['florinel-sava'],
    journal: 'Physica Status Solidi B',
    citation: 'Phys. Status Solidi B 255, 1700552 (2018)',
    articleType: 'Research Article',
    doi: '10.1002/pssb.201700552',
    url: 'https://doi.org/10.1002/pssb.201700552',
    image: './figures/paper_076.webp',
    figureCaption: 'Synchrotron micro-XRF elemental maps of Sn (a) and Se (b) alongside SEM morphology (c) in thermally stressed GeTe/SnSe double-stacked films.',
    whatWeDid:
      'We evaluated PLD-grown single and double-stacked GeTe/SnSe phase-change films under thermal stress at 100, 210, and 350 °C using synchrotron EXAFS, micro-XRF, XRD, SEM, optical spectroscopy, and electrical resistance measurements.',
    mainFindings: [
      'Single GeTe and SnSe films crystallize at 138 °C and 292 °C with huge electrical resistance contrasts of 5 and 4 orders of magnitude, respectively.',
      'EXAFS showed both Ge (initially tetrahedral) and Se (initially bivalent) transition to octahedral coordination upon crystallization.',
      'In stacked films, annealing at 350 °C triggers interlayer mixing into a cubic Ge₀.₇₅Sn₀.₂₅Te solid solution plus Se evaporation, proving the need for a diffusion barrier and capping layer.'
    ],
    tags: ['GeTe/SnSe', 'Synchrotron XRF', 'EXAFS', 'Multilevel PCM'],
  },
  {
    id: 'paper-074',
    idx: 74,
    topic: 'pcm-memristors',
    year: 2018,
    title: 'Structural and optical properties of optimized amorphous GeTe films for memory applications',
    authors: 'A. C. Galca, F. Sava, I.-D. Simandan, C. Bucur, V. Dumitru, C. Porosnicu, C. Mihai, A. Velea*',
    leadAuthorIds: ['alin-velea'],
    coAuthorHighlightIds: ['florinel-sava', 'iosif-daniel-simandan', 'claudia-mihai'],
    correspondingNote: 'Corresponding: A. Velea',
    journal: 'Journal of Non-Crystalline Solids',
    citation: 'J. Non-Cryst. Solids 499, 1–7 (2018)',
    articleType: 'Research Article',
    doi: '10.1016/j.jnoncrysol.2018.07.007',
    url: 'https://doi.org/10.1016/j.jnoncrysol.2018.07.007',
    image: './figures/paper_074.webp',
    figureCaption: 'GIXRD (a) and XRR (b) curves comparing amorphous GeTe films grown by PLD at 25 °C vs. magnetron co-sputtering at 25–180 °C.',
    whatWeDid:
      'We optimized amorphous GeTe phase-change memory thin films prepared by pulsed laser deposition and magnetron co-sputtering across substrate temperatures from 25 to 180 °C, analyzing density, structure, and optical constants via XRR, GIXRD, and spectroscopic ellipsometry.',
    mainFindings: [
      'Demonstrated that magnetron co-sputtered amorphous GeTe films are significantly more compact than PLD films.',
      'Showed film mass density increases systematically with substrate temperature from 5.38 g/cm³ at room temperature up to 6.05 g/cm³ at 180 °C.',
      'Correlated enhanced amorphous compactness with tailored optical bandgap and dielectric properties for low-drift PCM cells.'
    ],
    tags: ['Amorphous GeTe', 'XRR Density', 'Ellipsometry', 'PCM'],
  },
  {
    id: 'paper-075',
    idx: 75,
    topic: 'pcm-memristors',
    year: 2018,
    title: 'Thermal stability of phase change GaSb\\GeTe, SnSe\\GeTe and GaSb\\SnSe double stacked films revealed by X-ray reflectometry and X-ray diffraction',
    authors: 'A. Velea, F. Sava, G. Socol, A. M. Vlaicu, C. Mihai, A. Lőrinczi, I.-D. Simandan',
    leadAuthorIds: ['alin-velea'],
    journal: 'Journal of Non-Crystalline Solids',
    citation: 'J. Non-Cryst. Solids 499, 250–256 (2018)',
    articleType: 'Research Article',
    doi: '10.1016/j.jnoncrysol.2018.02.033',
    url: 'https://doi.org/10.1016/j.jnoncrysol.2018.02.033',
    image: './figures/paper_075.webp',
    figureCaption: 'Depth-resolved mass density profiles extracted from XRR fits of GaSb/GeTe stacked films annealed from initial state up to 300 °C.',
    whatWeDid:
      'We systematically benchmarked the thermal interdiffusion stability (up to 300 °C) of three double-stacked PCM heterostructures (GaSb/GeTe, SnSe/GeTe, GaSb/SnSe) with and without an ultrathin Hf diffusion barrier using XRR and GIXRD.',
    mainFindings: [
      'Identified GaSb/GeTe as the most thermally stable bilayer stack, preserving sharp interfaces up to 300 °C for multilevel switching.',
      'Found severe interdiffusion in unbuffered SnSe/GeTe (≥120 °C) and GaSb/SnSe (≥100 °C), forming mixed solid solutions.',
      'Demonstrated that inserting an ultrathin Hf barrier successfully blocks interdiffusion, stabilizes SnSe, and boosts GeTe crystallization temperature up to 250 °C.'
    ],
    tags: ['GaSb/GeTe', 'Hf Diffusion Barrier', 'XRR', 'Stacked PCM'],
  },
  {
    id: 'paper-071',
    idx: 71,
    topic: 'pcm-memristors',
    year: 2017,
    title: 'Te-based chalcogenide materials for selector applications',
    authors: 'A. Velea, K. Opsomer, W. Devulder, J. Dumortier, J. Fan, C. Detavernier, M. Jurczak, B. Govoreanu',
    leadAuthorIds: ['alin-velea'],
    journal: 'Scientific Reports',
    citation: 'Scientific Reports 7, 8103 (2017)',
    articleType: 'Research Article',
    doi: '10.1038/s41598-017-08251-z',
    url: 'https://doi.org/10.1038/s41598-017-08251-z',
    image: './figures/paper_071.webp',
    figureCaption: 'Materials design map plotting hybridization vs. ionicity to separate PCM, Ovonic Threshold Switching (OTS), and candidate selector alloys.',
    whatWeDid:
      'In collaboration with imec and Ghent University, we expanded quantum-chemical bonding maps (ionicity vs. hybridization) to systematically design thermally stable Te-based Ovonic threshold switch (OTS) selector materials for dense 1S1R crossbar memories, experimentally testing Ge–Te and Si–Te nanoscale devices.',
    mainFindings: [
      'Constructed a predictive OTS materials discovery map linking chemical bonding parameters, lone-pair trap density, and threshold switching performance.',
      'Demonstrated excellent electrical switching in 135 nm GeTe₆ selectors, while uncovering the fundamental trade-off between thermal stability (via Te reduction or Si doping) and threshold nonlinearity.',
      'Predicted thermally stable ternary OTS candidates beyond the binary chalcogenide space for BEOL-compatible 1S1R arrays.'
    ],
    tags: ['OTS Selectors', '1S1R Crossbar', 'GeTe6', 'Materials Map', 'imec'],
  },
  {
    id: 'paper-070',
    idx: 70,
    topic: 'pcm-memristors',
    year: 2016,
    title: 'The interplay between material and device properties in Ge-Te and Si-Te binary systems as a guide for material selection in selector applications',
    authors: 'A. Velea, K. Opsomer, W. Devulder, J. Dumortier, J. Loo, C. Detavernier, M. Jurczak, B. Govoreanu',
    leadAuthorIds: ['alin-velea'],
    journal: 'EPCOS 2016 (Invited Paper)',
    citation: 'European Phase Change and Ovonics Symposium (EPCOS 2016), Invited Paper',
    articleType: 'Invited Paper',
    url: 'https://scholar.google.com/scholar?q=%22The+interplay+between+material+and+device+properties+in+Ge-Te+and+Si-Te+binary+systems%22+%22Velea%22',
    image: './figures/paper_070.webp',
    figureCaption: 'Consecutive positive I–V sweeps comparing threshold switching stability in 335 × 335 nm² GeTe₄ and SiTe₄ crossbar devices.',
    whatWeDid:
      'We fabricated 335 × 335 nm² TiN/chalcogenide/TiN crossbar devices using e-beam lithography and co-sputtering to compare thermal stability and subthreshold conduction physics (Ielmini trap model) in binary GeTe₄ and SiTe₄ selector materials.',
    mainFindings: [
      'Si–Te exhibited superior thermal stability (crystallization >300 °C and melting above BEOL limits) compared to Ge–Te, but lower electrical nonlinearity.',
      'Only GeTe₄ sustained consecutive positive threshold sweeps without rapid degradation, while both systems showed mixed volatile/non-volatile reset on negative polarity.',
      'Extracted optimal OTS defect criteria: intermediate trap depth (~0.5 eV) coupled with high trap density (~10¹⁹ cm⁻³).'
    ],
    tags: ['EPCOS Invited', 'GeTe4', 'SiTe4', 'Crossbar Selector', 'Trap Physics'],
  },
  {
    id: 'paper-066',
    idx: 66,
    topic: 'pcm-memristors',
    year: 2015,
    title: 'In-situ characterization of the optical and electronic properties in GeTe and GaSb thin films',
    authors: 'A. Velea, G. Socol, M. Popescu, A. C. Galca',
    leadAuthorIds: ['alin-velea'],
    journal: 'Journal of Applied Physics',
    citation: 'J. Appl. Phys. 118, 135712 (2015)',
    articleType: 'Research Article',
    doi: '10.1063/1.4932666',
    url: 'https://doi.org/10.1063/1.4932666',
    image: './figures/paper_066.webp',
    figureCaption: 'Spectral optical contrast of GeTe (top) and GaSb (bottom) thin films across BD-RE, DVD-RAM, and CD-RW optical storage wavelengths.',
    whatWeDid:
      'We carried out in-situ temperature-dependent spectroscopic ellipsometry and XRD on PLD-grown GeTe and GaSb phase-change films during heating across their crystallization transitions, fitting dielectric functions with the Tauc–Lorentz model.',
    mainFindings: [
      'Tracked continuous real-time evolution of refractive index, bandgap, and resonance energy across the amorphous-to-crystalline phase transition.',
      'Demonstrated up to ~60% relative optical contrast in GeTe spanning Blu-ray, DVD, and CD wavelengths, dramatically outperforming GaSb (~8%).',
      'Correlated resonant bonding formation upon crystallization with sharp dielectric function shifts.'
    ],
    tags: ['GeTe', 'GaSb', 'In-Situ Ellipsometry', 'Optical Contrast', 'Resonant Bonding'],
  },
  {
    id: 'paper-060',
    idx: 60,
    topic: 'pcm-memristors',
    year: 2014,
    title: 'Chalcogenide systems at the border of the glass-formation domain: A key for understanding the memory-switching phenomena',
    authors: 'M. Popescu, A. Velea*, F. Sava*, A. Lőrinczi',
    leadAuthorIds: ['alin-velea', 'florinel-sava'],
    correspondingNote: 'Corresponding: A. Velea, F. Sava',
    journal: 'Physica Status Solidi B',
    citation: 'Phys. Status Solidi B 251(3), 501–506 (2014)',
    articleType: 'Research Article',
    doi: '10.1002/pssb.201350104',
    url: 'https://doi.org/10.1002/pssb.201350104',
    image: './figures/paper_060.webp',
    figureCaption: 'Ternary Te–As–I phase diagram highlighting optimal memory-switching chalcogenide compositions right at the glass-formation boundary.',
    whatWeDid:
      'We systematically mapped multicomponent chalcogenide memory alloys across ternary and quaternary phase diagrams to explain why optimal phase-change and memory-switching compositions cluster at the glass-formation domain border.',
    mainFindings: [
      'Demonstrated that compositions straddling the glass-formation boundary combine ease of amorphization with rapid, low-energy crystallization.',
      'Connected glass-forming border alloys directly to intermediate-phase rigidity and reversible coordination transitions.',
      'Provided a compositional map for selecting next-generation binary and ternary memory chalcogenides.'
    ],
    tags: ['Glass-Formation Domain', 'Memory Switching', 'Ternary Diagrams'],
  },
  {
    id: 'paper-059',
    idx: 59,
    topic: 'pcm-memristors',
    year: 2014,
    title: 'In-situ crystallization of GeTe\\GaSb phase change memory stacked films',
    authors: 'A. Velea, C. N. Borca, G. Socol, A. C. Galca, D. Grolimund, M. Popescu, J. A. van Bokhoven',
    leadAuthorIds: ['alin-velea'],
    journal: 'Journal of Applied Physics',
    citation: 'J. Appl. Phys. 116, 234306 (2014)',
    articleType: 'Research Article',
    doi: '10.1063/1.4904741',
    url: 'https://doi.org/10.1063/1.4904741',
    image: './figures/paper_059.webp',
    figureCaption: 'XRD patterns of as-deposited vs. annealed GeTe thin films (inset: rhombohedral crystal structure) from in-situ crystallization studies.',
    whatWeDid:
      'We investigated the in-situ crystallization behavior of PLD-deposited GeTe, GaSb, and stacked GeTe/GaSb phase-change memory structures using electrical resistance-temperature ramps, XRD (Williamson–Hall crystallite analysis), and synchrotron X-ray spectroscopy.',
    mainFindings: [
      'Resolved two distinct, well-separated crystallization transitions in GeTe/GaSb stacked films, enabling multi-bit (three-level) resistance states.',
      'Determined nanoscale crystallite size and microstrain evolution in both rhombohedral GeTe and cubic GaSb layers.',
      'Proved that stacking two binary PCMs with distinct transition temperatures offers a robust architecture for multilevel memory cells.'
    ],
    tags: ['GeTe/GaSb', 'In-Situ Crystallization', 'Multilevel PCM', 'Synchrotron'],
  },
  {
    id: 'paper-018',
    idx: 18,
    topic: 'pcm-memristors',
    year: 2010,
    title: 'Phase-change materials',
    authors: 'A. Velea, M. Popescu',
    leadAuthorIds: ['alin-velea'],
    journal: 'Book Chapter / Review Monograph',
    citation: 'A. Velea & M. Popescu, Phase-Change Materials (2010)',
    articleType: 'Book Chapter',
    url: 'https://scholar.google.com/scholar?q=%22Phase-change+materials%22+%22Velea%22+%22Popescu%22+2010',
    image: './figures/paper_018.webp',
    figureCaption: 'Multi-state electrical resistance programming curve illustrating stepped resistance levels as a function of programming voltage.',
    whatWeDid:
      'We authored a comprehensive overview chapter covering the atomic structure, glass-forming chemistry, chemical bonding, defect chemistry, multi-state switching mechanisms, and memory/optical-storage applications of chalcogenide phase-change materials.',
    mainFindings: [
      'Synthesized correlations between chemical composition, average electronegativity, glass-forming ability, and electrical switching parameters.',
      'Detailed atomic cluster transformations (e.g., As₈S₁₂ and Ge–Sb–Te switching motifs) underlying reversible amorphous-crystalline transitions.',
      'Outlined the foundations of multi-state resistance recording for high-density non-volatile memory devices.'
    ],
    tags: ['Phase-Change Materials', 'Book Chapter', 'Chemical Bonding', 'Multi-State Memory'],
  },
  {
    id: 'paper-016',
    idx: 16,
    topic: 'pcm-memristors',
    year: 2009,
    title: 'Phase change materials: Chemical bonding and structural properties',
    authors: 'A. Velea, M. Popescu',
    leadAuthorIds: ['alin-velea'],
    journal: 'Proceedings of the Romanian Academy, Series A',
    citation: 'Proc. Rom. Acad. Ser. A 10(3) (2009)',
    articleType: 'Research Article',
    url: 'https://scholar.google.com/scholar?q=%22Phase+change+materials:+Chemical+bonding+and+structural+properties%22+%22Velea%22',
    image: './figures/paper_016.webp',
    figureCaption: 'Characteristic current–voltage (I–V) switching cycle depicting threshold voltage (V_th), holding current (I_h), and reversible OFF/ON branches.',
    whatWeDid:
      'We analyzed how chemical bonding descriptors—specifically reduced ionicity and glass-forming ability—govern threshold voltage, conductivity, and memory switching efficiency across ternary Ge–Sb–Te and quaternary Ge–As–Te–Se chalcogenide families.',
    mainFindings: [
      'Established quantitative correlations between reduced chemical ionicity, glass-forming ability, electrical conductivity, and threshold switching voltage.',
      'Demonstrated that compositions located in high glass-forming-ability regions exhibit superior, lower-energy switching characteristics.',
      'Provided an empirical chemical-bonding framework to screen new quaternary phase-change alloys.'
    ],
    tags: ['Reduced Ionicity', 'Glass Formation Ability', 'Ge-Sb-Te', 'Switching'],
  },
  {
    id: 'paper-008',
    idx: 8,
    topic: 'pcm-memristors',
    year: 2009,
    title: 'Tellurium based phase change materials',
    authors: 'A. Velea',
    leadAuthorIds: ['alin-velea'],
    journal: 'Journal of Optoelectronics and Advanced Materials',
    citation: 'J. Optoelectron. Adv. Mater. 11(12), 1983–1987 (2009)',
    articleType: 'Research Article',
    url: 'https://scholar.google.com/scholar?q=%22Tellurium+based+phase+change+materials%22+%22Velea%22+JOAM+2009',
    image: './figures/paper_008.webp',
    figureCaption: 'Layered crystalline structure of Ge₂Sb₂Te₅ (9-layer stacking sequence of Ge, Sb, and Te atomic planes).',
    whatWeDid:
      'We investigated the crystallo-chemical parameter space of binary, ternary, and quaternary tellurium-based phase-change materials to map how glass-formation ability (GFA) and average electronegativity govern activation energy, threshold voltage, and recording voltage.',
    mainFindings: [
      'Showed that top-performing Te-based phase-change alloys cluster tightly within a narrow window of average electronegativity (~2.0) and GFA (0.2–0.5).',
      'Mapped systematic trends linking average electronegativity to crystallization activation energy and device programming voltages.',
      'Established early compositional design criteria for selecting next-generation Tellurium-based memory alloys.'
    ],
    tags: ['Te-Based PCM', 'Ge2Sb2Te5', 'Electronegativity', 'Materials Design'],
  },
];
