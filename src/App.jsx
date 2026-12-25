import React, { useEffect, useMemo, useState } from 'react';
import { Search, Sparkles, ArrowRight, Clock, Calendar, Bot, Globe, ExternalLink, CheckCircle2, Key, CreditCard } from 'lucide-react';
import postsData from './data/posts.json';
import queueData from './data/upcoming_queue.json';
import { CATEGORIES, SITE_CONFIG } from './config/site.js';
import Navbar from './components/Navbar.jsx';
import Finance3DViewer from './components/Finance3DViewer.jsx';
import FinanceCardArt from './components/FinanceCardArt.jsx';
import GuideDetail from './components/GuideDetail.jsx';
import CreatorStudio from './components/CreatorStudio.jsx';
import PartnerPage from './components/PartnerPage.jsx';
import LegalPage from './components/LegalPage.jsx';
import AdSlot from './components/AdSlot.jsx';
import SupportModal from './components/SupportModal.jsx';
import { injectAnalytics, injectAdSenseScript, updateSEOHead, recordPageView } from './utils/seo.js';

const HERO_PRESETS = [
  { id: 'compound', labelEn: 'SIP 3D', labelHi: 'SIP पहाड़' },
  { id: 'sip_race', labelEn: 'Start vs Wait', labelHi: 'रेस' },
  { id: 'portfolio', labelEn: 'Portfolio', labelHi: 'पोर्टफोलियो' },
  { id: 'ai_funnel', labelEn: 'AI Funnel', labelHi: 'AI फ़नल' }
];

function parseRoute() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  if (raw.startsWith('/guide/')) return { view: 'detail', slug: raw.replace('/guide/', '') };
  if (raw === '/studio') return { view: 'studio' };
  if (raw === '/partner') return { view: 'partner' };
  if (raw === '/legal') return { view: 'legal' };
  if (raw === '/about') return { view: 'about' };
  return { view: 'home' };
}

