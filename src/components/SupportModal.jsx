import React, { useState } from 'react';
import { X, Heart, ShieldCheck, Copy, Check, Smartphone, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/site.js';

const AMOUNTS = [49, 99, 299, 499];

export default function SupportModal({ open, onClose, lang }) {
  const [amt, setAmt] = useState(99);
  const [copied, setCopied] = useState(false);
  if (!open) return null;
  const isHi = lang === 'hi';
  const { upiId } = SITE_CONFIG.support;
  const wa = SITE_CONFIG.business?.whatsappNumber;
  const upiUrl = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(SITE_CONFIG.brandName)}${amt ? `&am=${amt}` : ''}&cu=INR&tn=${encodeURIComponent('Support WealthAI 3D')}`;

  const copyUpi = async () => {
    try { await navigator.clipboard.writeText(upiId); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { /* ignore */ }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" role="dialog" aria-modal="true" aria-label="Support WealthAI 3D" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><X size={16} /></button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <div className="brand-icon" style={{ borderColor: 'rgba(245,158,11,0.45)', color: '#f59e0b' }}><Heart size={18} /></div>
          <div>
            <h2 style={{ fontSize: '1.25rem' }}>{isHi ? 'WealthAI 3D को सपोर्ट करें' : 'Support WealthAI 3D'}</h2>
            <p style={{ fontSize: '0.82rem', color: '#94a3b8', margin: 0 }}>{isHi ? 'सीधा UPI • बिना किसी एक्स्ट्रा चार्ज के' : 'Direct UPI • Zero Hidden Fees'}</p>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: 16, borderColor: 'rgba(16,185,129,0.35)', marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8', textTransform: 'uppercase' }}>UPI ID (PhonePe / GPay / Paytm)</div>
              <div style={{ fontWeight: 700, fontSize: '1.08rem', color: '#10b981' }}>{upiId}</div>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={copyUpi}>
              {copied ? <Check size={14} style={{ color: '#10b981' }} /> : <Copy size={14} />}
              {copied ? (isHi ? 'कॉपी हुआ' : 'Copied') : (isHi ? 'कॉपी' : 'Copy')}
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            {AMOUNTS.map((a) => (
              <button key={a} type="button" className={`stage-chip ${amt === a ? 'active' : ''}`} onClick={() => setAmt(a)}>₹{a}</button>
            ))}
            <button type="button" className={`stage-chip ${amt === null ? 'active' : ''}`} onClick={() => setAmt(null)}>Custom</button>
          </div>

          <a className="btn btn-primary" href={upiUrl} style={{ width: '100%' }}>
            <Smartphone size={16} /> {amt ? `Pay ₹${amt} via UPI App` : 'Open UPI App'}
          </a>
        </div>

        {wa && (
          <a className="btn btn-secondary" href={`https://wa.me/${wa}?text=${encodeURIComponent('Hi WealthAI 3D Team, I want to discuss support / a custom 3D project!')}`} target="_blank" rel="noreferrer" style={{ width: '100%', marginBottom: 12, borderColor: 'rgba(16,185,129,0.4)', color: '#6ee7b7' }}>
            <MessageCircle size={16} /> {isHi ? 'WhatsApp पर सीधे बात करें' : 'Chat on WhatsApp'}
          </a>
        )}

        <div style={{ padding: 11, borderRadius: 12, background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.28)', display: 'flex', gap: 9, fontSize: '0.79rem', color: '#a7f3d0' }}>
          <ShieldCheck size={16} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>{isHi ? '100% सुरक्षित: भुगतान सीधे आपके अपने UPI ऐप में खुलता है।' : '100% direct: opens securely in your own UPI app. No card/PIN stored here.'}</span>
        </div>
      </div>
    </div>
  );
}
