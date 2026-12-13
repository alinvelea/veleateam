import { useState } from 'react';
import { ExternalLink, Copy, Check, ZoomIn } from 'lucide-react';
import type { Paper } from '../data/papers';
import type { ResearchTopic } from '../data/topics';

interface PaperCardProps {
  paper: Paper;
  topic: ResearchTopic;
  onZoom: (paper: Paper) => void;
}

export function PaperCard({ paper, topic, onZoom }: PaperCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyCitation = async () => {
    const text = `${paper.authors}, "${paper.title}", ${paper.citation}.${paper.doi ? ` https://doi.org/${paper.doi}` : ''}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored gracefully
    }
  };

  return (
    <article
      className="paper-card"
      style={{ '--topic-accent': topic.accent } as React.CSSProperties}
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
          <span className="year-badge" style={{ backgroundColor: topic.accent }}>
            {paper.year}
          </span>
          <span className="journal-badge">{paper.journal}</span>
          {paper.articleType !== 'Research Article' && (
            <span className="type-badge">{paper.articleType}</span>
          )}
          {paper.coFirstNote && (
            <span className="cofirst-badge">† Co-First Authors</span>
          )}
          {paper.correspondingNote && (
            <span className="cofirst-badge">★ {paper.correspondingNote}</span>
          )}
        </div>

        <h4 className="paper-title">
          <a href={paper.url} target="_blank" rel="noopener noreferrer">
            {paper.title}
          </a>
        </h4>

        <p className="paper-authors">{paper.authors}</p>

        <div className="paper-summary-grid">
          <div>
            <div className="paper-block-label">What We Did</div>
            <p className="paper-did">{paper.whatWeDid}</p>
          </div>
          <div>
            <div className="paper-block-label">Main Findings</div>
            <ul className="paper-findings">
              {paper.mainFindings.map((finding, i) => (
                <li key={i}>{finding}</li>
              ))}
            </ul>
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
              onClick={handleCopyCitation}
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
