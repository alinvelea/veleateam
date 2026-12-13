import { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';

export interface LightboxItem {
  title: string;
  authors: string;
  citation: string;
  image: string;
  figureCaption: string;
  url: string;
}

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-header">
          <div>
            <h3>{item.title}</h3>
            <p>
              {item.authors} · <strong>{item.citation}</strong>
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
          <img src={item.image} alt={item.figureCaption} />
        </div>

        <div className="lightbox-footer">
          <p className="lightbox-caption">{item.figureCaption}</p>
          <a
            href={item.url}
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
