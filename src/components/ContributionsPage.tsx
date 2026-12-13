import { useMemo, useState } from 'react';
import {
  Search,
  X,
  ExternalLink,
  Copy,
  Check,
  ZoomIn,
  ArrowLeft,
  ArrowRight,
  Layers,
  Clock,
  Handshake,
} from 'lucide-react';
import {
  EXPERTISE_DOMAINS,
  type ExpertiseDomainId,
  type ExpertiseDomain,
} from '../data/expertiseDomains';
import { CONTRIBUTIONS, type ContributedPaper } from '../data/contributions';
import { TEAM_MEMBERS } from '../data/team';
import type { ArticleType } from '../data/papers';
import type { LightboxItem } from './LightboxModal';

interface ContributionsPageProps {
  teamLedCount: number;
  onBackHome: () => void;
  onZoom: (item: LightboxItem) => void;
}

function ContribCard({
  paper,
  domain,
  memberNameMap,
  onZoom,
}: {
  paper: ContributedPaper;
  domain: ExpertiseDomain;
  memberNameMap: Record<string, string>;
  onZoom: (item: LightboxItem) => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = `${paper.authors}, "${paper.title}", ${paper.citation}.${paper.doi ? ` https://doi.org/${paper.doi}` : ''}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <article
      className="paper-card"
      style={{ '--topic-accent': domain.accent } as React.CSSProperties}
    >
      <div className="paper-figure-col">
        <button
          type="button"
          className="paper-figure-btn"
          onClick={() => onZoom(paper)}
          aria-label={`Enlarge figure from ${paper.title}`}
        >
          <img
            src={paper.image}
            alt={paper.figureCaption}
            className="paper-figure-img"
            loading="lazy"
          />
          <span className="figure-zoom-badge">
            <ZoomIn size={13} /> Zoom
          </span>
        </button>
        <p className="paper-figure-caption">{paper.figureCaption}</p>
      </div>

      <div className="paper-body">
        <div className="paper-meta-row">
          <span className="year-badge" style={{ backgroundColor: domain.accent }}>
            {paper.year}
          </span>
          <span className="journal-badge">{paper.journal}</span>
          {paper.articleType !== 'Research Article' && (
            <span className="type-badge">{paper.articleType}</span>
          )}
        </div>

        <h4 className="paper-title">
          <a href={paper.url} target="_blank" rel="noopener noreferrer">
            {paper.title}
          </a>
        </h4>

        <p className="paper-authors">{paper.authors}</p>

        <div className="contrib-team-strip">
          <span className="contrib-team-label">VeleaTeam contributors:</span>
          {paper.teamContributorIds.map((id) => (
            <span key={id} className="contrib-member-pill">
              {memberNameMap[id] || id}
            </span>
          ))}
        </div>

        <div className="paper-summary-grid">
          <div>
            <div className="paper-block-label">Collaboration Overview</div>
            <p className="paper-did">{paper.summary}</p>
          </div>
          <div>
            <div className="paper-block-label">Key Outcome</div>
            <p className="paper-did">{paper.keyOutcome}</p>
          </div>
        </div>

        <div className="paper-footer">
          <div className="paper-tags">
            {paper.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="paper-tag">
                {tag}
              </span>
            ))}
          </div>

          <div className="paper-actions">
            <button
              type="button"
              className="btn-paper-secondary"
              onClick={handleCopy}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Cite'}
            </button>
            <a
              href={paper.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-paper-link"
            >
              {paper.doi ? 'Published Paper' : 'Find Paper'}
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ContributionsPage({
  teamLedCount,
  onBackHome,
  onZoom,
}: ContributionsPageProps) {
  const [selectedDomain, setSelectedDomain] = useState<ExpertiseDomainId | 'all'>('all');
  const [selectedContributor, setSelectedContributor] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<ArticleType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grouped' | 'chronological'>('grouped');

  const domainMap = useMemo(
    () => Object.fromEntries(EXPERTISE_DOMAINS.map((d) => [d.id, d])),
    []
  );

  const memberNameMap = useMemo(
    () =>
      Object.fromEntries(
        TEAM_MEMBERS.map((m) => [m.id, m.name.replace(/^Dr\.\s+/, '')])
      ),
    []
  );

  const domainCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of CONTRIBUTIONS) {
      counts[p.domain] = (counts[p.domain] || 0) + 1;
    }
    return counts;
  }, []);

  const contributorOptions = useMemo(() => {
    return TEAM_MEMBERS.map((m) => ({
      id: m.id,
      name: m.name,
      count: CONTRIBUTIONS.filter((p) => p.teamContributorIds.includes(m.id)).length,
    })).filter((m) => m.count > 0);
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CONTRIBUTIONS.filter((p) => {
      if (selectedDomain !== 'all' && p.domain !== selectedDomain) return false;
      if (
        selectedContributor !== 'all' &&
        !p.teamContributorIds.includes(selectedContributor)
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
          p.summary,
          p.keyOutcome,
          ...p.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedDomain, selectedContributor, selectedType, searchQuery]);

  const hasActiveFilters =
    selectedDomain !== 'all' ||
    selectedContributor !== 'all' ||
    selectedType !== 'all' ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedDomain('all');
    setSelectedContributor('all');
    setSelectedType('all');
    setSearchQuery('');
  };

  const jumpToDomain = (domainId: ExpertiseDomainId) => {
    setSelectedDomain(domainId);
    setViewMode('grouped');
    document.getElementById('contrib-list')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* ==================== CONTRIBUTIONS HERO ==================== */}
      <section className="subpage-hero">
        <div className="container">
          <div className="subpage-hero-inner">
            <button
              type="button"
              className="back-home-btn"
              onClick={onBackHome}
            >
              <ArrowLeft size={15} /> Back to Team-Led Research ({teamLedCount})
            </button>

            <div className="hero-eyebrow" style={{ marginTop: 18 }}>
              <Handshake size={14} />
              National &amp; International Collaborations · Organized by Team Expertise
            </div>

            <h1>
              Collaborative{' '}
              <span className="hero-gradient-word">Contributions</span>
            </h1>

            <p className="hero-lead">
              Beyond our first- and corresponding-authored research lines, <strong>VeleaTeam</strong> members
              bring specialized chalcogenide thin-film synthesis, structural XRD/XRR
              diagnostics, laser-matter expertise, and atomistic modeling to{' '}
              <strong>{CONTRIBUTIONS.length} collaborative publications</strong> with
              leading national and international partners — including imec, INFLPR,
              INOE-2000, University of Twente, and Technical University of Moldova.
            </p>

            <div className="hero-metrics">
              <div className="metric-item">
                <span className="metric-value">{CONTRIBUTIONS.length}</span>
                <span className="metric-label">Co-Authored Contributions</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">{EXPERTISE_DOMAINS.length}</span>
                <span className="metric-label">Expertise Domains</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">2007–2026</span>
                <span className="metric-label">Collaboration Span</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">
                  {teamLedCount + CONTRIBUTIONS.length}
                </span>
                <span className="metric-label">Total Archive Papers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== EXPERTISE DOMAIN CARDS ==================== */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Areas of Expertise Contributed</div>
              <h2 className="section-title">Six Collaborative Expertise Domains</h2>
              <p className="section-desc">
                Grouped by the scientific capabilities and instrumentation expertise
                VeleaTeam contributed to joint projects. Select any domain to filter below.
              </p>
            </div>
          </div>

          <div className="topics-grid">
            {EXPERTISE_DOMAINS.map((domain) => (
              <button
                key={domain.id}
                type="button"
                className={`topic-card ${selectedDomain === domain.id ? 'active' : ''}`}
                style={
                  {
                    '--topic-accent': domain.accent,
                    '--topic-soft': domain.accentSoft,
                    '--topic-border': domain.accentBorder,
                  } as React.CSSProperties
                }
                onClick={() => jumpToDomain(domain.id)}
              >
                <div className="topic-card-top">
                  <span className="topic-count-badge">
                    {domainCounts[domain.id] || 0} papers
                  </span>
                  <span className="topic-year-span">{domain.yearSpan}</span>
                </div>
                <h3>{domain.title}</h3>
                <p>{domain.description}</p>
                <div className="material-chips">
                  {domain.keyPartners.map((partner) => (
                    <span key={partner} className="material-chip">
                      {partner}
                    </span>
                  ))}
                </div>
                <span className="topic-card-cta">
                  View contributions <ArrowRight size={14} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CONTRIBUTIONS LIST ==================== */}
      <section id="contrib-list" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Full Co-Authored Record</div>
              <h2 className="section-title">Contributed Publications by Expertise</h2>
              <p className="section-desc">
                Every collaborative article, invited paper, and monograph chapter where
                VeleaTeam researchers contributed experimental, analytical, or theoretical
                expertise.
              </p>
            </div>
          </div>

          <div className="filter-bar">
            <div className="filter-row">
              <div className="search-box">
                <Search size={17} className="search-icon" />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search contributions by material, partner, method, or keyword (e.g. imec, PdSe2, fusion, Ga2S3, pottery)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search collaborative contributions"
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
                value={selectedContributor}
                onChange={(e) => setSelectedContributor(e.target.value)}
                aria-label="Filter by VeleaTeam contributor"
              >
                <option value="all">
                  All VeleaTeam Contributors ({CONTRIBUTIONS.length})
                </option>
                {contributorOptions.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.count})
                  </option>
                ))}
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
                  <Layers size={14} /> By Expertise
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
                className={`topic-pill ${selectedDomain === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedDomain('all')}
              >
                All Domains ({CONTRIBUTIONS.length})
              </button>
              {EXPERTISE_DOMAINS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={`topic-pill ${selectedDomain === d.id ? 'active' : ''}`}
                  style={{ '--pill-color': d.accent } as React.CSSProperties}
                  onClick={() => setSelectedDomain(d.id)}
                >
                  {selectedDomain !== d.id && (
                    <span className="pill-dot" style={{ backgroundColor: d.accent }} />
                  )}
                  {d.shortTitle} ({domainCounts[d.id] || 0})
                </button>
              ))}
            </div>

            <div className="active-filter-summary">
              <span>
                Showing <strong>{filtered.length}</strong> of {CONTRIBUTIONS.length}{' '}
                collaborative contributions
                {selectedContributor !== 'all' &&
                  ` · ${TEAM_MEMBERS.find((m) => m.id === selectedContributor)?.name}`}
                {selectedDomain !== 'all' &&
                  ` · ${domainMap[selectedDomain]?.shortTitle}`}
              </span>
              {hasActiveFilters && (
                <button type="button" className="reset-link" onClick={resetFilters}>
                  Reset all filters
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <p>No collaborative contributions match your current filters.</p>
              <button type="button" className="reset-link" onClick={resetFilters}>
                Reset filters and show all {CONTRIBUTIONS.length} papers
              </button>
            </div>
          ) : viewMode === 'grouped' ? (
            EXPERTISE_DOMAINS.map((domain) => {
              const items = filtered.filter((p) => p.domain === domain.id);
              if (items.length === 0) return null;
              return (
                <div key={domain.id} className="topic-group">
                  <div
                    className="topic-group-header"
                    style={{ '--topic-accent': domain.accent } as React.CSSProperties}
                  >
                    <div>
                      <h3>{domain.title}</h3>
                      <p>
                        <strong>Expertise contributed:</strong> {domain.expertiseProvided}
                      </p>
                    </div>
                    <span
                      className="topic-count-badge"
                      style={{
                        color: domain.accent,
                        background: domain.accentSoft,
                        borderColor: domain.accentBorder,
                      }}
                    >
                      {items.length} {items.length === 1 ? 'paper' : 'papers'}
                    </span>
                  </div>

                  <div className="papers-list">
                    {items.map((paper) => (
                      <ContribCard
                        key={paper.id}
                        paper={paper}
                        domain={domain}
                        memberNameMap={memberNameMap}
                        onZoom={onZoom}
                      />
                    ))}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="papers-list">
              {filtered.map((paper) => (
                <ContribCard
                  key={paper.id}
                  paper={paper}
                  domain={domainMap[paper.domain]}
                  memberNameMap={memberNameMap}
                  onZoom={onZoom}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
