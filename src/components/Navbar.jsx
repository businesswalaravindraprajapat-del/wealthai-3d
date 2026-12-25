import React, { useState } from 'react';
import { TrendingUp, Compass, Sparkles, Briefcase, Info, Heart, Menu, X } from 'lucide-react';

export default function Navbar({ route, navigate, lang, setLang, onOpenSupport }) {
  const [open, setOpen] = useState(false);
  const go = (p) => { setOpen(false); navigate(p); };
  const isHi = lang === 'hi';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#/" className="brand" onClick={(e) => { e.preventDefault(); go('/'); }}>
          <span className="brand-icon"><TrendingUp size={20} /></span>
          <span>Wealth<span className="accent">AI 3D</span></span>
        </a>

        <nav className={`nav-links ${open ? 'mobile-open' : ''}`}>
          <button className={`nav-link ${route === '/' ? 'active' : ''}`} onClick={() => go('/')}>
            <Compass size={16} /> {isHi ? 'गाइड देखें' : 'Explore'}
          </button>
          <button className={`nav-link ${route === '/studio' ? 'active' : ''}`} onClick={() => go('/studio')}>
            <Sparkles size={16} /> {isHi ? 'नया गाइड' : 'Studio'}
          </button>
          <button className={`nav-link ${route === '/partner' ? 'active' : ''}`} onClick={() => go('/partner')}>
            <Briefcase size={16} /> {isHi ? 'विज्ञापन / प्रस्ताव' : 'Partner'}
          </button>
          <button className={`nav-link ${route === '/about' ? 'active' : ''}`} onClick={() => go('/about')}>
            <Info size={16} /> {isHi ? 'ऑटो सेटअप' : 'Empire Hub'}
          </button>
        </nav>

        <div className="nav-actions">
          <div className="lang-toggle" role="group">
            {[{ id: 'en', l: 'EN' }, { id: 'hi', l: 'हिं' }, { id: 'dual', l: 'Dual' }].map((it) => (
              <button key={it.id} className={`lang-btn ${lang === it.id ? 'active' : ''}`} onClick={() => setLang(it.id)}>{it.l}</button>
            ))}
          </div>
          <button className="btn btn-support btn-sm" onClick={onOpenSupport}>
            <Heart size={14} /> <span className="label">{isHi ? 'सपोर्ट' : 'Support'}</span>
          </button>
          <button className="mobile-menu-btn" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
