import React, { useState, useMemo } from 'react';
import { Sparkles, Copy, Download, Clock } from 'lucide-react';
import Finance3DViewer from './Finance3DViewer.jsx';
import { MODEL_TYPES } from '../config/site.js';

export default function CreatorStudio({ queue, lang, onAddLocal, onToast }) {
  const isHi = lang === 'hi';
  const [titleEn, setTitleEn] = useState('How ₹500/Day Habit Builds Massive Long-Term Freedom');
  const [titleHi, setTitleHi] = useState('रोज़ ₹500 की आदत लंबी आज़ादी कैसे बनाती है?');
  const [category, setCategory] = useState('investing');
  const [modelType, setModelType] = useState('compound');
  const [bodyEn, setBodyEn] = useState('Small daily savings redirected into disciplined compounding create extraordinary results over 20–30 years.');
  const [bodyHi, setBodyHi] = useState('हर दिन की छोटी बचत नियमित कंपाउंडिंग के ज़रिए 20–30 साल में विशाल फंड बनाती है।');

  const draft = useMemo(() => ({
    slug: titleEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40) + '-' + new Date().toISOString().slice(5, 10),
    category, modelType, modelConfig: { primaryColor: '#10b981', accentColor: '#f59e0b' },
    publishedAt: new Date().toISOString().slice(0, 10), readMinutes: 4,
    titleEn, titleHi, subtitleEn: bodyEn, subtitleHi: bodyHi, excerptEn: bodyEn, excerptHi: bodyHi,
    analogyEn: bodyEn, analogyHi: bodyHi,
    sections: [{ headingEn: '1. Core Insight', headingHi: '1. मुख्य सिद्धांत', bodyEn, bodyHi }],
    steps: [{ titleEn: 'Explore 3D Simulation', titleHi: '3D मॉडल देखें', descEn: 'Adjust sliders above.', descHi: 'ऊपर स्लाइडर बदलकर देखें।', paramA: 0.6 }],
    takeawaysEn: [bodyEn], takeawaysHi: [bodyHi], quiz: null
  }), [titleEn, titleHi, category, modelType, bodyEn, bodyHi]);

  return (
    <main className="container" style={{ padding: '36px 24px 68px' }}>
      <span className="eyebrow"><Sparkles size={14} /> Live 3D Guide Studio</span>
      <h1 style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)', marginBottom: 18 }}>{isHi ? 'नया 3D फाइनेंस / AI गाइड बनाएँ' : 'Create a New Interactive 3D Guide'}</h1>
      <div className="studio-grid">
        <div className="glass-panel">
          <div className="form-field"><label>Category</label><select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}><option value="investing">SIP &amp; Wealth</option><option value="ai_income">AI &amp; Automation</option><option value="money_smart">Tax, Debt &amp; Inflation</option></select></div>
          <div className="form-field"><label>3D Engine</label><select className="form-select" value={modelType} onChange={(e) => setModelType(e.target.value)}>{MODEL_TYPES.map((m) => <option key={m.id} value={m.id}>{m.labelEn}</option>)}</select></div>
          <div className="form-field"><label>Title (English)</label><input className="form-input" value={titleEn} onChange={(e) => setTitleEn(e.target.value)} /></div>
          <div className="form-field"><label>Title (हिन्दी)</label><input className="form-input hindi-text" value={titleHi} onChange={(e) => setTitleHi(e.target.value)} /></div>
          <div className="form-field"><label>Explanation (English)</label><textarea className="form-textarea" value={bodyEn} onChange={(e) => setBodyEn(e.target.value)} /></div>
          <div className="form-field"><label>व्याख्या (हिन्दी)</label><textarea className="form-textarea hindi-text" value={bodyHi} onChange={(e) => setBodyHi(e.target.value)} /></div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn btn-primary btn-sm" onClick={() => { onAddLocal(draft); onToast('Added to live preview!'); }}><Sparkles size={14} /> Add Preview</button>
            <button className="btn btn-secondary btn-sm" onClick={async () => { await navigator.clipboard.writeText(JSON.stringify(draft, null, 2)); onToast('JSON copied!'); }}><Copy size={14} /> Copy JSON</button>
            <button className="btn btn-secondary btn-sm" onClick={() => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' })); a.download = `${draft.slug}.json`; a.click(); }}><Download size={14} /> Download</button>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '12px 18px', borderBottom: '1px solid rgba(148,163,184,0.14)', fontWeight: 600 }}>Live 3D Preview</div>
            <Finance3DViewer modelType={modelType} lang={isHi ? 'hi' : 'en'} compact />
          </div>
          <div className="glass-panel">
            <h3 style={{ fontSize: '1.02rem', marginBottom: 10, display: 'flex', gap: 7, alignItems: 'center' }}><Clock size={16} style={{ color: '#10b981' }} /> Upcoming Auto Queue ({queue.length} ready)</h3>
            <div className="queue-preview">{queue.slice(0, 4).map((q, i) => <div key={q.slug} className="queue-item"><span><strong>Day +{i + 1}:</strong> {isHi ? q.titleHi : q.titleEn}</span></div>)}</div>
          </div>
        </div>
      </div>
    </main>
  );
}
