import { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import type { Paper } from '../data/papers';

interface LightboxModalProps {
  paper: Paper | null;
  onClose: () => void;
}

export function LightboxModal({ paper, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!paper) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paper, onClose]);

  if (!paper) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={paper.title}
      onClick={onClose}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-header">
          <div>
            <h3>{paper.title}</h3>
            <p>
              {paper.authors} · <strong>{paper.citation}</strong>
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close figure preview"
          >
            <X size={18} />
          </button>
        </div>

        <div className="lightbox-stage">
          <img src={paper.image} alt={paper.figureCaption} />
        </div>

        <div className="lightbox-footer">
          <p className="lightbox-caption">{paper.figureCaption}</p>
          <a
            href={paper.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-paper-link"
          >
            Open Published Paper <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
