import { useState, useEffect } from 'react';
import { fetchRecords } from '../lib/supabase';
import RecordCard from '../components/RecordCard';

const STATIC_GUIDES = [
  { id: 'g0',  name: 'ChatGPT Beginner Guide',        category: 'AI Basics',          description: 'A complete beginner\'s guide to using ChatGPT effectively for productivity, writing, and research.' },
  { id: 'g1',  name: 'DeepSeek Beginner Guide',       category: 'AI Basics',          description: 'Get started with DeepSeek AI — features, use cases, and practical examples.' },
  { id: 'g2',  name: 'AI Research Sources Guide',     category: 'Research',           description: 'The best AI-powered research tools and how to use them for academic and professional work.' },
  { id: 'g3',  name: 'Free vs Paid AI Tools Guide',   category: 'AI Tools',           description: 'A detailed comparison of free and paid AI tools to help you choose the right plan.' },
  { id: 'g4',  name: 'Digital Safety Guide',          category: 'Security',           description: 'Protect yourself online: passwords, 2FA, phishing, and privacy best practices.' },
  { id: 'g5',  name: 'Grammarly Beginner Guide',      category: 'Writing',            description: 'How to use Grammarly to improve your writing quality and eliminate errors.' },
  { id: 'g6',  name: 'Notion Content Calendar',       category: 'Productivity',       description: 'Build a powerful content calendar in Notion to plan, track, and publish consistently.' },
  { id: 'g7',  name: 'Website Tool Selection Guide',  category: 'Websites',           description: 'How to choose the right tools when building or managing a website.' },
  { id: 'g8',  name: 'Figma Beginner Guide',          category: 'Design',             description: 'Design your first UI in Figma — components, frames, prototyping, and export.' },
  { id: 'g9',  name: 'GitHub Beginner Guide',         category: 'Developer',          description: 'Version control from zero: repos, commits, branches, pull requests explained.' },
  { id: 'g10', name: 'TikTok + AI Tools Guide',       category: 'Social Media',       description: 'Grow your TikTok presence using AI tools for scripting, editing, and analytics.' },
  { id: 'g11', name: 'AI Tools for Students',         category: 'Education',          description: 'The top AI tools every student should know for essays, study, and productivity.' },
  { id: 'g12', name: 'AI Tools for Content Creators', category: 'Content',            description: 'Essential AI tools for writers, video creators, and social media influencers.' },
  { id: 'g13', name: 'Choosing the Right Digital Tool',category: 'Digital Products',  description: 'A framework for evaluating and selecting the right digital tool for your needs.' },
  { id: 'g14', name: 'Online Privacy & Account Safety',category: 'Security',          description: 'How to protect your accounts, data, and privacy in the digital age.' },
  { id: 'g15', name: 'How to Compare Free and Paid Tools',category: 'AI Tools',       description: 'What to look for when deciding between free and premium digital tools.' },
  { id: 'g16', name: 'Beginner Digital Productivity Guide',category: 'Productivity',  description: 'Build a personal productivity system using the best free digital tools available.' },
];

const GUIDE_CATS = ['All', 'AI Basics', 'AI Tools', 'Design', 'Developer', 'Productivity', 'Security', 'Writing'];

export default function Guides() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cat, setCat]         = useState('All');
  const [search, setSearch]   = useState('');

  useEffect(() => {
    fetchRecords({ type: 'guide' })
      .then(setRecords).catch(console.error).finally(() => setLoading(false));
  }, []);

  const source = records.length > 0 ? records : STATIC_GUIDES.map(g => ({ ...g, record_type: 'guide' }));

  const filtered = source.filter(r => {
    const matchCat = cat === 'All' || r.category === cat;
    const matchQ = !search || (r.name || r.title || '').toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <main style={{ paddingTop: 100 }}>
      <div className="container">
        <div className="page-header">
          <div className="hero-badge">📖 Learning Center</div>
          <h1 className="section-title">Practical Guides</h1>
          <p className="section-sub">{source.length} step-by-step guides for digital tools</p>
        </div>

        <input
          className="input"
          placeholder="🔍  Search guides…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ maxWidth: 420, marginBottom: 20 }}
        />

        <div className="filter-bar">
          {GUIDE_CATS.map(c => (
            <button key={c} className={`filter-pill ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}><div className="loader" /></div>
        ) : (
          <div className="grid-3">
            {filtered.map(r => <RecordCard key={r.id || r.record_id} record={r} />)}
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
      `}</style>
    </main>
  );
}
