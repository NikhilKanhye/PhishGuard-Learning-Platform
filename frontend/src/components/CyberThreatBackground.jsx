import React from 'react';
/** Purely decorative SVG animation: fictional phishing messages travel across a
 * security network, get scanned and intercepted by a central shield. */
// Renders the animated cybersecurity background.
export default function CyberThreatBackground() {

  const messages = [
    { id: 1, cls: 'pg-mail-a', label: 'Suspicious email' },
    { id: 2, cls: 'pg-mail-b', label: 'Fake login' },
    { id: 3, cls: 'pg-mail-c', label: 'Phishing link' },
    { id: 4, cls: 'pg-mail-d', label: 'Blocked threat' },
    { id: 5, cls: 'pg-mail-e', label: 'Spoofed sender' },
    { id: 6, cls: 'pg-mail-f', label: 'Unsafe attachment' },
  ];
  return <div className="pg-cyber-scene" aria-hidden="true">
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>

        <radialGradient id="pg-aura">
          <stop stopColor="#1fd3c4" stopOpacity=".22" />
          <stop offset=".65" stopColor="#6385dc" stopOpacity=".08" />
          <stop offset="1" stopColor="#6385dc" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="pg-mail-fill" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffffff" stopOpacity=".93" />
          <stop offset="1" stopColor="#dcf9fa" stopOpacity=".88" />
        </linearGradient>
      </defs>
      <circle cx="720" cy="450" r="380" fill="url(#pg-aura)" className="pg-aura" />
      <g className="pg-network" stroke="#198c9e" strokeWidth="2" fill="none" strokeDasharray="8 13" opacity=".35">

        <path d="M0 170L280 280L720 450L1150 170L1440 260" />
        <path d="M0 740L350 610L720 450L1080 690L1440 630" />

        <path d="M100 450L440 450L720 450L1040 450L1440 450" />
      </g>
      <g className="pg-scan-ring" fill="none" stroke="#15adac">
        <circle cx="720" cy="450" r="174" strokeWidth="3" opacity=".55" />
        <circle cx="720" cy="450" r="232" strokeWidth="2" opacity=".3" strokeDasharray="9 14" />
      </g>
      <g className="pg-radar" fill="none" stroke="#0f9e9d" strokeWidth="4" strokeLinecap="round">
        <path d="M720 450L720 225" opacity=".65" />
      </g>
      <g className="pg-center-shield">

        <path d="M720 346l68 26v68c0 57-37 94-68 110-31-16-68-53-68-110v-68z" fill="#e4fffb" fillOpacity=".72" stroke="#098e90" strokeWidth="8" />

        <path d="M685 444l25 25 48-52" fill="none" stroke="#0a8c8c" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {messages.map(m => <g key={m.id} className={'pg-flying-mail ' + m.cls}>

        <rect x="-47" y="-32" width="94" height="64" rx="11" fill="url(#pg-mail-fill)" stroke="#169baf" strokeWidth="3" />

        <path d="M-41 -23L0 8L41 -23" fill="none" stroke="#148c9b" strokeWidth="4" strokeLinecap="round" />

        <circle cx="39" cy="-25" r="15" fill="#fa6d78" />

        <path d="M39 -33v11m0 5v1" stroke="white" strokeWidth="4" strokeLinecap="round" />
      </g>)}
      <g className="pg-blocked pg-blocked-a">
        <circle r="29" fill="#fff0f0" stroke="#e35c6b" strokeWidth="4" />
        <path d="M-11 -11L11 11M11 -11L-11 11" stroke="#d4495b" strokeWidth="6" strokeLinecap="round" />
      </g>
      <g className="pg-blocked pg-blocked-b">
        <circle r="29" fill="#fff0f0" stroke="#e35c6b" strokeWidth="4" />
        <path d="M-11 -11L11 11M11 -11L-11 11" stroke="#d4495b" strokeWidth="6" strokeLinecap="round" />
      </g>
      <g fill="#17b9ae" className="pg-nodes">
        <circle cx="280" cy="280" r="8" />
        <circle cx="350" cy="610" r="8" />
        <circle cx="1150" cy="170" r="8" />
        <circle cx="1080" cy="690" r="8" />
      </g>
    </svg>
  </div>;
}

