import React from 'react';

export default function FinanceCardArt({ modelType, primary = '#10b981', accent = '#f59e0b' }) {
  return (
    <svg viewBox="0 0 400 186" className="card-svg-art" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`fg-${modelType}`} cx="50%" cy="55%" r="72%">
          <stop offset="0%" stopColor={primary} stopOpacity="0.28" />
          <stop offset="65%" stopColor={accent} stopOpacity="0.08" />
          <stop offset="100%" stopColor="#050a12" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="400" height="186" fill={`url(#fg-${modelType})`} />

      {modelType === 'compound' && (
        <g>
          {[0,1,2,3,4,5,6,7].map((i) => {
            const x = 68 + i * 34;
            const ph = 18 + i * 8;
            const gh = Math.pow(i, 1.8) * 2.1;
            return (
              <g key={i}>
                <rect x={x} y={160 - ph} width="22" height={ph} rx="3" fill="#38bdf8" opacity="0.82" />
                <rect x={x} y={160 - ph - gh} width="22" height={gh} rx="3" fill={i === 7 ? accent : primary} opacity="0.92" />
              </g>
            );
          })}
        </g>
      )}
      {modelType === 'sip_race' && (
        <g>
          <rect x="115" y="28" width="54" height="132" rx="8" fill={primary} opacity="0.88" />
          <rect x="230" y="92" width="54" height="68" rx="8" fill={accent} opacity="0.88" />
          <ellipse cx="142" cy="24" rx="34" ry="8" fill="none" stroke="#34d399" strokeWidth="3" />
          <text x="142" y="176" fill="#34d399" fontSize="11" textAnchor="middle" fontWeight="700">25 YRS</text>
          <text x="257" y="176" fill={accent} fontSize="11" textAnchor="middle" fontWeight="700">DELAYED</text>
        </g>
      )}
      {modelType === 'inflation' && (
        <g>
          {[0,1,2,3,4,5].map((i) => {
            const x = 82 + i * 42;
            const ch = Math.max(14, 96 - i * 16);
            const ih = 45 + i * 17;
            return (
              <g key={i}>
                <rect x={x} y={154 - ih} width="16" height={ih} rx="4" fill={primary} opacity="0.85" />
                <rect x={x + 18} y={154 - ch} width="16" height={ch} rx="4" fill="#fb7185" opacity="0.85" />
              </g>
            );
          })}
        </g>
      )}
      {modelType === 'portfolio' && (
        <g>
          <ellipse cx="200" cy="95" rx="115" ry="38" fill="none" stroke="#38bdf8" strokeWidth="1.5" opacity="0.45" />
          <ellipse cx="200" cy="95" rx="78" ry="26" fill="none" stroke={primary} strokeWidth="1.8" opacity="0.6" />
          <circle cx="200" cy="95" r="22" fill={accent} />
          <circle cx="122" cy="95" r="11" fill={primary} />
          <circle cx="290" cy="70" r="13" fill="#38bdf8" />
          <circle cx="265" cy="126" r="9" fill="#a78bfa" />
        </g>
      )}
      {modelType === 'ai_funnel' && (
        <g>
          {[0,1,2,3].map((i) => (
            <ellipse key={i} cx="200" cy={40 + i * 36} rx={110 - i * 22} ry={14 - i * 2} fill="none" stroke={['#38bdf8','#a78bfa','#10b981','#f59e0b'][i]} strokeWidth="4" />
          ))}
          {[0,1,2,3,4,5].map((i) => <circle key={i} cx={165 + i * 14} cy={52 + (i % 3) * 32} r="3.5" fill="#fde047" />)}
        </g>
      )}
      {modelType === 'debt' && (
        <g>
          {[[88, 128, '#fb7185'], [156, 86, '#f59e0b'], [224, 56, '#38bdf8'], [292, 38, '#10b981']].map(([x, h, col], i) => (
            <rect key={i} x={x} y={162 - h} width="38" height={h} rx="6" fill={col} opacity="0.88" />
          ))}
        </g>
      )}
    </svg>
  );
}