export default function App() {
  const [routeObj, setRouteObj] = useState(parseRoute);
  const [lang, setLang] = useState('dual');
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [heroModel, setHeroModel] = useState(HERO_PRESETS[0]);
  const [supportOpen, setSupportOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [localPosts, setLocalPosts] = useState([]);

  useEffect(() => { injectAnalytics(); injectAdSenseScript(); }, []);
  useEffect(() => {
    const fn = () => setRouteObj(parseRoute());
    window.addEventListener('hashchange', fn);
    return () => window.removeEventListener('hashchange', fn);
  }, []);

  useEffect(() => {
    recordPageView(window.location.hash || '#/');
    if (routeObj.view === 'home') {
      updateSEOHead({
        title: 'WealthAI 3D — Personal Finance, SIP Investing & AI Automation in 3D',
        description: 'Interactive 3D calculators & visual guides covering SIP compounding, inflation, asset allocation, debt payoff, and AI income automation in Hindi & English.',
        canonicalPath: '',
        jsonLd: { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_CONFIG.brandName, url: `${SITE_CONFIG.siteUrl}/`, inLanguage: ['en', 'hi'] }
      });
    }
  }, [routeObj]);

  const showToast = (m) => { setToast(m); setTimeout(() => setToast(''), 3200); };
  const navigate = (p) => { window.location.hash = `#${p}`; window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const allPosts = useMemo(() => [...localPosts, ...postsData], [localPosts]);
  const filtered = useMemo(() => allPosts.filter((p) => {
    if (category !== 'all' && p.category !== category) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return p.titleEn.toLowerCase().includes(q) || p.titleHi.toLowerCase().includes(q) || p.excerptEn.toLowerCase().includes(q);
  }), [allPosts, category, query]);

  const activePost = useMemo(() => routeObj.view === 'detail' ? (allPosts.find((p) => p.slug === routeObj.slug) || allPosts[0]) : null, [routeObj, allPosts]);
  const isHi = lang === 'hi';
  const navRoute = routeObj.view === 'studio' ? '/studio' : routeObj.view === 'partner' ? '/partner' : routeObj.view === 'about' ? '/about' : routeObj.view === 'legal' ? '/legal' : '/';

  return (
    <div>
      <Navbar route={navRoute} navigate={navigate} lang={lang} setLang={setLang} onOpenSupport={() => setSupportOpen(true)} />

      {routeObj.view === 'detail' && activePost && (
        <GuideDetail post={activePost} allPosts={allPosts} lang={lang} onBack={() => navigate('/')} onSelectPost={(slug) => navigate(`/guide/${slug}`)} onPartnerClick={() => navigate('/partner')} onToast={showToast} />
      )}

      {routeObj.view === 'studio' && <CreatorStudio queue={queueData} lang={lang} onAddLocal={(d) => setLocalPosts((prev) => [d, ...prev])} onToast={showToast} />}
      {routeObj.view === 'partner' && <PartnerPage lang={lang} totalPosts={allPosts.length} queuedPosts={queueData.length} onToast={showToast} />}
      {routeObj.view === 'legal' && <LegalPage />}

      {routeObj.view === 'about' && (
        <main className="container" style={{ padding: '40px 24px 68px', maxWidth: 920 }}>
          <span className="eyebrow"><Bot size={14} /> Automated 2-Site Media Empire</span>
          <h1 style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.7rem)', marginBottom: 12 }}>WealthAI 3D — Empire Automation Hub</h1>
          <p style={{ color: '#94a3b8', marginBottom: 24 }}>Staggered daily auto-publishing runs at <strong>{SITE_CONFIG.dailyPublishTimeIST}</strong> — 1 hour after TheoryVerse 3D so your empire ships <strong>2 fresh bilingual 3D articles every day</strong>!</p>
          <div style={{ display: 'grid', gap: 16 }}>
            <div className="glass-panel"><h3 style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}><CheckCircle2 size={18} style={{ color: '#10b981' }} /> 1. Live Revenue &amp; Proposals Connected</h3><p style={{ margin: 0, color: '#cbd5e1' }}>Direct UPI (<strong>{SITE_CONFIG.support.upiId}</strong>) and WhatsApp Brand Proposals (<strong>+{SITE_CONFIG.business.whatsappNumber}</strong>) are active out of the box.</p></div>
            <div className="glass-panel"><h3 style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}><Key size={18} style={{ color: '#38bdf8' }} /> 2. Infinite AI Posts (Optional GEMINI_API_KEY)</h3><p style={{ margin: 0, color: '#cbd5e1' }}>Add <code>GEMINI_API_KEY</code> inside GitHub Repo → Settings → Secrets → Actions to generate endless new high-RPM guides even after all {queueData.length} queued articles publish.</p></div>
            <div className="glass-panel"><h3 style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}><CreditCard size={18} style={{ color: '#f59e0b' }} /> 3. Recommended Custom Domains for Search</h3><p style={{ margin: 0, color: '#cbd5e1' }}>When ready to upgrade from <code>github.io</code>, top SEO domain picks are <strong>wealthai3d.in</strong>, <strong>wealthai3d.com</strong>, or <strong>paisaai3d.in</strong> (instant free HTTPS on GitHub Pages).</p></div>
            <div className="glass-panel"><h3 style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}><Globe size={18} style={{ color: '#a78bfa' }} /> 4. Sister Empire Site</h3><a href={SITE_CONFIG.networkSites[0].url} target="_blank" rel="noreferrer" style={{ color: '#38bdf8', fontWeight: 600 }}>Open TheoryVerse 3D (Science, Quantum, Biology &amp; AI) ↗</a></div>
          </div>
        </main>
      )}

      {routeObj.view === 'home' && (
        <main className="container">
          <section className="hero">
            <div className="hero-grid">
              <div>
                <div className="eyebrow"><span className="pulse-dot" /> {isHi ? 'रोज़ नया 3D फाइनेंस & AI गाइड • हिंदी + English' : 'Daily Auto-Published 3D Finance & AI Guides'}</div>
                <h1 className="hero-title">
                  {isHi ? <>पैसा और <span className="gradient">AI ऑटोमेशन</span> को 3D में समझें</> : <>Build Wealth &amp; <span className="gradient">AI Income</span> in Living 3D</>}
                </h1>
                <p className={`hero-subtitle ${isHi ? 'hindi-text' : ''}`}>
                  {isHi ? 'SIP कंपाउंडिंग, महंगाई, पोर्टफोलियो, कर्ज़ मुक्ति और n8n/AI बिज़नेस सिस्टम — लाइव ₹ गणित और आसान हिंदी + इंग्लिश में।' : 'Explore SIP compounding, inflation, smart Indian asset allocation, debt freedom, and AI automation systems through live interactive 3D calculators.'}
                </p>
                <div className="hero-cta">
                  <button className="btn btn-primary" onClick={() => navigate(`/guide/${allPosts[0].slug}`)}><Sparkles size={16} /> {isHi ? 'पहला 3D कैलकुलेटर खोलें' : 'Launch 3D SIP Mountain'}</button>
                  <button className="btn btn-secondary" onClick={() => navigate('/partner')}>{isHi ? 'विज्ञापन / स्पॉन्सर' : 'Partner With Us'}</button>
                </div>
                <div className="hero-stats">
                  <div className="stat-box"><div className="stat-value">{allPosts.length}</div><div className="stat-label">{isHi ? 'लाइव 3D गाइड' : 'Live 3D Guides'}</div></div>
                  <div className="stat-box"><div className="stat-value">{queueData.length}+</div><div className="stat-label">{isHi ? 'डेली क्यू' : 'Daily Queued'}</div></div>
                  <div className="stat-box"><div className="stat-value">EN / हिं</div><div className="stat-label">{isHi ? 'दोनों भाषाएँ' : 'Dual Language'}</div></div>
                </div>
              </div>

              <div className="hero-stage">
                <Finance3DViewer modelType={heroModel.id} lang={isHi ? 'hi' : 'en'} compact />
                <div className="hero-stage-caption">
                  <span style={{ color: '#cbd5e1', fontWeight: 500 }}>{isHi ? '3D इंजन:' : 'Switch 3D Engine:'}</span>
                  <div className="stage-switcher">
                    {HERO_PRESETS.map((p) => (
                      <button key={p.id} className={`stage-chip ${heroModel.id === p.id ? 'active' : ''}`} onClick={() => setHeroModel(p)}>{isHi ? p.labelHi : p.labelEn}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="toolbar">
              <div className="category-pills">
                {Object.values(CATEGORIES).map((c) => (
                  <button key={c.id} className={`category-pill ${category === c.id ? 'active' : ''}`} style={{ '--pill-color': c.color }} onClick={() => setCategory(c.id)}>
                    <span className="dot" style={{ background: c.color }} /> {isHi ? c.labelHi : c.labelEn}
                  </button>
                ))}
              </div>
              <div className="search-box">
                <Search size={16} />
                <input className="search-input" placeholder={isHi ? 'खोजें (SIP, AI, Inflation, Gold)...' : 'Search (SIP, AI, Inflation, Debt)...'} value={query} onChange={(e) => setQuery(e.target.value)} />
              </div>
            </div>

            <div className="section-head">
              <div>
                <h2 className="section-title">{isHi ? 'इंटरैक्टिव 3D वेल्थ और AI लाइब्रेरी' : 'Interactive 3D Finance & AI Library'}</h2>
                <p className="section-desc" style={{ margin: '4px 0 0' }}>{isHi ? 'हाई-सर्च भारतीय व वैश्विक विषय — लाइव कैलकुलेशन और क्विज़ के साथ।' : 'Research-backed high-intent topics with live INR simulations and quick quizzes.'}</p>
              </div>
              <span style={{ color: '#94a3b8', fontSize: '0.88rem' }}>{filtered.length} guides</span>
            </div>

            <div className="theory-grid">
              {filtered.map((item) => {
                const cat = CATEGORIES[item.category] || CATEGORIES.investing;
                return (
                  <article key={item.slug} className="theory-card" style={{ '--card-accent': cat.color }} onClick={() => navigate(`/guide/${item.slug}`)}>
                    <div className="card-preview">
                      <div className="card-preview-badges">
                        <span className="badge" style={{ color: cat.color, borderColor: cat.color }}><span className="dot" style={{ background: cat.color }} /> {isHi ? cat.labelHi : cat.labelEn}</span>
                        <span className="badge">3D • {item.modelType.toUpperCase()}</span>
                      </div>
                      <FinanceCardArt modelType={item.modelType} primary={item.modelConfig?.primaryColor || cat.color} accent={item.modelConfig?.accentColor || cat.accent} />
                    </div>
                    <div className="card-body">
                      <div className="card-meta">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Calendar size={12} /> {item.publishedAt}</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Clock size={12} /> {item.readMinutes} min</span>
                        <span>EN • हिं</span>
                      </div>
                      <h3 className="card-title">{isHi ? item.titleHi : item.titleEn}</h3>
                      {lang === 'dual' && <div className="card-subtitle-hi">{item.titleHi}</div>}
                      <p className={`card-excerpt ${isHi ? 'hindi-text' : ''}`}>{isHi ? item.excerptHi : item.excerptEn}</p>
                      <div className="card-footer"><span>{isHi ? 'लाइव 3D कैलकुलेटर खोलें' : 'Open Interactive 3D'}</span><ArrowRight size={16} /></div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <div style={{ marginBottom: 32 }}>
            <AdSlot slotKey="homeFeed" lang={lang} onPartnerClick={() => navigate('/partner')} />
          </div>

          <section className="daily-banner">
            <div>
              <span className="eyebrow" style={{ marginBottom: 10 }}><Bot size={14} /> Empire Auto-Publisher</span>
              <h2 style={{ fontSize: '1.55rem', marginBottom: 10 }}>{isHi ? 'हमारा 2-साइट मीडिया नेटवर्क' : 'Automated Daily Engine + Sister Site'}</h2>
              <p className={isHi ? 'hindi-text' : ''} style={{ color: '#cbd5e1', marginBottom: 16 }}>
                {isHi ? `रोज़ ${SITE_CONFIG.dailyPublishTimeIST} पर नया गाइड और SEO अपडेट लाइव होता है। हमारी दूसरी वेबसाइट TheoryVerse 3D पर विज्ञान व क्वांटम थ्योरी पढ़ें।` : `Publishes automatically every day at ${SITE_CONFIG.dailyPublishTimeIST} with refreshed sitemap.xml & RSS. Also explore our sister science hub, TheoryVerse 3D!`}
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a className="btn btn-primary btn-sm" href={SITE_CONFIG.networkSites[0].url} target="_blank" rel="noreferrer">TheoryVerse 3D <ExternalLink size={14} /></a>
                <button className="btn btn-secondary btn-sm" onClick={() => navigate('/about')}>Empire Setup</button>
              </div>
            </div>
            <div className="queue-preview">
              <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.05em' }}>NEXT UP IN AUTO QUEUE</div>
              {queueData.slice(0, 3).map((q, i) => <div key={q.slug} className="queue-item"><span><strong style={{ color: '#10b981' }}>#{i + 1}</strong> {isHi ? q.titleHi : q.titleEn}</span></div>)}
            </div>
          </section>
        </main>
      )}

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <strong style={{ color: '#f8fafc', fontFamily: 'var(--font-display)' }}>{SITE_CONFIG.brandName}</strong>
            <div style={{ fontSize: '0.82rem', marginTop: 4 }}>{isHi ? SITE_CONFIG.taglineHi : SITE_CONFIG.taglineEn}</div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', fontSize: '0.84rem' }}>
            <button className="nav-link" onClick={() => navigate('/')}>Explore</button>
            <button className="nav-link" onClick={() => navigate('/partner')}>Partner / Ads</button>
            <button className="nav-link" onClick={() => navigate('/legal')}>Disclaimer &amp; Privacy</button>
            <a className="nav-link" href={SITE_CONFIG.networkSites[0].url} target="_blank" rel="noreferrer">TheoryVerse 3D ↗</a>
            <a className="nav-link" href="./feed.xml" target="_blank" rel="noreferrer">RSS</a>
            <button className="nav-link" onClick={() => setSupportOpen(true)}>UPI Support</button>
          </div>
        </div>
      </footer>

      <SupportModal open={supportOpen} onClose={() => setSupportOpen(false)} lang={lang} />
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
