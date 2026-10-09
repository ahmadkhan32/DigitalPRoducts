import { Link } from 'react-router-dom';

const TYPE_ICONS = {
  tool: '🛠',
  game: '🎮',
  product: '📦',
  service: '⚡',
  guide: '📖',
  page: '📄',
};

export default function RecordCard({ record }) {
  const {
    record_type, name, title, category, description,
    image_url, logo_url, pricing, price, currency,
    official_url, tags, featured, rating,
  } = record;

  const displayName = name || title || 'Unnamed';
  const icon = TYPE_ICONS[record_type] || '📄';

  return (
    <article className="card rec-card fade-up">
      {/* Header image */}
      {image_url && (
        <div className="rec-img">
          <img src={image_url} alt={displayName} loading="lazy" />
        </div>
      )}

      <div className="rec-body">
        {/* Type + Category badges */}
        <div className="rec-meta">
          <span className={`badge badge-${record_type}`}>{icon} {record_type}</span>
          {category && <span className="rec-cat">{category}</span>}
          {featured && <span className="badge" style={{ background: 'rgba(245,158,11,.15)', color: '#fbbf24', border: '1px solid rgba(245,158,11,.3)' }}>⭐ Featured</span>}
        </div>

        {/* Name */}
        <h3 className="rec-title">{displayName}</h3>

        {/* Description */}
        {description && (
          <p className="rec-desc">{description.slice(0, 140)}{description.length > 140 ? '…' : ''}</p>
        )}

        {/* Tags */}
        {Array.isArray(tags) && tags.length > 0 && (
          <div className="rec-tags">
            {tags.slice(0, 4).map(tag => (
              <span key={tag} className="rec-tag">{tag}</span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="rec-footer">
          <div className="rec-price">
            {price != null ? (
              <span className="price-val">{currency || '$'}{price}</span>
            ) : pricing ? (
              <span className="price-free">{pricing}</span>
            ) : (
              <span className="price-free">Free</span>
            )}
            {rating && <span className="rec-rating">⭐ {rating}</span>}
          </div>
          {official_url && (
            <a
              href={official_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              style={{ fontSize: 12, padding: '6px 14px' }}
            >
              Visit ↗
            </a>
          )}
        </div>
      </div>

      <style>{`
        .rec-card { display: flex; flex-direction: column; overflow: hidden; }
        .rec-img { height: 160px; overflow: hidden; background: var(--surface-2); }
        .rec-img img { width: 100%; height: 100%; object-fit: cover; }
        .rec-body { padding: 18px; display: flex; flex-direction: column; gap: 12px; flex: 1; }
        .rec-meta { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
        .rec-cat { font-size: 11px; color: var(--text-4); text-transform: uppercase; letter-spacing: .3px; }
        .rec-title { font-size: 16px; font-weight: 700; color: var(--text-1); line-height: 1.3; }
        .rec-desc { font-size: 13px; color: var(--text-3); line-height: 1.6; flex: 1; }
        .rec-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .rec-tag {
          padding: 3px 8px;
          border-radius: 4px;
          font-size: 11px;
          background: var(--surface-2);
          color: var(--text-4);
          border: 1px solid var(--border);
        }
        .rec-footer { display: flex; align-items: center; justify-content: space-between; margin-top: auto; }
        .price-val { font-size: 15px; font-weight: 700; color: var(--accent-3); }
        .price-free { font-size: 13px; color: var(--success); font-weight: 600; }
        .rec-rating { font-size: 12px; color: var(--text-3); margin-left: 10px; }
      `}</style>
    </article>
  );
}
