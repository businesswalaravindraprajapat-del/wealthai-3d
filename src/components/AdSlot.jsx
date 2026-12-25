import React, { useEffect } from 'react';
import { Megaphone, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site.js';

export default function AdSlot({ slotKey = 'inArticle', lang = 'en', onPartnerClick }) {
  const { enabled, adsenseClientId, slots } = SITE_CONFIG.ads || {};
  const slotId = slots?.[slotKey] || '';
  const hasReal = enabled && adsenseClientId && slotId;

  useEffect(() => {
    if (!hasReal) return;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch { /* ignore */ }
  }, [hasReal, slotId]);

  if (hasReal) {
    return (
      <div className="glass-panel" style={{ padding: 12, textAlign: 'center', margin: '10px 0' }} aria-label="Advertisement">
        <div style={{ fontSize: '0.68rem', color: '#64748b', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>Advertisement</div>
        <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-client={adsenseClientId} data-ad-slot={slotId} data-ad-format="auto" data-full-width-responsive="true" />
      </div>
    );
  }

  const isHi = lang === 'hi';
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14, padding: '16px 20px', borderRadius: 16, background: 'linear-gradient(110deg, rgba(16,185,129,0.09), rgba(245,158,11,0.09))', border: '1px dashed rgba(16,185,129,0.38)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(16,185,129,0.16)', color: '#10b981', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
          <Megaphone size={18} />
        </div>
        <div>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.06em', color: '#10b981', textTransform: 'uppercase' }}>
            {isHi ? 'प्रायोजक स्लॉट • हाई-RPM FinTech/AI' : 'Sponsor Slot • High-RPM FinTech & AI'}
          </div>
          <div style={{ fontSize: '0.92rem', color: '#e2e8f0' }}>
            {isHi ? 'अपने FinTech ऐप, ब्रोकर या AI SaaS को गंभीर भारतीय निवेशकों तक पहुँचाएँ।' : 'Promote your FinTech app, investing platform, or AI SaaS inside interactive 3D guides.'}
          </div>
        </div>
      </div>
      <button className="btn btn-secondary btn-sm" onClick={onPartnerClick}>
        {isHi ? 'प्रस्ताव भेजें' : 'Advertise Here'} <ArrowUpRight size={14} />
      </button>
    </div>
  );
}
