/* Bespoke antique-gold royal linework & emblem SVGs (single shared <defs>) */
(function () {
  function ensureDefs() {
    if (document.getElementById('royalSharedDefs')) return;
    const holder = document.createElement('div');
    holder.setAttribute('aria-hidden', 'true');
    holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;';
    holder.innerHTML = `
      <svg id="royalSharedDefs" width="0" height="0" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldFoil" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f7e7ba" />
            <stop offset="35%" stop-color="#d2aa58" />
            <stop offset="70%" stop-color="#a88032" />
            <stop offset="100%" stop-color="#edd394" />
          </linearGradient>
          <linearGradient id="goldFoilVert" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#f8e8bd" />
            <stop offset="50%" stop-color="#c39846" />
            <stop offset="100%" stop-color="#e8ca85" />
          </linearGradient>
          <linearGradient id="goldMuted" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#e5cb8d" />
            <stop offset="55%" stop-color="#b89042" />
            <stop offset="100%" stop-color="#8c6927" />
          </linearGradient>
          <radialGradient id="ivoryGlow" cx="40%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#fffdf6" />
            <stop offset="65%" stop-color="#efe6cf" />
            <stop offset="100%" stop-color="#c8b998" />
          </radialGradient>
          <radialGradient id="royalMaroon" cx="35%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#73222e" />
            <stop offset="60%" stop-color="#4a141c" />
            <stop offset="100%" stop-color="#2b0b10" />
          </radialGradient>
          <radialGradient id="haldiAmber" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#ffe590" />
            <stop offset="60%" stop-color="#dfa22a" />
            <stop offset="100%" stop-color="#ad7412" />
          </radialGradient>
          <linearGradient id="teakWood" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#9e6d43" />
            <stop offset="50%" stop-color="#6e4423" />
            <stop offset="100%" stop-color="#482a14" />
          </linearGradient>
          <filter id="goldLift" x="-16%" y="-16%" width="132%" height="132%">
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#1a0609" flood-opacity="0.32" />
          </filter>
        </defs>
      </svg>
    `;
    document.body.insertBefore(holder, document.body.firstChild);
  }

  ensureDefs();

  const star = (cx, cy, s = 1) =>
    `<path d="M ${cx},${cy - 5 * s} L ${cx + 1.3 * s},${cy - 1.3 * s} L ${cx + 5 * s},${cy} L ${cx + 1.3 * s},${cy + 1.3 * s} L ${cx},${cy + 5 * s} L ${cx - 1.3 * s},${cy + 1.3 * s} L ${cx - 5 * s},${cy} L ${cx - 1.3 * s},${cy - 1.3 * s} Z" fill="url(#goldFoil)"/>`;

  const icons = {
    /* Auspicious lotus crest for family blessings */
    lotus: `<svg viewBox="0 0 120 44" width="96" height="35" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="6" y1="30" x2="36" y2="30" stroke="url(#goldMuted)" stroke-width="0.9" opacity="0.7"/>
      <line x1="84" y1="30" x2="114" y2="30" stroke="url(#goldMuted)" stroke-width="0.9" opacity="0.7"/>
      <g fill="none" stroke="url(#goldMuted)" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round">
        <!-- Center lotus petal -->
        <path d="M60,6 C67,16 68,26 60,33 C52,26 53,16 60,6 Z" fill="rgba(210,170,88,0.12)"/>
        <!-- Inner left/right petals -->
        <path d="M60,33 C50,27 45,19 46,12 C52,15 57,22 60,33 Z"/>
        <path d="M60,33 C70,27 75,19 74,12 C68,15 63,22 60,33 Z"/>
        <!-- Outer wide petals -->
        <path d="M60,33 C47,33 38,29 36,21 C44,21 53,26 60,33 Z"/>
        <path d="M60,33 C73,33 82,29 84,21 C76,21 67,26 60,33 Z"/>
        <!-- Lotus base curve -->
        <path d="M44,37 Q60,41 76,37" stroke-width="1.1"/>
      </g>
      <circle cx="60" cy="19" r="2.2" fill="url(#goldMuted)"/>
      <circle cx="32" cy="30" r="1.6" fill="url(#goldMuted)"/>
      <circle cx="88" cy="30" r="1.6" fill="url(#goldMuted)"/>
    </svg>`,

    /* Ornamental royal divider */
    divider: `<svg viewBox="0 0 240 20" width="200" height="17" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="6" y1="10" x2="96" y2="10" stroke="url(#goldMuted)" stroke-width="0.9" opacity="0.7"/>
      <line x1="144" y1="10" x2="234" y2="10" stroke="url(#goldMuted)" stroke-width="0.9" opacity="0.7"/>
      <polygon points="120,2 128,10 120,18 112,10" fill="none" stroke="url(#goldFoil)" stroke-width="1.2"/>
      <polygon points="120,6 124,10 120,14 116,10" fill="url(#goldFoil)"/>
      <circle cx="104" cy="10" r="2" fill="url(#goldFoil)"/>
      <circle cx="136" cy="10" r="2" fill="url(#goldFoil)"/>
    </svg>`,

    /* Hero Jharokha Arch Backdrop */
    heroArch: `<svg viewBox="0 0 380 430" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Outer cusp Mughal arch -->
      <path d="M26,422 L26,184 C26,118 68,86 116,66 C148,53 170,38 190,14 C210,38 232,53 264,66 C312,86 354,118 354,184 L354,422"
            fill="rgba(38,10,15,0.46)" stroke="url(#goldFoil)" stroke-width="1.8"/>
      <!-- Inner fine scalloped arch -->
      <path d="M38,422 L38,188 C38,128 76,98 122,78 C152,65 172,50 190,29 C208,50 228,65 258,78 C304,98 342,128 342,188 L342,422"
            fill="none" stroke="url(#goldFoil)" stroke-width="0.9" opacity="0.65" stroke-dasharray="4 3"/>
      <!-- Apex kalash finial -->
      <circle cx="190" cy="10" r="4" fill="url(#goldFoil)"/>
      <polygon points="190,0 193,6 190,9 187,6" fill="url(#goldFoil)"/>
      <!-- Base plinth line -->
      <line x1="14" y1="422" x2="366" y2="422" stroke="url(#goldFoil)" stroke-width="1.4"/>
      ${star(86, 128, 0.7)}
      ${star(294, 128, 0.7)}
      ${star(62, 232, 0.55)}
      ${star(318, 232, 0.55)}
    </svg>`,

    /* 1. Engagement & Sagan — Gold Solitaire Rings */
    rings: `<svg viewBox="0 0 72 64" width="60" height="54" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g filter="url(#goldLift)">
        <circle cx="27" cy="36" r="15" fill="none" stroke="url(#goldFoil)" stroke-width="4"/>
        <circle cx="45" cy="36" r="15" fill="none" stroke="url(#goldFoil)" stroke-width="4"/>
        <circle cx="27" cy="36" r="15" fill="none" stroke="#fff7df" stroke-width="0.8" stroke-dasharray="2.5 3.5" opacity="0.8"/>
        <circle cx="45" cy="36" r="15" fill="none" stroke="#fff7df" stroke-width="0.8" stroke-dasharray="2.5 3.5" opacity="0.8"/>
        <!-- Diamond solitaire -->
        <polygon points="45,11 51.5,17.5 45,23 38.5,17.5" fill="url(#ivoryGlow)" stroke="#c39846" stroke-width="1.2"/>
        <line x1="45" y1="11" x2="45" y2="23" stroke="#ffffff" stroke-width="0.8"/>
      </g>
      ${star(58, 12, 0.75)}
      ${star(16, 16, 0.6)}
    </svg>`,

    /* 2. Haldi & Mehendi — Brass Urli Bowl, Golden Haldi & Henna Cone */
    haldi: `<svg viewBox="0 0 76 68" width="64" height="56" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g>
        <!-- Brass urli -->
        <path d="M12,35 C12,53 23,58 36,58 C49,58 60,53 60,35 Z" fill="url(#goldMuted)" stroke="#75551d" stroke-width="1.1"/>
        <circle cx="10" cy="39" r="3" fill="none" stroke="url(#goldFoil)" stroke-width="1.8"/>
        <circle cx="62" cy="39" r="3" fill="none" stroke="url(#goldFoil)" stroke-width="1.8"/>
        <!-- Haldi mound -->
        <ellipse cx="36" cy="35" rx="24" ry="6.5" fill="url(#haldiAmber)" stroke="#9e6910" stroke-width="0.9"/>
        <path d="M18,34 Q36,24 54,34" fill="url(#haldiAmber)"/>
        <!-- Marigold blossoms -->
        <circle cx="25" cy="29" r="6.5" fill="#e68a28" stroke="#9e4d12" stroke-width="0.8"/>
        <circle cx="25" cy="29" r="3.4" fill="#ffd269"/>
        <circle cx="38" cy="26" r="7" fill="#eb942c" stroke="#9e4d12" stroke-width="0.8"/>
        <circle cx="38" cy="26" r="3.6" fill="#ffdc7a"/>
        <!-- Green henna cone -->
        <g transform="translate(55,22) rotate(32)">
          <path d="M0,-13 L5.5,9 C3,10.5 -3,10.5 -5.5,9 Z" fill="#6d5834" stroke="#43341d" stroke-width="0.9"/>
          <path d="M-3,1 Q0,-1 3,1 M-4,5 Q0,3 4,5" fill="none" stroke="#e9ce8c" stroke-width="1"/>
        </g>
      </g>
      ${star(14, 15, 0.6)}
    </svg>`,

    /* 3. Sehra Bandi — Groom's Ivory-Gold Safa with Royal Maroon Kalgi & Pearl Sehra */
    sehra: `<svg viewBox="0 0 76 72" width="64" height="60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g>
        <!-- Kalgi plume -->
        <path d="M43,21 C47,10 54,5 60,9 C55,13 51,18 48,23 Z" fill="url(#ivoryGlow)" stroke="#b8a98a" stroke-width="0.8"/>
        <path d="M41,20 C43,9 48,3 53,4 C49,10 46,15 45,21 Z" fill="#fffdf6" stroke="#c7b89a" stroke-width="0.7"/>
        <!-- Royal ivory-gold Safa -->
        <path d="M13,38 C10,23 23,12 38,12 C53,12 66,23 63,38 C56,43 20,43 13,38 Z" fill="url(#ivoryGlow)" stroke="#b89042" stroke-width="1.1"/>
        <path d="M14,33 Q38,16 61,28" fill="none" stroke="#b89042" stroke-width="1.3" opacity="0.7"/>
        <path d="M17,24 Q40,32 62,34" fill="none" stroke="#c8a55d" stroke-width="1.2" opacity="0.6"/>
        <!-- Kalgi royal maroon brooch -->
        <ellipse cx="42" cy="24" rx="4.5" ry="6" fill="url(#goldFoil)" stroke="#7c5a1e" stroke-width="0.9"/>
        <circle cx="42" cy="24" r="2.3" fill="url(#royalMaroon)"/>
        <!-- Forehead patti -->
        <path d="M13,38 Q38,44 63,38" fill="none" stroke="url(#goldFoil)" stroke-width="3.2" stroke-linecap="round"/>
      </g>
      <!-- Pearl sehra strands -->
      ${[18, 26, 34, 42, 50, 58]
        .map((x, i) => {
          const yEnd = i === 2 || i === 3 ? 62 : 55;
          let s = `<line x1="${x}" y1="41" x2="${x}" y2="${yEnd}" stroke="#c9b483" stroke-width="0.8"/>`;
          for (let y = 47; y <= yEnd; y += 7) {
            s += `<circle cx="${x}" cy="${y}" r="2.1" fill="url(#ivoryGlow)" stroke="#a88844" stroke-width="0.45"/>`;
          }
          return s;
        })
        .join('')}
    </svg>`,

    /* 4. Reception of Baraat — Carved Teakwood Dhol & Sparkles */
    baraat: `<svg viewBox="0 0 78 68" width="66" height="58" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g filter="url(#goldLift)">
        <!-- Sticks -->
        <line x1="14" y1="14" x2="45" y2="25" stroke="url(#goldFoil)" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="64" y1="14" x2="33" y2="25" stroke="url(#goldFoil)" stroke-width="2.6" stroke-linecap="round"/>
        <!-- Body -->
        <path d="M18,24 L60,24 C64,24 64,52 60,52 L18,52 C14,52 14,24 18,24 Z" fill="url(#teakWood)" stroke="#c39846" stroke-width="1"/>
        <!-- Drumheads -->
        <ellipse cx="18" cy="38" rx="5.5" ry="14" fill="url(#ivoryGlow)" stroke="#a88032" stroke-width="1"/>
        <ellipse cx="60" cy="38" rx="5.5" ry="14" fill="url(#ivoryGlow)" stroke="#a88032" stroke-width="1"/>
        <!-- Gold tension ropes -->
        <polyline points="20,25 30,51 39,25 48,51 58,25" fill="none" stroke="url(#goldFoil)" stroke-width="1.9" stroke-linejoin="round"/>
        <polyline points="20,51 30,25 39,51 48,25 58,51" fill="none" stroke="#f7e7ba" stroke-width="1" stroke-dasharray="2.5 2" opacity="0.85"/>
        <circle cx="39" cy="38" r="2.2" fill="url(#goldFoil)"/>
      </g>
      ${star(39, 9, 0.85)}
      ${star(23, 8, 0.5)}
      ${star(55, 9, 0.55)}
    </svg>`,

    /* 5. Vidaai — Royal Gold Doli Under the Crescent Moon & Stars */
    vidaai: `<svg viewBox="0 0 80 72" width="68" height="60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g filter="url(#goldLift)">
        <circle cx="19" cy="14" r="7.5" fill="url(#ivoryGlow)" opacity="0.92"/>
        <circle cx="19" cy="14" r="10.5" fill="none" stroke="url(#goldFoil)" stroke-width="0.7" opacity="0.45"/>
      </g>
      ${star(44, 10, 0.8)}
      ${star(64, 14, 0.9)}
      ${star(54, 22, 0.55)}
      ${star(32, 18, 0.5)}
      <g filter="url(#goldLift)">
        <!-- Carrying pole -->
        <line x1="6" y1="39" x2="74" y2="39" stroke="url(#goldFoil)" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="6" cy="39" r="2.6" fill="url(#goldFoil)"/>
        <circle cx="74" cy="39" r="2.6" fill="url(#goldFoil)"/>
        <!-- Canopy -->
        <path d="M21,39 C22,28 31,24 40,24 C49,24 58,28 59,39 Z" fill="url(#royalMaroon)" stroke="url(#goldFoil)" stroke-width="1.2"/>
        <circle cx="40" cy="21" r="2.6" fill="url(#goldFoil)"/>
        <!-- Palanquin body -->
        <rect x="23" y="39" width="34" height="22" rx="2.5" fill="url(#ivoryGlow)" stroke="url(#goldFoil)" stroke-width="1.2"/>
        <!-- Parted royal maroon curtains -->
        <path d="M23,39 L38,39 C35,48 29,54 23,57 Z" fill="url(#royalMaroon)"/>
        <path d="M57,39 L42,39 C45,48 51,54 57,57 Z" fill="url(#royalMaroon)"/>
        <!-- Base rail -->
        <line x1="21" y1="61" x2="59" y2="61" stroke="url(#goldFoil)" stroke-width="2.4" stroke-linecap="round"/>
      </g>
      ${[26, 33, 40, 47, 54].map((x) => `<circle cx="${x}" cy="41" r="1.6" fill="url(#goldFoil)"/>`).join('')}
    </svg>`,

    /* Royal Foothill Haveli / Pavilion Architecture (Gold-foil on Royal Maroon) */
    venueHaveli: `<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Distant Himalayan foothill silhouettes -->
      <path d="M0,168 Q55,112 118,142 Q178,86 246,136 Q296,102 340,148 L340,180 L0,180 Z" fill="rgba(210,170,88,0.08)" stroke="rgba(210,170,88,0.22)" stroke-width="0.9"/>
      <!-- Stars above pavilion -->
      ${star(58, 34, 0.7)}
      ${star(282, 30, 0.8)}
      ${star(120, 22, 0.55)}
      ${star(222, 20, 0.6)}
      ${star(170, 12, 0.9)}
      <!-- Flanking stylized deodar / cypress trees -->
      <g fill="rgba(74,20,28,0.82)" stroke="url(#goldMuted)" stroke-width="0.9">
        <path d="M38,168 L52,110 L66,168 Z"/>
        <path d="M58,168 L69,124 L80,168 Z"/>
        <path d="M260,168 L271,124 L282,168 Z"/>
        <path d="M274,168 L288,110 L302,168 Z"/>
      </g>
      <!-- Central grand sandstone/royal maroon haveli -->
      <g filter="url(#goldLift)">
        <!-- Left & right side chhatri domes -->
        <path d="M100,96 C100,76 112,68 122,68 C132,68 144,76 144,96 Z" fill="url(#royalMaroon)" stroke="url(#goldFoil)" stroke-width="1.2"/>
        <line x1="122" y1="59" x2="122" y2="68" stroke="url(#goldFoil)" stroke-width="1.2"/>
        <circle cx="122" cy="58" r="2.2" fill="url(#goldFoil)"/>
        <path d="M196,96 C196,76 208,68 218,68 C228,68 240,76 240,96 Z" fill="url(#royalMaroon)" stroke="url(#goldFoil)" stroke-width="1.2"/>
        <line x1="218" y1="59" x2="218" y2="68" stroke="url(#goldFoil)" stroke-width="1.2"/>
        <circle cx="218" cy="58" r="2.2" fill="url(#goldFoil)"/>
        <!-- Central tall royal dome -->
        <path d="M138,94 C138,60 156,42 170,42 C184,42 202,60 202,94 Z" fill="url(#royalMaroon)" stroke="url(#goldFoil)" stroke-width="1.5"/>
        <line x1="170" y1="30" x2="170" y2="42" stroke="url(#goldFoil)" stroke-width="1.4"/>
        <circle cx="170" cy="29" r="3" fill="url(#goldFoil)"/>
        <!-- Main facade -->
        <rect x="88" y="96" width="164" height="72" rx="2" fill="rgba(56,15,22,0.92)" stroke="url(#goldFoil)" stroke-width="1.3"/>
        <!-- Cornice trim -->
        <line x1="82" y1="96" x2="258" y2="96" stroke="url(#goldFoil)" stroke-width="2"/>
        <line x1="86" y1="126" x2="254" y2="126" stroke="url(#goldMuted)" stroke-width="0.9" stroke-dasharray="3 3"/>
        <!-- Central grand arch doorway -->
        <path d="M150,168 L150,126 C150,111 160,104 170,100 C180,104 190,111 190,126 L190,168 Z" fill="rgba(232,202,133,0.18)" stroke="url(#goldFoil)" stroke-width="1.3"/>
        <!-- Side jharokha arches -->
        <path d="M106,168 L106,136 C106,129 114,125 120,125 C126,125 134,129 134,136 L134,168 Z" fill="rgba(232,202,133,0.08)" stroke="url(#goldMuted)" stroke-width="1"/>
        <path d="M206,168 L206,136 C206,129 214,125 220,125 C226,125 234,129 234,136 L234,168 Z" fill="rgba(232,202,133,0.08)" stroke="url(#goldMuted)" stroke-width="1"/>
        <!-- Upper arch windows -->
        <path d="M111,119 L111,109 C111,104 129,104 129,109 L129,119 Z" fill="rgba(232,202,133,0.15)" stroke="url(#goldMuted)" stroke-width="0.9"/>
        <path d="M211,119 L211,109 C211,104 229,104 229,109 L229,119 Z" fill="rgba(232,202,133,0.15)" stroke="url(#goldMuted)" stroke-width="0.9"/>
        <!-- Warm lantern dots flanking doorway -->
        <circle cx="144" cy="142" r="2.6" fill="#ffe08c"/>
        <circle cx="196" cy="142" r="2.6" fill="#ffe08c"/>
      </g>
      <!-- Reflecting terrace steps -->
      <line x1="20" y1="168" x2="320" y2="168" stroke="url(#goldFoil)" stroke-width="1.5"/>
      <line x1="48" y1="175" x2="292" y2="175" stroke="url(#goldMuted)" stroke-width="0.8" opacity="0.65"/>
      <line x1="78" y1="182" x2="262" y2="182" stroke="url(#goldMuted)" stroke-width="0.6" opacity="0.4"/>
    </svg>`,
  };

  window.getRoyalSVG = (key) => icons[key] || '';

  // Hydrate static art slots
  const slotMap = [
    ['countdownDivider', 'divider'],
  ];
  slotMap.forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = icons[key];
  });
})();
