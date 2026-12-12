export interface TeamMember {
  id: string;
  name: string;
  role: string;
  status: 'current' | 'former';
  affiliation: string;
  focus: string;
  initials: string;
  accent: string;
  email?: string;
  links: {
    orcid?: string;
    scholar?: string;
    researchgate?: string;
    linkedin?: string;
    nimp?: string;
  };
}

export const GROUP_INSTITUTIONAL_LINKS = {
  nimp: 'https://infim.ro/',
  lab60: 'https://infim.ro/lab-60/people/',
  lab60Home: 'https://infim.ro/lab-60/',
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'alin-velea',
    name: 'Dr. Alin Velea',
    role: 'Research Team Leader · Scientific Researcher I',
    status: 'current',
    affiliation: 'NIMP (INCDFM) · Lab 60',
    focus: '2D TMDs & microreactor-CVD, phase-change & OTS memories, IR chalcogenide glass-ceramics, ML-guided materials design.',
    initials: 'AV',
    accent: '#0d9488',
    email: 'alin.velea@infim.ro',
    links: {
      orcid: 'https://orcid.org/0000-0001-6851-2991',
      scholar: 'https://scholar.google.com/scholar?q=author%3A%22Alin+Velea%22',
      researchgate: 'https://www.researchgate.net/profile/Velea-Alin',
      linkedin: 'https://www.linkedin.com/search/results/all/?keywords=Alin%20Velea%20NIMP',
      nimp: 'https://infim.ro/lab-60/people/',
    },
  },
  {
    id: 'florinel-sava',
    name: 'Dr. Florinel Sava',
    role: 'Scientific Researcher II',
    status: 'current',
    affiliation: 'NIMP (INCDFM) · Lab 60',
    focus: 'X-ray diffraction & reflectometry (GIXRD/XRR), MoS₂/WS₂ heterostructures, doped SnSe flakes, thermal stability of amorphous chalcogenides.',
    initials: 'FS',
    accent: '#4f46e5',
    email: 'fsava@infim.ro',
    links: {
      orcid: 'https://orcid.org/0000-0002-1737-2244',
      scholar: 'https://scholar.google.com/scholar?q=author%3A%22Florinel+Sava%22',
      researchgate: 'https://www.researchgate.net/search/researcher?q=Florinel+Sava',
      nimp: 'https://infim.ro/lab-60/people/',
    },
  },
  {
    id: 'iosif-daniel-simandan',
    name: 'Dr. Iosif-Daniel Simandan',
    role: 'Scientific Researcher III',
    status: 'current',
    affiliation: 'NIMP (INCDFM) · Lab 60',
    focus: 'Magnetron sputtering & hybrid MSPLD thin films, 2D MoS₂/graphene heterostructures, GST-225, ZnS buffer layers & Langmuir–Blodgett films.',
    initials: 'IS',
    accent: '#0284c7',
    email: 'simandan@infim.ro',
    links: {
      orcid: 'https://orcid.org/0000-0003-0341-1609',
      scholar: 'https://scholar.google.com/scholar?q=author%3A%22Iosif-Daniel+Simandan%22',
      researchgate: 'https://www.researchgate.net/search/researcher?q=Iosif-Daniel+Simandan',
      nimp: 'https://infim.ro/lab-60/people/',
    },
  },
  {
    id: 'claudia-mihai',
    name: 'Dr. Claudia Mihai',
    role: 'Scientific Researcher III',
    status: 'current',
    affiliation: 'NIMP (INCDFM) · Lab 60',
    focus: '2D TMD & graphene lateral memristors, combinatorial Si–Ge–Te libraries, fs-laser patterning of As–S thin films & cellular automata modeling.',
    initials: 'CM',
    accent: '#be123c',
    email: 'claudia.mihai@infim.ro',
    links: {
      orcid: 'https://orcid.org/0000-0002-2816-3165',
      scholar: 'https://scholar.google.com/scholar?q=author%3A%22Claudia+Mihai%22+chalcogenide',
      researchgate: 'https://www.researchgate.net/search/researcher?q=Claudia+Mihai+NIMP',
      nimp: 'https://infim.ro/lab-60/people/',
    },
  },
  {
    id: 'miruna-ioana-belciu',
    name: 'Miruna-Ioana Belciu',
    role: 'Assistant Researcher · PhD Candidate',
    status: 'current',
    affiliation: 'NIMP (INCDFM) · Lab 60 & Univ. of Bucharest',
    focus: 'Explainable ensemble machine learning (CatBoost, SHAP) and AI-accelerated prediction of optical and thermal properties in chalcogenide glasses.',
    initials: 'MB',
    accent: '#059669',
    email: 'miruna.belciu@infim.ro',
    links: {
      scholar: 'https://scholar.google.com/scholar?q=author%3A%22Miruna-Ioana+Belciu%22',
      researchgate: 'https://www.researchgate.net/search/researcher?q=Miruna-Ioana+Belciu',
      nimp: 'https://infim.ro/lab-60/people/',
    },
  },
  {
    id: 'angel-theodor-buruiana',
    name: 'Dr. Angel-Theodor Buruiana',
    role: 'Former Team Member (PhD Researcher)',
    status: 'former',
    affiliation: 'NIMP (INCDFM) & Univ. of Bucharest (Alumni)',
    focus: '2D Group IV monochalcogenides (SnSe), FLG/MoS₂ heterostructures, Cr–Se cryogenic temperature sensors, Sn nanoparticles & heritage diagnostics.',
    initials: 'AB',
    accent: '#7c3aed',
    links: {
      orcid: 'https://orcid.org/0000-0003-3087-5812',
      scholar: 'https://scholar.google.com/scholar?q=author%3A%22Angel-Theodor+Buruiana%22',
      researchgate: 'https://www.researchgate.net/search/researcher?q=Angel-Theodor+Buruiana',
    },
  },
  {
    id: 'mohamed-yassine-zaki',
    name: 'Dr. Mohamed Yassine Zaki',
    role: 'Former Team Member (PhD / Postdoc)',
    status: 'former',
    affiliation: 'NIMP Alumni · Mohammed VI Polytechnic Univ. (UM6P)',
    focus: 'Kesterite CZTS, CZTSe & CZTSSe thin-film photovoltaics, CTS/CTSe precursor engineering, and secondary phase control via sequential annealing.',
    initials: 'MZ',
    accent: '#d97706',
    links: {
      orcid: 'https://orcid.org/0000-0002-8606-1140',
      scholar: 'https://scholar.google.com/scholar?q=author%3A%22Mohamed+Yassine+Zaki%22',
      researchgate: 'https://www.researchgate.net/search/researcher?q=Mohamed+Yassine+Zaki',
    },
  },
  {
    id: 'diana-stefania-catana',
    name: 'Diana-Stefania Catana',
    role: 'Former Team Student',
    status: 'former',
    affiliation: 'Faculty of Physics, Univ. of Bucharest & NIMP (Alumni)',
    focus: 'Synthesis and structural/optical characterization of secondary crystalline phases in Cu₂SnS₃ and Cu₂ZnSnSe₄ thin-film solar absorbers.',
    initials: 'DC',
    accent: '#ea580c',
    links: {
      scholar: 'https://scholar.google.com/scholar?q=author%3A%22Diana-Stefania+Catana%22',
    },
  },
  {
    id: 'ousmane-diagne',
    name: 'Ousmane Diagne',
    role: 'Former Visiting Student',
    status: 'former',
    affiliation: 'Univ. Cheikh Anta Diop (Senegal) & NIMP (Alumni)',
    focus: 'Combinatorial magnetron co-sputtering of off-stoichiometric Cu₂S–ZnS–SnS₂ thin-film libraries and secondary-phase optical analysis.',
    initials: 'OD',
    accent: '#b45309',
    links: {
      orcid: 'https://orcid.org/0000-0002-4053-0650',
      scholar: 'https://scholar.google.com/scholar?q=%22Ousmane+Diagne%22+%22Alin+Velea%22',
    },
  },
];
