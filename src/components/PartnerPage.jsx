import React, { useState } from 'react';
import { Briefcase, Send, Copy, MessageCircle, Layers, Globe, TrendingUp, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../config/site.js';

export default function PartnerPage({ lang, totalPosts, queuedPosts, onToast }) {
  const isHi = lang === 'hi';
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [tier, setTier] = useState(SITE_CONFIG.sponsorTiers[0].id);
  const [message, setMessage] = useState('');
  const [done, setDone] = useState(false);

  const selected = SITE_CONFIG.sponsorTiers.find((t) => t.id === tier) || SITE_CONFIG.sponsorTiers[0];
  const wa = SITE_CONFIG.business?.whatsappNumber;

  const proposalText = () =>
    `Proposal for ${SITE_CONFIG.brandName} Network\nName: ${name}\nCompany: ${company}\nEmail: ${email}\nPackage: ${selected.nameEn} (${selected.priceLabel})\nDetails: ${message}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) { onToast(isHi ? 'कृपया नाम लिखें।' : 'Please enter your name.'); return; }
    try { await navigator.clipboard.writeText(proposalText()); } catch { /* ignore */ }
    if (wa) {
      window.open(`https://wa.me/${wa}?text=${encodeURIComponent(proposalText())}`, '_blank', 'noopener,noreferrer');
    }
    setDone(true);
    onToast(isHi ? 'प्रस्ताव कॉपी हुआ और WhatsApp खुल गया!' : 'Proposal copied & opened in WhatsApp!');
  };

  return (
    <main className="container" style={{ padding: '38px 24px 70px' }}>
      <div style={{ maxWidth: 820, marginBottom: 26 }}>
        <span className="eyebrow"><Briefcase size={14} /> 2-Site Media Empire • Proposals &amp; Ads</span>
        <h1 style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.75rem)', marginBottom: 12 }}>
          {isHi ? 'WealthAI 3D + TheoryVerse 3D के साथ साझेदारी' : 'Advertise Across Our 3D Media Empire'}
        </h1>
        <p className={isHi ? 'hindi-text' : ''} style={{ color: '#94a3b8' }}>
          {isHi ? 'FinTech, Mutual Fund, EdTech और AI SaaS ब्रांड्स के लिए उच्च-RPM हिंदी + इंग्लिश 3D प्लेटफ़ॉर्म।' : 'Reach high-intent Indian & global readers across BOTH WealthAI 3D (Finance & AI) and TheoryVerse 3D (Science & Tech).'}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 28 }}>
        <div className="glass-panel" style={{ padding: 18 }}><Layers size={18} style={{ color: '#10b981', marginBottom: 6 }} /><div className="stat-value">{totalPosts} + {queuedPosts} Queued</div><div className="stat-label">WealthAI 3D Content Engine</div></div>
        <div className="glass-panel" style={{ padding: 18 }}><Globe size={18} style={{ color: '#f59e0b', marginBottom: 6 }} /><div className="stat-value">2 Live Websites</div><div className="stat-label">Cross-Linked Media Network</div></div>
        <div className="glass-panel" style={{ padding: 18 }}><TrendingUp size={18} style={{ color: '#38bdf8', marginBottom: 6 }} /><div className="stat-value">High-RPM Niche</div><div className="stat-label">Finance + Investing + AI SaaS</div></div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18, marginBottom: 30 }}>
        {SITE_CONFIG.sponsorTiers.map((t) => {
          const active = tier === t.id;
          return (
            <div key={t.id} className="glass-panel" onClick={() => setTier(t.id)} style={{ cursor: 'pointer', borderColor: active ? '#10b981' : undefined, background: active ? 'rgba(16,185,129,0.09)' : undefined }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#10b981', textTransform: 'uppercase', marginBottom: 6 }}>{active ? 'Selected' : 'Select Package'}</div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: 6 }}>{isHi ? t.nameHi : t.nameEn}</h3>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700, color: '#f59e0b', marginBottom: 8 }}>{t.priceLabel}</div>
              <p className={isHi ? 'hindi-text' : ''} style={{ margin: 0, color: '#94a3b8', fontSize: '0.9rem' }}>{isHi ? t.descHi : t.descEn}</p>
            </div>
          );
        })}
      </div>

      <div className="studio-grid">
        <form className="glass-panel" onSubmit={handleSubmit}>
          <h2 style={{ fontSize: '1.3rem', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}><Send size={18} style={{ color: '#10b981' }} /> {isHi ? 'सीधे WhatsApp पर प्रस्ताव भेजें' : 'Submit Brand Proposal'}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div className="form-field"><label>Name *</label><input className="form-input" value={name} onChange={(e) => setName(e.target.value)} required /></div>
            <div className="form-field"><label>Brand / Company</label><input className="form-input" value={company} onChange={(e) => setCompany(e.target.value)} /></div>
          </div>
          <div className="form-field"><label>Email</label><input type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div className="form-field"><label>Proposal Details</label><textarea className="form-textarea" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Campaign goal, timeline, product link..." /></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="submit" className="btn btn-primary"><MessageCircle size={15} /> {isHi ? 'WhatsApp से भेजें' : 'Send via WhatsApp'}</button>
            <button type="button" className="btn btn-secondary" onClick={async () => { await navigator.clipboard.writeText(proposalText()); onToast('Copied!'); }}><Copy size={15} /> Copy Text</button>
          </div>
          {done && <div style={{ marginTop: 12, color: '#6ee7b7', fontSize: '0.86rem', display: 'flex', gap: 7, alignItems: 'center' }}><CheckCircle2 size={16} /> Proposal copied &amp; launched in WhatsApp!</div>}
        </form>

        <div className="glass-panel">
          <h3 style={{ marginBottom: 10 }}>Empire Media Network</h3>
          {SITE_CONFIG.networkSites.map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="related-item" style={{ marginBottom: 12 }}>
              <strong style={{ color: '#38bdf8' }}>{s.name} ↗</strong>
              <span style={{ fontSize: '0.84rem', color: '#94a3b8' }}>{isHi ? s.descHi : s.descEn}</span>
            </a>
          ))}
          <p style={{ fontSize: '0.84rem', color: '#94a3b8', margin: 0 }}>Direct UPI Payments: <strong style={{ color: '#10b981' }}>{SITE_CONFIG.support.upiId}</strong></p>
        </div>
      </div>
    </main>
  );
}
