/* Tactile 3D hand-embroidered wool-felt & pearl SVG illustrations */
(function () {
  // Inject shared <defs> ONCE into the document to avoid duplicate SVG IDs
  function ensureSharedDefs() {
    if (document.getElementById('woolSharedDefs')) return;
    const holder = document.createElement('div');
    holder.setAttribute('aria-hidden', 'true');
    holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;';
    holder.innerHTML = `
      <svg id="woolSharedDefs" width="0" height="0" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="woolFuzz" x="-18%" y="-18%" width="136%" height="136%">
            <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.1" xChannelSelector="R" yChannelSelector="G" result="fuzzy" />
            <feDropShadow in="fuzzy" dx="0" dy="3.2" stdDeviation="2.5" flood-color="#2f332b" flood-opacity="0.24" />
          </filter>
          <radialGradient id="pearl3D" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="45%" stop-color="#f6f3ec" />
            <stop offset="85%" stop-color="#d3cdbe" />
            <stop offset="100%" stop-color="#aba494" />
          </radialGradient>
          <radialGradient id="roseDeep3D" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#e4d3b0" />
            <stop offset="55%" stop-color="#c8b184" />
            <stop offset="100%" stop-color="#967f54" />
          </radialGradient>
          <radialGradient id="roseCream3D" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="60%" stop-color="#f1ece0" />
            <stop offset="100%" stop-color="#cbc3b0" />
          </radialGradient>
          <linearGradient id="leaf3D" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#9aa88f" />
            <stop offset="55%" stop-color="#748269" />
            <stop offset="100%" stop-color="#515d48" />
          </linearGradient>
          <linearGradient id="hennaGreen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#879974" />
            <stop offset="55%" stop-color="#5c6f4b" />
            <stop offset="100%" stop-color="#3c4a30" />
          </linearGradient>
          <linearGradient id="stone3D" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fcfaf5" />
            <stop offset="65%" stop-color="#ebe6d9" />
            <stop offset="100%" stop-color="#c8c2b3" />
          </linearGradient>
          <linearGradient id="goldBullion" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f5e1ab" />
            <stop offset="40%" stop-color="#c69c51" />
            <stop offset="75%" stop-color="#9a7230" />
            <stop offset="100%" stop-color="#e8cc88" />
          </linearGradient>
          <radialGradient id="haldiGold" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffe58a" />
            <stop offset="55%" stop-color="#eab22e" />
            <stop offset="100%" stop-color="#c48614" />
          </radialGradient>
          <radialGradient id="marigold3D" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffbf59" />
            <stop offset="55%" stop-color="#e28226" />
            <stop offset="100%" stop-color="#b45414" />
          </radialGradient>
          <linearGradient id="brassBowl" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#efd48c" />
            <stop offset="45%" stop-color="#c49742" />
            <stop offset="100%" stop-color="#876222" />
          </linearGradient>
          <linearGradient id="safaRose" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fbf4e3" />
            <stop offset="55%" stop-color="#e3d1ab" />
            <stop offset="100%" stop-color="#b5965b" />
          </linearGradient>
          <linearGradient id="dholWood" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#a3734a" />
            <stop offset="50%" stop-color="#784c2a" />
            <stop offset="100%" stop-color="#4e2f18" />
          </linearGradient>
          <linearGradient id="doliSage" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#8b9f85" />
            <stop offset="55%" stop-color="#5d7258" />
            <stop offset="100%" stop-color="#3f503c" />
          </linearGradient>
          <linearGradient id="moonGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fffdf4" />
            <stop offset="60%" stop-color="#f0e2c6" />
            <stop offset="100%" stop-color="#d2b57d" />
          </linearGradient>
        </defs>
      </svg>
    `;
    document.body.insertBefore(holder, document.body.firstChild);
  }

  ensureSharedDefs();

  const woolRose = (cx, cy, r, isCream = false) => {
    const fill = isCream ? 'url(#roseCream3D)' : 'url(#roseDeep3D)';
    const stitch = isCream ? '#b8ae99' : '#f7efd9';
    return `
      <g transform="translate(${cx},${cy})" filter="url(#woolFuzz)">
        <circle r="${r}" fill="${fill}" />
        <circle r="${r * 0.74}" fill="none" stroke="${stitch}" stroke-width="1.6" stroke-dasharray="3.2 1.6" />
        <path d="M-${r * 0.52},-${r * 0.14} C-${r * 0.2},-${r * 0.64} ${r * 0.52},-${r * 0.48} ${r * 0.42},${r * 0.2} C${r * 0.26},${r * 0.58} -${r * 0.42},${r * 0.48} -${r * 0.34},0" fill="none" stroke="${stitch}" stroke-width="2" stroke-linecap="round"/>
        <circle r="${r * 0.22}" fill="${stitch}" />
      </g>
    `;
  };

  const woolLeaf = (cx, cy, rx, ry, rot) => `
    <g transform="translate(${cx},${cy}) rotate(${rot})" filter="url(#woolFuzz)">
      <ellipse rx="${rx}" ry="${ry}" fill="url(#leaf3D)" stroke="#4d5944" stroke-width="0.7"/>
      <line x1="-${rx * 0.72}" y1="0" x2="${rx * 0.72}" y2="0" stroke="#b9c6af" stroke-width="1.1" stroke-dasharray="2.2 1.4"/>
    </g>
  `;

  const woolMarigold = (cx, cy, r) => `
    <g transform="translate(${cx},${cy})" filter="url(#woolFuzz)">
      <circle r="${r}" fill="url(#marigold3D)" stroke="#a64b12" stroke-width="0.6"/>
      <circle r="${r * 0.72}" fill="none" stroke="#ffd88a" stroke-width="2" stroke-dasharray="2.4 1.6"/>
      <circle r="${r * 0.42}" fill="url(#haldiGold)" stroke="#d9891b" stroke-width="0.8"/>
      <circle r="${r * 0.16}" fill="#b45414"/>
    </g>
  `;

  const pearlBead = (cx, cy, r = 3.2) => `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#pearl3D)" stroke="#b0a999" stroke-width="0.5"/>
  `;

  const goldStar = (cx, cy, s = 1) => `
    <path d="M ${cx},${cy - 5 * s} L ${cx + 1.4 * s},${cy - 1.4 * s} L ${cx + 5 * s},${cy} L ${cx + 1.4 * s},${cy + 1.4 * s} L ${cx},${cy + 5 * s} L ${cx - 1.4 * s},${cy + 1.4 * s} L ${cx - 5 * s},${cy} L ${cx - 1.4 * s},${cy - 1.4 * s} Z" fill="url(#goldBullion)" />
  `;

  const svgs = {
    climbingRosesFrame: `<svg viewBox="0 0 430 220" xmlns="http://www.w3.org/2000/svg">
      <path d="M18,0 Q34,90 16,200" fill="none" stroke="#68765e" stroke-width="3" stroke-dasharray="3.5 1.4" filter="url(#woolFuzz)"/>
      <path d="M412,0 Q396,90 414,200" fill="none" stroke="#68765e" stroke-width="3" stroke-dasharray="3.5 1.4" filter="url(#woolFuzz)"/>
      ${woolLeaf(32, 82, 10, 4.5, 35)}
      ${woolLeaf(24, 146, 10, 4.5, -30)}
      ${woolLeaf(398, 78, 10, 4.5, -35)}
      ${woolLeaf(404, 142, 10, 4.5, 30)}
      ${woolRose(22, 66, 14, false)}
      ${woolRose(32, 124, 15, false)}
      ${woolRose(20, 182, 13, true)}
      ${woolRose(408, 62, 14, false)}
      ${woolRose(396, 118, 16, false)}
      ${woolRose(410, 176, 14, true)}
    </svg>`,

    /* 1. Engagement & Sagan — Interlocking Gold Rings with Solitaire & Rose Garland */
    iconRings: `<svg viewBox="0 0 92 78" width="80" height="68" xmlns="http://www.w3.org/2000/svg">
      ${woolLeaf(21, 52, 12, 5, -24)}
      ${woolLeaf(71, 52, 12, 5, 24)}
      ${woolLeaf(31, 58, 9, 3.8, -8)}
      ${woolLeaf(61, 58, 9, 3.8, 8)}
      <g filter="url(#woolFuzz)">
        <!-- Left & right bullion gold rings -->
        <circle cx="35" cy="35" r="16" fill="none" stroke="url(#goldBullion)" stroke-width="5.6"/>
        <circle cx="57" cy="35" r="16" fill="none" stroke="url(#goldBullion)" stroke-width="5.6"/>
        <circle cx="35" cy="35" r="16" fill="none" stroke="#fff9e3" stroke-width="1.3" stroke-dasharray="2.2 3.2"/>
        <circle cx="57" cy="35" r="16" fill="none" stroke="#fff9e3" stroke-width="1.3" stroke-dasharray="2.2 3.2"/>
        <!-- Solitaire pearl-diamond setting -->
        <polygon points="57,12 63,18 57,23 51,18" fill="url(#pearl3D)" stroke="#c69c51" stroke-width="1.2"/>
        <line x1="57" y1="12" x2="57" y2="23" stroke="#ffffff" stroke-width="0.9" opacity="0.8"/>
      </g>
      ${goldStar(68, 12, 0.85)}
      ${goldStar(24, 15, 0.7)}
      ${woolRose(46, 55, 7.8, false)}
      ${pearlBead(29, 55, 2.2)}
      ${pearlBead(63, 55, 2.2)}
    </svg>`,

    /* 2. Haldi & Mehendi — Brass Urli Bowl of Golden Turmeric, Marigold & Henna Cone */
    iconHaldiMehendi: `<svg viewBox="0 0 92 84" width="80" height="72" xmlns="http://www.w3.org/2000/svg">
      <!-- Mehendi leaves framing base -->
      ${woolLeaf(20, 62, 11, 4.6, -28)}
      ${woolLeaf(66, 62, 11, 4.6, 26)}
      <g filter="url(#woolFuzz)">
        <!-- Brass urli bowl -->
        <path d="M16,44 C16,66 28,70 43,70 C58,70 70,66 70,44 Z" fill="url(#brassBowl)" stroke="#7a5920" stroke-width="1.2"/>
        <path d="M21,54 Q43,60 65,54" fill="none" stroke="#f7e2a8" stroke-width="1.4" stroke-dasharray="3 2"/>
        <!-- Decorative bowl handles -->
        <circle cx="14" cy="48" r="3.4" fill="none" stroke="url(#goldBullion)" stroke-width="2.2"/>
        <circle cx="72" cy="48" r="3.4" fill="none" stroke="url(#goldBullion)" stroke-width="2.2"/>
        <!-- Mound of golden Haldi turmeric -->
        <ellipse cx="43" cy="44" rx="27" ry="8" fill="url(#haldiGold)" stroke="#b87b12" stroke-width="1"/>
        <path d="M22,42 Q43,31 64,42" fill="url(#haldiGold)"/>
        <!-- Dotted turmeric texture -->
        <circle cx="34" cy="41" r="1.4" fill="#fff0ad"/>
        <circle cx="44" cy="38" r="1.6" fill="#fff0ad"/>
        <circle cx="53" cy="42" r="1.3" fill="#fff0ad"/>
        <!-- Angled Mehendi (henna) cone -->
        <g transform="translate(64,26) rotate(32)">
          <path d="M0,-16 L7,10 C4,12 -4,12 -7,10 Z" fill="url(#hennaGreen)" stroke="#37442d" stroke-width="1"/>
          <path d="M-4,2 Q0,-1 4,2 M-5,6 Q0,3 5,6" fill="none" stroke="#e9d29a" stroke-width="1.2" stroke-linecap="round"/>
          <circle cx="0" cy="-17" r="1.8" fill="#526444"/>
        </g>
      </g>
      <!-- Marigold blossoms -->
      ${woolMarigold(28, 36, 9.5)}
      ${woolMarigold(43, 31, 10.5)}
      ${pearlBead(35, 45, 2)}
      ${pearlBead(51, 45, 2)}
      ${goldStar(19, 20, 0.72)}
    </svg>`,

    /* 3. Sehra Bandi — Groom's Embroidered Safa Turban with Kalgi Plume & Pearl Sehra */
    iconSehraBandi: `<svg viewBox="0 0 92 86" width="80" height="74" xmlns="http://www.w3.org/2000/svg">
      <g filter="url(#woolFuzz)">
        <!-- Kalgi plume (feathers) rising from brooch -->
        <path d="M51,26 C55,14 63,8 70,12 C64,17 60,22 57,28 Z" fill="url(#pearl3D)" stroke="#b3ac9c" stroke-width="0.8"/>
        <path d="M49,25 C51,12 56,5 62,6 C58,13 55,19 53,26 Z" fill="#fffdf8" stroke="#c6c0b2" stroke-width="0.8"/>
        <!-- Folded Dusty-Rose Safa / Turban -->
        <path d="M18,46 C14,29 28,16 46,16 C64,16 78,29 74,46 C66,52 26,52 18,46 Z" fill="url(#safaRose)" stroke="#8c6d36" stroke-width="1.1"/>
        <!-- Turban wrap pleat stitches -->
        <path d="M19,40 Q46,20 72,34" fill="none" stroke="#fffaf0" stroke-width="2" stroke-linecap="round" opacity="0.85"/>
        <path d="M22,30 Q48,38 74,42" fill="none" stroke="#a68548" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
        <path d="M24,45 Q48,30 70,45" fill="none" stroke="#fff8e8" stroke-width="1.6" stroke-dasharray="3 2"/>
        <!-- Gold bullion Sarpech / Kalgi brooch -->
        <ellipse cx="50" cy="30" rx="5.5" ry="7.2" fill="url(#goldBullion)" stroke="#845f1f" stroke-width="1"/>
        <circle cx="50" cy="30" r="2.6" fill="url(#hennaGreen)"/>
        <!-- Gold forehead patti band -->
        <path d="M18,46 Q46,53 74,46" fill="none" stroke="url(#goldBullion)" stroke-width="4" stroke-linecap="round"/>
      </g>
      <!-- Delicate hanging pearl sehra veil strands -->
      ${[22, 30, 38, 46, 54, 62, 70]
        .map((x, i) => {
          const len = i === 3 ? 3 : i === 2 || i === 4 ? 3 : 2;
          let dots = '';
          for (let j = 0; j < len; j++) {
            const y = 55 + j * 7.5 + (i % 2) * 1.5;
            dots += pearlBead(x, y, j === len - 1 ? 2.8 : 2.3);
          }
          return `<line x1="${x}" y1="49" x2="${x}" y2="${55 + (len - 1) * 7.5}" stroke="#c2bcad" stroke-width="0.9"/>${dots}`;
        })
        .join('')}
      ${woolRose(20, 46, 5.2, true)}
      ${woolRose(72, 46, 5.2, true)}
    </svg>`,

    /* 4. Reception of Baraat — Festive Embroidered Royal Dhol with Sticks & Sparkles */
    iconBaraat: `<svg viewBox="0 0 94 84" width="82" height="72" xmlns="http://www.w3.org/2000/svg">
      <!-- Crossed wooden sticks behind drum -->
      <g filter="url(#woolFuzz)" stroke-linecap="round">
        <line x1="20" y1="18" x2="54" y2="30" stroke="#7d553e" stroke-width="3.2"/>
        <circle cx="19" cy="17" r="3" fill="url(#goldBullion)"/>
        <line x1="74" y1="18" x2="40" y2="30" stroke="#7d553e" stroke-width="3.2"/>
        <circle cx="75" cy="17" r="3" fill="url(#goldBullion)"/>
      </g>
      <g filter="url(#woolFuzz)">
        <!-- Dhol body -->
        <path d="M22,30 L72,30 C77,30 77,60 72,60 L22,60 C17,60 17,30 22,30 Z" fill="url(#dholWood)" stroke="#3c2210" stroke-width="1.2"/>
        <!-- Stitched center decorative band -->
        <rect x="42" y="30" width="10" height="30" fill="url(#goldBullion)" opacity="0.35"/>
        <!-- Left & right ivory drumheads -->
        <ellipse cx="22" cy="45" rx="6.5" ry="15" fill="url(#stone3D)" stroke="#6d685c" stroke-width="1.2"/>
        <ellipse cx="72" cy="45" rx="6.5" ry="15" fill="url(#stone3D)" stroke="#6d685c" stroke-width="1.2"/>
        <!-- Gold bullion zig-zag tension ropes -->
        <polyline points="24,31 36,59 47,31 58,59 70,31" fill="none" stroke="url(#goldBullion)" stroke-width="2.1" stroke-linejoin="round"/>
        <polyline points="24,59 36,31 47,59 58,31 70,59" fill="none" stroke="#f7e7ba" stroke-width="1.2" stroke-dasharray="2.5 1.8" stroke-linejoin="round"/>
        <!-- Festive side tassels -->
        <line x1="36" y1="60" x2="34" y2="69" stroke="#5c7058" stroke-width="1.8"/>
        <line x1="58" y1="60" x2="60" y2="69" stroke="#5c7058" stroke-width="1.8"/>
      </g>
      ${woolMarigold(34, 70, 5.2)}
      ${woolMarigold(60, 70, 5.2)}
      ${woolLeaf(47, 68, 9, 3.8, 0)}
      ${goldStar(47, 13, 0.9)}
      ${goldStar(29, 10, 0.6)}
      ${goldStar(65, 11, 0.65)}
      ${pearlBead(47, 45, 2.6)}
    </svg>`,

    /* 5. Vidaai — Ceremonial Doli / Palanquin Under the Crescent Moon & Stars */
    iconVidaai: `<svg viewBox="0 0 94 86" width="82" height="74" xmlns="http://www.w3.org/2000/svg">
      <!-- Night sky crescent moon & stars -->
      <g filter="url(#woolFuzz)">
        <path d="M26,8 C16,12 16,25 27,27 C21,23 21,13 26,8 Z" fill="url(#moonGlow)" stroke="#b89d65" stroke-width="0.9"/>
      </g>
      ${goldStar(48, 12, 0.85)}
      ${goldStar(72, 16, 0.95)}
      ${goldStar(63, 27, 0.6)}
      ${goldStar(36, 22, 0.55)}
      <!-- Ceremonial Doli / Palanquin -->
      <g filter="url(#woolFuzz)">
        <!-- Carrying pole -->
        <line x1="8" y1="44" x2="86" y2="44" stroke="url(#goldBullion)" stroke-width="3.6" stroke-linecap="round"/>
        <!-- Pole end knobs -->
        <circle cx="8" cy="44" r="3" fill="url(#goldBullion)"/>
        <circle cx="86" cy="44" r="3" fill="url(#goldBullion)"/>
        <!-- Curved domed canopy -->
        <path d="M25,44 C26,31 36,27 47,27 C58,27 68,31 69,44 Z" fill="url(#doliSage)" stroke="#3b4b38" stroke-width="1"/>
        <circle cx="47" cy="24" r="3" fill="url(#goldBullion)" stroke="#845f1f" stroke-width="0.7"/>
        <!-- Palanquin body -->
        <rect x="27" y="44" width="40" height="26" rx="3" fill="url(#stone3D)" stroke="#918c7f" stroke-width="1.2"/>
        <!-- Draped parted blush curtains -->
        <path d="M27,44 L45,44 C41,54 34,60 27,64 Z" fill="url(#doliSage)" opacity="0.92"/>
        <path d="M67,44 L49,44 C53,54 60,60 67,64 Z" fill="url(#doliSage)" opacity="0.92"/>
        <!-- Base embroidered trim -->
        <line x1="25" y1="70" x2="69" y2="70" stroke="url(#goldBullion)" stroke-width="3" stroke-linecap="round"/>
      </g>
      <!-- Pearl fringe along canopy edge -->
      ${[30, 36, 42, 47, 52, 58, 64].map((x) => pearlBead(x, 46, 2)).join('')}
      <!-- Tiny marigold/rose accents at base -->
      ${woolRose(25, 72, 4.6, false)}
      ${woolRose(69, 72, 4.6, false)}
      ${pearlBead(47, 59, 2.3)}
    </svg>`,
  };

  window.getWoolSVG = (name) => svgs[name] || '';

  const setSVG = (id, svgName) => {
    const el = document.getElementById(id);
    if (!el || el.querySelector('img')) return;
    el.innerHTML = svgs[svgName] || '';
  };

  setSVG('climbingRosesFrame', 'climbingRosesFrame');
})();
