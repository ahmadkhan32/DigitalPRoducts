import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', topic: '', message: '' });
  const [status, setStatus] = useState(null);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setStatus('sending');
    const { error } = await supabase.from('contact_messages').insert([{
      name: form.name, email: form.email, topic: form.topic, message: form.message
    }]);
    setStatus(error ? 'error' : 'success');
    if (!error) setForm({ name: '', email: '', topic: '', message: '' });
  };

  return (
    <main style={{ paddingTop: 100 }}>
      <div className="container" style={{ maxWidth: 600 }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div className="hero-badge">📬 Contact</div>
          <h1 className="section-title">Get In Touch</h1>
          <p className="section-sub">Have a question or want to list your product?</p>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <div className="form-group">
            <label>Name</label>
            <input className="input" name="name" placeholder="Your name" value={form.name} onChange={handle} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input className="input" name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handle} required />
          </div>
          <div className="form-group">
            <label>Topic</label>
            <select className="input" name="topic" value={form.topic} onChange={handle}>
              <option value="">Select topic…</option>
              <option>Product / Order</option>
              <option>Submit a Tool</option>
              <option>Partnership</option>
              <option>General Enquiry</option>
            </select>
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea className="input" name="message" rows={5} placeholder="Your message…" value={form.message} onChange={handle} required style={{ resize: 'vertical' }} />
          </div>

          <button className="btn btn-primary" type="submit" disabled={status === 'sending'} style={{ width: '100%', justifyContent: 'center', padding: '13px' }}>
            {status === 'sending' ? <><div className="loader" style={{ width: 16, height: 16 }} /> Sending…</> : '✉ Send Message'}
          </button>

          {status === 'success' && <p className="form-success">✅ Message sent! We'll get back to you soon.</p>}
          {status === 'error'   && <p className="form-error">❌ Something went wrong. Please try again.</p>}
        </form>
      </div>
      <style>{`
        .hero-badge {
          display: inline-block; padding: 5px 16px; border-radius: 999px;
          background: var(--surface-2); border: 1px solid var(--border-2);
          font-size: 13px; font-weight: 600; color: var(--accent-3); margin-bottom: 16px;
        }
        .contact-form { display: flex; flex-direction: column; gap: 20px; }
        .form-group { display: flex; flex-direction: column; gap: 6px; }
        .form-group label { font-size: 13px; font-weight: 600; color: var(--text-2); }
        .form-success { color: var(--success); font-size: 14px; text-align: center; padding: 10px; background: rgba(34,197,94,.1); border-radius: var(--radius-sm); border: 1px solid rgba(34,197,94,.2); }
        .form-error   { color: var(--error);   font-size: 14px; text-align: center; padding: 10px; background: rgba(239,68,68,.1);  border-radius: var(--radius-sm); border: 1px solid rgba(239,68,68,.2); }
      `}</style>
    </main>
  );
}
