import { useMemo, useState, useEffect } from 'react';
import {
  Search,
  X,
  ExternalLink,
  ArrowRight,
  Layers,
  Clock,
  Sun,
  Moon,
  Mail,
  BookOpen,
  Users,
  Sparkles,
  Handshake,
} from 'lucide-react';
import { BrandMark } from './components/BrandMark';
import { PaperCard } from './components/PaperCard';
import { LightboxModal, type LightboxItem } from './components/LightboxModal';
import { ContributionsPage } from './components/ContributionsPage';
import { RESEARCH_TOPICS, type TopicId } from './data/topics';
import { PAPERS, type ArticleType } from './data/papers';
import { CONTRIBUTIONS } from './data/contributions';
import { RESEARCH_PROJECTS } from './data/projects';
import { TEAM_MEMBERS, GROUP_INSTITUTIONAL_LINKS } from './data/team';

const TIMELINE_ERAS = [
  {
    years: '2009 – 2013',
    title: 'Chalcogenide Glasses, Optics & Cellular Automata',
    desc: 'Pioneered commuton-based cellular automata modeling of phase-change switching, fs-laser nano-lenslet patterning in As₂S₃, Ag photodiffusion studies, and Langmuir–Blodgett organic–inorganic sensors.',
  },
  {
    years: '2014 – 2019',
    title: 'Stacked Phase-Change Memories & OTS Selectors',
    desc: 'Combined synchrotron EXAFS/XRF, XRR, and imec nanoscale crossbar testing to establish Te-based OTS selector design maps, thermally stable Hf-buffered PCM stacks, and 2D monolayer switching mechanisms.',
  },
  {
    years: '2020 – 2024',
    title: 'Kesterite Photovoltaics & 2D Flake Devices',
    desc: 'Engineered secondary-phase-free CZTS, CZTSe, CZTSSe, and CTS thin-film solar absorbers alongside hybrid MSPLD coatings, Cr–Se cryogenic sensors, SnSe memristors, and Ge–Zn–Se IR glass-ceramics.',
  },
  {
    years: '2024 – 2026',
    title: 'Wafer-Scale 2D Heterostructures & Explainable ML',
    desc: 'Achieved 450 °C BEOL-compatible monolayer WS₂ in microreactors, transfer-free MoS₂/graphene memristors, vertically graded Mo₁₋ₓWₓS₂ alloys, and SHAP-explainable machine learning for chalcogenide glasses.',
  },
];

function readPageFromHash(): 'home' | 'contributions' {
  return window.location.hash.startsWith('#/contributions') ? 'contributions' : 'home';
}

