import React, { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, Clock, Lightbulb, CheckCircle2, Share2, HelpCircle, Sparkles, Box, Bookmark, MessageCircle, AlertTriangle } from 'lucide-react';
import Finance3DViewer from './Finance3DViewer.jsx';
import AdSlot from './AdSlot.jsx';
import { CATEGORIES, SITE_CONFIG } from '../config/site.js';
import { updateSEOHead, isBookmarked, toggleBookmark } from '../utils/seo.js';

export default function GuideDetail({ post, allPosts, lang, onBack, onSelectPost, onPartnerClick, onToast }) {
  const [activeStep, setActiveStep] = useState(-1);
  const [trigger, setTrigger] = useState(null);
  const [quizAns, setQuizAns] = useState(null);
  const [progress, setProgress] = useState(0);
  const [saved, setSaved] = useState(() => isBookmarked(post.slug));

  useEffect(() => {
    setActiveStep(-1); setTrigger(null); setQuizAns(null); setSaved(isBookmarked(post.slug));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateSEOHead({
      title: `${post.titleEn} | ${SITE_CONFIG.brandName}`,
      description: post.excerptEn,
      canonicalPath: `#/guide/${post.slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.titleEn,
        alternativeHeadline: post.titleHi,
        description: post.excerptEn,
        datePublished: post.publishedAt,
        inLanguage: ['en', 'hi'],
        publisher: { '@type': 'Organization', name: SITE_CONFIG.brandName }
      }
    });
  }, [post.slug, post.titleEn, post.titleHi, post.excerptEn, post.publishedAt]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const t = h.scrollHeight - h.clientHeight;
      setProgress(t > 0 ? Math.min(100, (h.scrollTop / t) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cat = CATEGORIES[post.category] || CATEGORIES.investing;
  const isHi = lang === 'hi';
  const isDual = lang === 'dual';
  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const shareWA = () => window.open(`https://wa.me/?text=${encodeURIComponent(`${isHi ? post.titleHi : post.titleEn}\n${isHi ? post.subtitleHi : post.subtitleEn}\n\n3D में देखें: ${window.location.href}`)}`, '_blank', 'noopener,noreferrer');
  const shareX = () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${post.titleEn} — 3D Interactive Guide`)}&url=${encodeURIComponent(window.location.href)}`, '_blank', 'noopener,noreferrer');
  const copyLink = async () => { try { await navigator.clipboard.writeText(window.location.href); onToast(isHi ? 'लिंक कॉपी हो गया!' : 'Link copied!'); } catch { /* ignore */ } };

  return (
    <div className="detail-page">
      <div className="reading-progress" style={{ width: `${progress}%` }} />
      <div className="container">
        <button className="back-link" onClick={onBack}><ArrowLeft size={16} /> {isHi ? 'सभी गाइड देखें' : 'Back to all guides'}</button>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <span className="badge" style={{ color: cat.color, borderColor: cat.color }}><span className="dot" style={{ background: cat.color }} /> {isHi ? cat.labelHi : cat.labelEn}</span>
          <span className="badge"><Box size={12} /> Live 3D ({post.modelType})</span>
        </div>

        <h1 className="detail-title">{isHi ? post.titleHi : post.titleEn}</h1>
        {isDual && <div className="card-subtitle-hi" style={{ fontSize: '1.22rem' }}>{post.titleHi}</div>}
        <p className={`detail-subtitle ${isHi ? 'hindi-text' : ''}`}>{isHi ? post.subtitleHi : post.subtitleEn}</p>

        <div className="detail-meta-row">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Calendar size={14} /> {post.publishedAt}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Clock size={14} /> {post.readMinutes} min</span>
          <button className="btn btn-secondary btn-sm" onClick={shareWA} style={{ borderColor: 'rgba(16,185,129,0.45)', color: '#34d399' }}><MessageCircle size={14} /> WhatsApp</button>
          <button className="btn btn-secondary btn-sm" onClick={shareX}>𝕏 Post</button>
          <button className="btn btn-secondary btn-sm" onClick={copyLink}><Share2 size={14} /> {isHi ? 'कॉपी' : 'Copy'}</button>
          <button className="btn btn-secondary btn-sm" onClick={() => { const s = toggleBookmark(post.slug); setSaved(s); onToast(s ? 'Saved!' : 'Removed'); }} style={saved ? { borderColor: '#f59e0b', color: '#f59e0b' } : undefined}>
            <Bookmark size={14} fill={saved ? '#f59e0b' : 'none'} /> {saved ? 'Saved' : 'Save'}
          </button>
        </div>

        <Finance3DViewer modelType={post.modelType} modelConfig={post.modelConfig} lang={isHi ? 'hi' : 'en'} externalTrigger={trigger} />

        <div className="article-layout">
          <article className="article-main">
            <div style={{ display: 'flex', gap: 10, padding: '11px 15px', borderRadius: 12, background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.28)', fontSize: '0.8rem', color: '#fde68a', alignItems: 'center' }}>
              <AlertTriangle size={16} style={{ flexShrink: 0 }} />
              <span>{isHi ? 'शैक्षिक अस्वीकरण: यह गाइड केवल सिमुलेशन व सीखने के लिए है, SEBI-पंजीकृत निवेश सलाह नहीं।' : 'Educational Disclaimer: Interactive calculations are illustrative simulations only — not SEBI-registered investment advice.'}</span>
            </div>

            <section className="glass-panel analogy-box">
              <h2 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, color: '#f59e0b' }}><Lightbulb size={20} /> {isHi ? 'आसान उदाहरण' : 'Easy Real-World Analogy'}</h2>
              {isDual ? (
                <div className="dual-grid">
                  <div className="dual-col"><span className="lang-tag en">English</span><p style={{ margin: 0 }}>{post.analogyEn}</p></div>
                  <div className="dual-col"><span className="lang-tag hi">हिन्दी</span><p className="hindi-text" style={{ margin: 0 }}>{post.analogyHi}</p></div>
                </div>
              ) : <p className={isHi ? 'hindi-text' : ''} style={{ margin: 0 }}>{isHi ? post.analogyHi : post.analogyEn}</p>}
            </section>

            {post.sections.map((s, i) => (
              <section key={i} className="glass-panel">
                <h2 style={{ fontSize: '1.3rem', marginBottom: 12 }}>{isHi ? s.headingHi : s.headingEn}</h2>
                {isDual ? (
                  <div className="dual-grid">
                    <div className="dual-col"><span className="lang-tag en">English</span><p style={{ margin: 0 }}>{s.bodyEn}</p></div>
                    <div className="dual-col"><span className="lang-tag hi">हिन्दी</span><p className="hindi-text" style={{ margin: 0 }}>{s.bodyHi}</p></div>
                  </div>
                ) : <p className={isHi ? 'hindi-text' : ''} style={{ margin: 0 }}>{isHi ? s.bodyHi : s.bodyEn}</p>}
              </section>
            ))}

            <AdSlot slotKey="inArticle" lang={lang} onPartnerClick={onPartnerClick} />

            <section className="glass-panel">
              <h2 style={{ fontSize: '1.22rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}><CheckCircle2 size={20} style={{ color: '#10b981' }} /> {isHi ? 'मुख्य बातें' : 'Key Takeaways'}</h2>
              <ul className={`takeaway-list ${isHi ? 'hindi-text' : ''}`}>
                {(isHi ? post.takeawaysHi : post.takeawaysEn).map((t, i) => <li key={i}><span style={{ color: '#10b981' }}>✓</span><span>{t}</span></li>)}
              </ul>
            </section>

            {post.quiz && (
              <section className="glass-panel">
                <h2 style={{ fontSize: '1.22rem', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}><HelpCircle size={20} style={{ color: '#38bdf8' }} /> {isHi ? 'त्वरित क्विज़' : 'Quick Check Quiz'}</h2>
                <p className={isHi ? 'hindi-text' : ''} style={{ fontWeight: 600 }}>{isHi ? post.quiz.questionHi : post.quiz.questionEn}</p>
                {(isHi ? post.quiz.optionsHi : post.quiz.optionsEn).map((opt, idx) => {
                  let cls = 'quiz-option';
                  if (quizAns !== null) cls += idx === post.quiz.correctIndex ? ' correct' : quizAns === idx ? ' wrong' : '';
                  return <button key={idx} className={`${cls} ${isHi ? 'hindi-text' : ''}`} onClick={() => setQuizAns(idx)}>{String.fromCharCode(65 + idx)}. {opt}</button>;
                })}
                {quizAns !== null && (
                  <div style={{ marginTop: 10, padding: 13, borderRadius: 12, background: quizAns === post.quiz.correctIndex ? 'rgba(16,185,129,0.14)' : 'rgba(251,113,133,0.14)', border: `1px solid ${quizAns === post.quiz.correctIndex ? '#10b981' : '#fb7185'}` }}>
                    <strong>{quizAns === post.quiz.correctIndex ? (isHi ? 'सही जवाब!' : 'Spot on!') : (isHi ? 'सही उत्तर देखें:' : 'Good try — explanation:')}</strong>{' '}
                    <span className={isHi ? 'hindi-text' : ''}>{isHi ? post.quiz.explainHi : post.quiz.explainEn}</span>
                  </div>
                )}
              </section>
            )}
          </article>

          <aside className="sidebar">
            {post.steps?.length > 0 && (
              <div className="glass-panel">
                <h3 style={{ fontSize: '1.04rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 7 }}><Sparkles size={17} style={{ color: '#10b981' }} /> {isHi ? '3D सिमुलेशन स्टेप्स' : 'Guided 3D Steps'}</h3>
                {post.steps.map((st, i) => (
                  <div key={i} className={`step-item ${activeStep === i ? 'active' : ''}`} onClick={() => { setActiveStep(i); setTrigger({ ...st, _t: Date.now() }); window.scrollTo({ top: 180, behavior: 'smooth' }); }}>
                    <div className="step-num">{i + 1}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.89rem' }}>{isHi ? st.titleHi : st.titleEn}</div>
                      <div className={isHi ? 'hindi-text' : ''} style={{ fontSize: '0.79rem', color: '#94a3b8' }}>{isHi ? st.descHi : st.descEn}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="glass-panel">
              <h3 style={{ fontSize: '1.04rem', marginBottom: 12 }}>{isHi ? 'अगले गाइड पढ़ें' : 'Explore Next'}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {related.map((r) => (
                  <div key={r.slug} className="related-item" onClick={() => onSelectPost(r.slug)}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: (CATEGORIES[r.category] || CATEGORIES.investing).color }}>{isHi ? (CATEGORIES[r.category] || CATEGORIES.investing).labelHi : (CATEGORIES[r.category] || CATEGORIES.investing).labelEn}</span>
                    <span style={{ fontSize: '0.89rem', fontWeight: 600 }}>{isHi ? r.titleHi : r.titleEn}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
