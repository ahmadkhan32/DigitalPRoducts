import { useState, useEffect } from 'react';
import { fetchRecords } from '../lib/supabase';
import RecordCard from '../components/RecordCard';

const FEATURED_GAMES = [
  { name: 'Forza Horizon 5', type: 'Racing',    emoji: '🏎' },
  { name: 'Hogwarts Legacy', type: 'RPG',       emoji: '🧙' },
  { name: 'Minecraft',       type: 'Sandbox',   emoji: '⛏' },
  { name: 'Fortnite',        type: 'Action',    emoji: '🔫' },
  { name: 'Genshin Impact',  type: 'Adventure', emoji: '⚔' },
];

export default function Games() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecords({ type: 'game' })
      .then(setRecords).catch(console.error).finally(() => setLoading(false));
  }, []);

  const display = records.length > 0 ? records : FEATURED_GAMES.map((g, i) => ({
    id: `static-${i}`,
    record_type: 'game',
    name: g.name,
    category: g.type,
    description: `${g.emoji} A ${g.type.toLowerCase()} game. Click Visit to learn more.`,
    featured: true,
  }));

  return (
    <main style={{ paddingTop: 100 }}>
      <div className="container">
        <div className="page-header">
          <div className="hero-badge">🎮 Gaming</div>
          <h1 className="section-title">Featured Games</h1>
          <p className="section-sub">Top digital gaming experiences from the catalogue</p>
        </div>

        {/* Genre pills */}
        <div className="games-grid-header">
          {FEATURED_GAMES.map(g => (
            <div key={g.name} className="genre-pill">
              <span className="genre-emoji">{g.emoji}</span>
              <span>{g.type}</span>
            </div>
          ))}
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}><div className="loader" /></div>
        ) : (
          <div className="grid-3">
            {display.map(r => <RecordCard key={r.id || r.record_id} record={r} />)}
          </div>
        )}
      </div>

      <style>{`
        .page-header { margin-bottom: 36px; }
        .hero-badge {
          display: inline-block; padding: 5px 16px; border-radius: 999px;
          background: var(--surface-2); border: 1px solid var(--border-2);
          font-size: 13px; font-weight: 600; color: var(--accent-3); margin-bottom: 16px;
        }
        .games-grid-header { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 36px; }
        .genre-pill {
          display: flex; align-items: center; gap: 6px;
          padding: 8px 18px; border-radius: 999px;
          background: var(--surface-2); border: 1px solid var(--border-2);
          font-size: 13px; color: var(--text-2); font-weight: 500;
        }
        .genre-emoji { font-size: 16px; }
      `}</style>
    </main>
  );
}
