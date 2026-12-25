import React from 'react';
import { ShieldCheck, Scale, AlertTriangle } from 'lucide-react';
import { SITE_CONFIG } from '../config/site.js';

export default function LegalPage() {
  return (
    <main className="container" style={{ padding: '38px 24px 70px', maxWidth: 900 }}>
      <span className="eyebrow"><ShieldCheck size={14} /> YMYL, AdSense &amp; Compliance</span>
      <h1 style={{ fontSize: 'clamp(1.85rem, 3.3vw, 2.5rem)', marginBottom: 14 }}>Privacy Policy, Terms &amp; Financial Disclaimer</h1>
      <div style={{ display: 'grid', gap: 18 }}>
        <section className="glass-panel">
          <h2 style={{ fontSize: '1.2rem', marginBottom: 8, display: 'flex', gap: 8, alignItems: 'center' }}><AlertTriangle size={18} style={{ color: '#f59e0b' }} /> 1. Financial Education Disclaimer (Important)</h2>
          <p style={{ color: '#cbd5e1', margin: 0 }}>{SITE_CONFIG.brandName} publishes educational articles, interactive 3D calculators, and illustrative simulations only. We are <strong>not</strong> SEBI-registered investment advisors, tax consultants, or licensed brokers. Mutual funds and market investments are subject to market risks. Always consult a qualified advisor before making financial decisions.</p>
        </section>
        <section className="glass-panel">
          <h2 style={{ fontSize: '1.2rem', marginBottom: 8, display: 'flex', gap: 8, alignItems: 'center' }}><ShieldCheck size={18} style={{ color: '#10b981' }} /> 2. Privacy Policy &amp; Cookies</h2>
          <p style={{ color: '#cbd5e1', margin: 0 }}>We do not sell personal data. When Google Analytics 4 or Google AdSense are enabled, third-party cookies may serve relevant ads and measure aggregate traffic. Bookmarks stay purely inside your browser <code>localStorage</code>. Direct UPI links open inside your own UPI app — no bank PIN or card details touch this website.</p>
        </section>
        <section className="glass-panel">
          <h2 style={{ fontSize: '1.2rem', marginBottom: 8, display: 'flex', gap: 8, alignItems: 'center' }}><Scale size={18} style={{ color: '#38bdf8' }} /> 3. Advertising &amp; Sponsorship Disclosure</h2>
          <p style={{ color: '#cbd5e1', margin: 0 }}>Sponsored guides, custom 3D calculators, affiliate recommendations, and display ads help keep {SITE_CONFIG.brandName} free for bilingual learners. Paid partnerships are always transparently labeled.</p>
        </section>
      </div>
    </main>
  );
}