export default function App() {
  const [page, setPage] = useState<'home' | 'contributions'>(readPageFromHash);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [selectedTopic, setSelectedTopic] = useState<TopicId | 'all'>('all');
  const [selectedAuthor, setSelectedAuthor] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<ArticleType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grouped' | 'chronological'>('grouped');
  const [zoomItem, setZoomItem] = useState<LightboxItem | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => setPage(readPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (target: 'home' | 'contributions', sectionId?: string) => {
    if (target === 'contributions') {
      window.location.hash = '#/contributions';
      setPage('contributions');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      if (page !== 'home') {
        window.location.hash = sectionId ? `#${sectionId}` : '#/';
        setPage('home');
        setTimeout(() => {
          if (sectionId) {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 40);
      } else if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const topicMap = useMemo(
    () => Object.fromEntries(RESEARCH_TOPICS.map((t) => [t.id, t])),
    []
  );

  const topicCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of PAPERS) {
      counts[p.topic] = (counts[p.topic] || 0) + 1;
    }
    return counts;
  }, []);

  const memberPaperCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const m of TEAM_MEMBERS) {
      counts[m.id] = PAPERS.filter(
        (p) =>
          p.leadAuthorIds.includes(m.id) ||
          (p.coAuthorHighlightIds && p.coAuthorHighlightIds.includes(m.id))
      ).length;
    }
    return counts;
  }, []);

  const filteredPapers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PAPERS.filter((p) => {
      if (selectedTopic !== 'all' && p.topic !== selectedTopic) return false;
      if (
        selectedAuthor !== 'all' &&
        !p.leadAuthorIds.includes(selectedAuthor) &&
        !(p.coAuthorHighlightIds && p.coAuthorHighlightIds.includes(selectedAuthor))
      ) {
        return false;
      }
      if (selectedType !== 'all' && p.articleType !== selectedType) return false;
      if (q) {
        const hay = [
          p.title,
          p.authors,
          p.journal,
          String(p.year),
          p.whatWeDid,
          ...p.mainFindings,
          ...p.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedTopic, selectedAuthor, selectedType, searchQuery]);

  const hasActiveFilters =
    selectedTopic !== 'all' ||
    selectedAuthor !== 'all' ||
    selectedType !== 'all' ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedTopic('all');
    setSelectedAuthor('all');
    setSelectedType('all');
    setSearchQuery('');
  };

  const jumpToTopic = (topicId: TopicId) => {
    setSelectedTopic(topicId);
    setSelectedAuthor('all');
    setViewMode('grouped');
    document.getElementById('publications')?.scrollIntoView({ behavior: 'smooth' });
  };

  const jumpToMember = (memberId: string) => {
    setSelectedAuthor(memberId);
    setSelectedTopic('all');
    document.getElementById('publications')?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentMembers = TEAM_MEMBERS.filter((m) => m.status === 'current');
  const formerMembers = TEAM_MEMBERS.filter((m) => m.status === 'former');
  const ongoingProjects = RESEARCH_PROJECTS.filter((p) => p.status === 'ongoing');
  const completedProjects = RESEARCH_PROJECTS.filter((p) => p.status === 'completed');

  return (
    <div>
      {/* ==================== STICKY NAVBAR ==================== */}
      <header className="navbar">
        <div className="container nav-inner">
          <a
            href="#/"
            className="brand-link"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
          >
            <BrandMark size={38} />
            <div className="brand-text">
              <span className="brand-title">
                VeleaTeam
              </span>
              <span className="brand-sub">
                Chalcogenide &amp; 2D Materials · NIMP Lab 60
              </span>
            </div>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            <button
              type="button"
              className={`nav-link-btn ${page === 'home' ? 'active' : ''}`}
              onClick={() => navigateTo('home', 'publications')}
            >
              Team Research
              <span className="nav-badge-count">{PAPERS.length}</span>
            </button>
            <button
              type="button"
              className={`nav-link-btn ${page === 'contributions' ? 'active' : ''}`}
              onClick={() => navigateTo('contributions')}
            >
              Contributions
              <span className="nav-badge-count">{CONTRIBUTIONS.length}</span>
            </button>
            <button
              type="button"
              className="nav-link-btn"
              onClick={() => navigateTo('home', 'topics')}
            >
              Topics
            </button>
            <button
              type="button"
              className="nav-link-btn"
              onClick={() => navigateTo('home', 'projects')}
            >
              Projects
              <span className="nav-badge-count">{ongoingProjects.length}</span>
            </button>
            <button
              type="button"
              className="nav-link-btn"
              onClick={() => navigateTo('home', 'people')}
            >
              People
            </button>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="mobile-page-btn"
              onClick={() =>
                navigateTo(page === 'home' ? 'contributions' : 'home')
              }
            >
              {page === 'home'
                ? `Contributions (${CONTRIBUTIONS.length})`
                : `Team Research (${PAPERS.length})`}
            </button>
            <a
              href={GROUP_INSTITUTIONAL_LINKS.lab60}
              target="_blank"
              rel="noopener noreferrer"
              className="lab-pill"
              title="Laboratory of Optical Processes in Nanostructured Materials (Lab 60) at NIMP"
            >
              NIMP · Lab 60 <ExternalLink size={12} />
            </a>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>
          </div>
        </div>
      </header>

      {page === 'contributions' ? (
        <ContributionsPage
          teamLedCount={PAPERS.length}
          onBackHome={() => navigateTo('home')}
          onZoom={setZoomItem}
        />
      ) : (
        <>

      {/* ==================== HERO ==================== */}
      <section id="top" className="hero">
        <img
          src="./hero-chalco2d.webp"
          alt=""
          className="hero-bg-img"
          aria-hidden="true"
        />
        <div className="hero-overlay" />

        <div className="container">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <Sparkles size={13} />
              National Institute of Materials Physics (NIMP) · Lab 60 · Bucharest-Măgurele
            </div>

            <h1>
              Engineering{' '}
              <span className="hero-gradient-word">
                Chalcogenide &amp; 2D Materials
              </span>{' '}
              for Next-Generation Devices
            </h1>

            <p className="hero-lead">
              <strong>VeleaTeam</strong> is a condensed-matter and materials physics research
              team led by <strong>Dr. Alin Velea</strong> within the{' '}
              <em>Laboratory of Optical Processes in Nanostructured Materials (Lab 60)</em>.
              Our work spans wafer-scale 2D TMDs &amp; van der Waals heterostructures,
              phase-change &amp; memristive memories, earth-abundant kesterite photovoltaics,
              infrared chalcogenide photonics, and explainable machine learning.
            </p>

            <div className="hero-cta-row">
              <a href="#publications" className="btn-primary">
                <BookOpen size={17} />
                Explore {PAPERS.length} Team-Led Papers
              </a>
              <button
                type="button"
                className="btn-secondary-hero"
                onClick={() => navigateTo('contributions')}
              >
                <Handshake size={17} />
                Collaborative Contributions ({CONTRIBUTIONS.length})
              </button>
              <a href="#people" className="btn-secondary-hero">
                <Users size={17} />
                Meet the Team &amp; Alumni
              </a>
            </div>

            <div className="hero-metrics">
              <div className="metric-item">
                <span className="metric-value">{PAPERS.length}</span>
                <span className="metric-label">Team-Led Publications</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">{RESEARCH_TOPICS.length}</span>
                <span className="metric-label">Core Research Pillars</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">{ongoingProjects.length}</span>
                <span className="metric-label">Active Funded Projects</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">{TEAM_MEMBERS.length}</span>
                <span className="metric-label">Researchers &amp; Alumni</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== RESEARCH TOPICS HUB ==================== */}
      <section id="topics" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Research Pillars</div>
              <h2 className="section-title">Six Interconnected Research Directions</h2>
              <p className="section-desc">
                Select any research theme below to jump directly to the team&apos;s
                first- and corresponding-authored articles, experimental visuals, and key findings in that area.
              </p>
            </div>
          </div>

          <div className="topics-grid">
            {RESEARCH_TOPICS.map((topic) => (
              <button
                key={topic.id}
                type="button"
                className={`topic-card ${selectedTopic === topic.id ? 'active' : ''}`}
                style={
                  {
                    '--topic-accent': topic.accent,
                    '--topic-soft': topic.accentSoft,
                    '--topic-border': topic.accentBorder,
                  } as React.CSSProperties
                }
                onClick={() => jumpToTopic(topic.id)}
              >
                <div className="topic-card-top">
                  <span className="topic-count-badge">
                    {topicCounts[topic.id] || 0} papers
                  </span>
                  <span className="topic-year-span">{topic.yearSpan}</span>
                </div>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
                <div className="material-chips">
                  {topic.keyMaterials.map((mat) => (
                    <span key={mat} className="material-chip">
                      {mat}
                    </span>
                  ))}
                </div>
                <span className="topic-card-cta">
                  Browse publications <ArrowRight size={14} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== ONGOING & COMPLETED RESEARCH PROJECTS ==================== */}
      <section id="projects" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Funded Research Grants</div>
              <h2 className="section-title">Ongoing Projects</h2>
              <p className="section-desc">
                Active national and bilateral research projects directed by{' '}
                <a
                  href="https://infim.ro/en/@avelea/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--brand)', fontWeight: 600 }}
                >
                  Dr. Alin Velea
                </a>{' '}
                at NIMP (Lab 60), advancing ML-guided chalcogenide discovery, phase-engineered
                dimorphite optoelectronics, and automated 2D CVD hardware.
              </p>
            </div>
            <a
              href="https://infim.ro/lab-60/projects/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-paper-secondary"
            >
              All Lab 60 Projects on NIMP <ExternalLink size={14} />
            </a>
          </div>

          <div className="projects-grid">
            {ongoingProjects.map((proj) => (
              <article
                key={proj.id}
                className="project-card"
                style={{ '--proj-accent': proj.accent } as React.CSSProperties}
              >
                <div className="project-card-top">
                  <span className="status-pill ongoing">
                    <span className="status-dot" /> Ongoing
                  </span>
                  <span className="project-period">{proj.period}</span>
                </div>

                <div className="project-acronym">{proj.acronym}</div>
                <h3 className="project-title">{proj.title}</h3>

                <div className="project-meta">
                  <span className="mono">{proj.contractCode}</span>
                  <span>
                    {proj.program} · <strong>{proj.funder}</strong>
                  </span>
                  <span>{proj.role}</span>
                  {proj.partners && proj.partners.length > 0 && (
                    <span>
                      <strong>Partner:</strong> {proj.partners.join(', ')}
                    </span>
                  )}
                </div>

                <p className="project-summary">{proj.summary}</p>

                <ul className="project-highlights">
                  {proj.highlights.map((hl, i) => (
                    <li key={i}>{hl}</li>
                  ))}
                </ul>

                <div className="project-footer">
                  <button
                    type="button"
                    className="btn-paper-secondary"
                    onClick={() => jumpToTopic(proj.relatedTopic)}
                  >
                    Related Papers
                  </button>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    NIMP Project Page <ExternalLink size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="projects-subhead">
            <span>Previous Flagship Projects (2015–2023)</span>
          </div>

          <div className="projects-grid">
            {completedProjects.map((proj) => (
              <article
                key={proj.id}
                className="project-card completed"
                style={{ '--proj-accent': proj.accent } as React.CSSProperties}
              >
                <div className="project-card-top">
                  <span className="status-pill completed">Completed</span>
                  <span className="project-period">{proj.period}</span>
                </div>

                <div className="project-acronym">{proj.acronym}</div>
                <h3 className="project-title">{proj.title}</h3>

                <div className="project-meta">
                  <span className="mono">{proj.contractCode}</span>
                  <span>
                    {proj.program} · <strong>{proj.funder}</strong>
                  </span>
                  {proj.partners && proj.partners.length > 0 && (
                    <span>
                      <strong>Partner:</strong> {proj.partners.join(', ')}
                    </span>
                  )}
                </div>

                <p className="project-summary">{proj.summary}</p>

                <div className="project-footer">
                  <button
                    type="button"
                    className="btn-paper-secondary"
                    onClick={() => jumpToTopic(proj.relatedTopic)}
                  >
                    Related Papers
                  </button>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    NIMP Archive <ExternalLink size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PUBLICATIONS SHOWCASE ==================== */}
      <section id="publications" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Curated Team-Led Archive</div>
              <h2 className="section-title">Published Research by Topic</h2>
              <p className="section-desc">
                Every article below is first-authored, co-first-authored, or
                corresponding-authored by current members, alumni, or team students—complete
                with what we did, main scientific findings, an original figure from the paper,
                and a direct publication link.
              </p>
            </div>
          </div>

          {/* Search & Multi-Facet Filter Bar */}
          <div className="filter-bar">
            <div className="filter-row">
              <div className="search-box">
                <Search size={17} className="search-icon" />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search papers by material, method, journal, or keyword (e.g. MoS2, CZTSe, memristor, SHAP)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search publications"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <select
                className="filter-select"
                value={selectedAuthor}
                onChange={(e) => setSelectedAuthor(e.target.value)}
                aria-label="Filter by team member"
              >
                <option value="all">All Team Authors ({PAPERS.length})</option>
                <optgroup label="Current Team Members">
                  {currentMembers.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({memberPaperCounts[m.id]})
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Former Members & Students">
                  {formerMembers.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({memberPaperCounts[m.id]})
                    </option>
                  ))}
                </optgroup>
              </select>

              <select
                className="filter-select"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as ArticleType | 'all')}
                aria-label="Filter by article type"
              >
                <option value="all">All Types</option>
                <option value="Research Article">Research Articles</option>
                <option value="Review">Reviews</option>
                <option value="Invited Paper">Invited Papers</option>
                <option value="Book Chapter">Book Chapters</option>
              </select>

              <div className="view-toggle" role="group" aria-label="Layout mode">
                <button
                  type="button"
                  className={`view-btn ${viewMode === 'grouped' ? 'active' : ''}`}
                  onClick={() => setViewMode('grouped')}
                >
                  <Layers size={14} /> By Topic
                </button>
                <button
                  type="button"
                  className={`view-btn ${viewMode === 'chronological' ? 'active' : ''}`}
                  onClick={() => setViewMode('chronological')}
                >
                  <Clock size={14} /> Newest
                </button>
              </div>
            </div>

            <div className="topic-pills">
              <button
                type="button"
                className={`topic-pill ${selectedTopic === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedTopic('all')}
              >
                All Topics ({PAPERS.length})
              </button>
              {RESEARCH_TOPICS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`topic-pill ${selectedTopic === t.id ? 'active' : ''}`}
                  style={{ '--pill-color': t.accent } as React.CSSProperties}
                  onClick={() => setSelectedTopic(t.id)}
                >
                  {selectedTopic !== t.id && (
                    <span className="pill-dot" style={{ backgroundColor: t.accent }} />
                  )}
                  {t.shortTitle} ({topicCounts[t.id] || 0})
                </button>
              ))}
            </div>

            <div className="active-filter-summary">
              <span>
                Showing <strong>{filteredPapers.length}</strong> of {PAPERS.length}{' '}
                publications
                {selectedAuthor !== 'all' &&
                  ` · Filtered by ${TEAM_MEMBERS.find((m) => m.id === selectedAuthor)?.name}`}
                {selectedTopic !== 'all' && ` · ${topicMap[selectedTopic]?.shortTitle}`}
              </span>
              {hasActiveFilters && (
                <button type="button" className="reset-link" onClick={resetFilters}>
                  Reset all filters
                </button>
              )}
            </div>
          </div>

          {/* Paper Cards */}
          {filteredPapers.length === 0 ? (
            <div className="empty-state">
              <p>No publications match your current filter combination.</p>
              <button type="button" className="reset-link" onClick={resetFilters}>
                Clear all filters and show all {PAPERS.length} papers
              </button>
            </div>
          ) : viewMode === 'grouped' ? (
            RESEARCH_TOPICS.map((topic) => {
              const topicPapers = filteredPapers.filter((p) => p.topic === topic.id);
              if (topicPapers.length === 0) return null;
              return (
                <div key={topic.id} className="topic-group">
                  <div
                    className="topic-group-header"
                    style={{ '--topic-accent': topic.accent } as React.CSSProperties}
                  >
                    <div>
                      <h3>{topic.title}</h3>
                      <p>{topic.tagline}</p>
                    </div>
                    <span
                      className="topic-count-badge"
                      style={{
                        color: topic.accent,
                        background: topic.accentSoft,
                        borderColor: topic.accentBorder,
                      }}
                    >
                      {topicPapers.length}{' '}
                      {topicPapers.length === 1 ? 'paper' : 'papers'}
                    </span>
                  </div>

                  <div className="papers-list">
                    {topicPapers.map((paper) => (
                      <PaperCard
                        key={paper.id}
                        paper={paper}
                        topic={topic}
                        onZoom={setZoomItem}
                      />
                    ))}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="papers-list">
              {filteredPapers.map((paper) => (
                <PaperCard
                  key={paper.id}
                  paper={paper}
                  topic={topicMap[paper.topic]}
                  onZoom={setZoomItem}
                />
              ))}
            </div>
          )}

          {/* Callout banner to Dedicated Collaborative Contributions Page */}
          <div className="contrib-callout">
            <div>
              <h3>Looking for Our Collaborative &amp; Co-Authored Papers?</h3>
              <p>
                Explore <strong>{CONTRIBUTIONS.length} additional publications</strong> where
                VeleaTeam contributed chalcogenide thin-film synthesis, laser patterning,
                structural diagnostics, and modeling alongside national &amp; international
                partners — organized by team expertise.
              </p>
            </div>
            <button
              type="button"
              className="btn-primary"
              onClick={() => navigateTo('contributions')}
            >
              View {CONTRIBUTIONS.length} Collaborative Contributions{' '}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* ==================== PEOPLE & ALUMNI ==================== */}
      <section id="people" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Research Team</div>
              <h2 className="section-title">People &amp; Alumni</h2>
              <p className="section-desc">
                Our research team operates within the{' '}
                <a
                  href={GROUP_INSTITUTIONAL_LINKS.lab60}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--brand)', fontWeight: 600 }}
                >
                  Laboratory of Optical Processes in Nanostructured Materials (Lab 60)
                </a>{' '}
                at the National Institute of Materials Physics (NIMP / INCDFM),
                Bucharest-Măgurele. Click any member to filter their papers.
              </p>
            </div>
          </div>

          <h3 className="people-subgroup-title">Current Team Members (5)</h3>
          <div className="people-grid">
            {currentMembers.map((member) => (
              <div key={member.id} className="person-card">
                <div className="person-top">
                  <div
                    className="avatar"
                    style={{
                      background: `linear-gradient(135deg, ${member.accent}, #0f172a)`,
                    }}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <div className="person-name">{member.name}</div>
                    <div className="person-role">{member.role}</div>
                    <div className="person-affil">{member.affiliation}</div>
                  </div>
                </div>

                <p className="person-focus">{member.focus}</p>

                <div className="person-links">
                  {member.links.orcid && (
                    <a
                      href={member.links.orcid}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ext-chip"
                    >
                      ORCID <ExternalLink size={11} />
                    </a>
                  )}
                  {member.links.scholar && (
                    <a
                      href={member.links.scholar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ext-chip"
                    >
                      Scholar <ExternalLink size={11} />
                    </a>
                  )}
                  {member.links.researchgate && (
                    <a
                      href={member.links.researchgate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ext-chip"
                    >
                      ResearchGate <ExternalLink size={11} />
                    </a>
                  )}
                  {member.links.linkedin && (
                    <a
                      href={member.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ext-chip"
                    >
                      LinkedIn <ExternalLink size={11} />
                    </a>
                  )}
                  {member.links.nimp && (
                    <a
                      href={member.links.nimp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ext-chip"
                    >
                      NIMP Lab 60 <ExternalLink size={11} />
                    </a>
                  )}
                  {member.email && (
                    <a href={`mailto:${member.email}`} className="ext-chip">
                      <Mail size={11} /> Email
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  className="person-filter-btn"
                  onClick={() => jumpToMember(member.id)}
                >
                  View {memberPaperCounts[member.id]}{' '}
                  {memberPaperCounts[member.id] === 1 ? 'Paper' : 'Papers'}{' '}
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>

          <h3 className="people-subgroup-title">
            Former Team Members &amp; Students (Alumni · 4)
          </h3>
          <div className="people-grid alumni">
            {formerMembers.map((member) => (
              <div key={member.id} className="person-card">
                <div className="person-top">
                  <div
                    className="avatar"
                    style={{
                      background: `linear-gradient(135deg, ${member.accent}, #1e293b)`,
                    }}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <div className="person-name">{member.name}</div>
                    <div className="person-role">{member.role}</div>
                    <div className="person-affil">{member.affiliation}</div>
                  </div>
                </div>

                <p className="person-focus">{member.focus}</p>

                <div className="person-links">
                  {member.links.orcid && (
                    <a
                      href={member.links.orcid}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ext-chip"
                    >
                      ORCID <ExternalLink size={11} />
                    </a>
                  )}
                  {member.links.scholar && (
                    <a
                      href={member.links.scholar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ext-chip"
                    >
                      Scholar <ExternalLink size={11} />
                    </a>
                  )}
                  {member.links.researchgate && (
                    <a
                      href={member.links.researchgate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ext-chip"
                    >
                      ResearchGate <ExternalLink size={11} />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  className="person-filter-btn"
                  onClick={() => jumpToMember(member.id)}
                >
                  View {memberPaperCounts[member.id]}{' '}
                  {memberPaperCounts[member.id] === 1 ? 'Paper' : 'Papers'}{' '}
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== RESEARCH TRAJECTORY ==================== */}
      <section id="trajectory" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Scientific Evolution</div>
              <h2 className="section-title">17+ Years of Chalcogenide Innovation</h2>
              <p className="section-desc">
                From foundational amorphous chalcogenide switching models to BEOL-compatible
                2D heterostructures and explainable AI materials design.
              </p>
            </div>
          </div>

          <div className="timeline-grid">
            {TIMELINE_ERAS.map((era) => (
              <div key={era.years} className="era-card">
                <div className="era-years">{era.years}</div>
                <h4>{era.title}</h4>
                <p>{era.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
        </>
      )}

      {/* ==================== FOOTER ==================== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <BrandMark size={36} />
                <div>
                  <div
                    style={{
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontWeight: 700,
                      color: '#ffffff',
                      fontSize: '1.05rem',
                    }}
                  >
                    VeleaTeam — Chalcogenide &amp; 2D Materials
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                    Research Team led by Dr. Alin Velea · NIMP Lab 60
                  </div>
                </div>
              </div>
              <p>
                Laboratory of Optical Processes in Nanostructured Materials (Lab 60),
                National Institute of Materials Physics (NIMP / INCDFM), Atomiștilor 405A,
                077125 Măgurele, Ilfov, Romania.
              </p>
            </div>

            <div>
              <h4>Institutional &amp; Profiles</h4>
              <ul className="footer-links">
                <li>
                  <a
                    href="https://infim.ro/en/@avelea/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Dr. Alin Velea — NIMP Profile ↗
                  </a>
                </li>
                <li>
                  <a
                    href={GROUP_INSTITUTIONAL_LINKS.lab60}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    NIMP Lab 60 — People ↗
                  </a>
                </li>
                <li>
                  <a
                    href={GROUP_INSTITUTIONAL_LINKS.nimp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    National Institute of Materials Physics (INFIM) ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://orcid.org/0000-0001-6851-2991"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Dr. Alin Velea — ORCID ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.researchgate.net/profile/Velea-Alin"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ResearchGate Profile ↗
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4>Contact &amp; Navigation</h4>
              <ul className="footer-links">
                <li>
                  <a href="mailto:alin.velea@infim.ro">alin.velea@infim.ro</a>
                </li>
                <li>
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('home', 'projects');
                    }}
                  >
                    Ongoing Projects ({ongoingProjects.length})
                  </a>
                </li>
                <li>
                  <a
                    href="#publications"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('home', 'publications');
                    }}
                  >
                    Team-Led Research ({PAPERS.length})
                  </a>
                </li>
                <li>
                  <a
                    href="#/contributions"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('contributions');
                    }}
                  >
                    Collaborative Contributions ({CONTRIBUTIONS.length})
                  </a>
                </li>
                <li>
                  <a
                    href="#people"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('home', 'people');
                    }}
                  >
                    Current Team &amp; Alumni
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} VeleaTeam — Chalcogenide &amp; 2D Materials Research
              Team (NIMP Lab 60).
            </span>
            <span>
              Figures reproduced from the team&apos;s published peer-reviewed articles.
            </span>
          </div>
        </div>
      </footer>

      <LightboxModal item={zoomItem} onClose={() => setZoomItem(null)} />
    </div>
  );
}
