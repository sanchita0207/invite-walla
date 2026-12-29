/* Tactile 3D hand-embroidered wool-felt & pearl SVG illustrations */
(function () {
  const setSVG = (id, svg) => {
    const el = document.getElementById(id);
    if (!el || el.querySelector('img')) return;
    el.innerHTML = svg;
  };

  // Shared 3D wool, felt, pearl & metallic bullion thread definitions
  const sharedDefs = `
    <defs>
      <filter id="woolFuzz" x="-18%" y="-18%" width="136%" height="136%">
        <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.1" xChannelSelector="R" yChannelSelector="G" result="fuzzy" />
        <feDropShadow in="fuzzy" dx="0" dy="3.2" stdDeviation="2.5" flood-color="#453036" flood-opacity="0.24" />
      </filter>
      <radialGradient id="pearl3D" cx="32%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="45%" stop-color="#f7eef1" />
        <stop offset="85%" stop-color="#d5c1c7" />
        <stop offset="100%" stop-color="#b49ca3" />
      </radialGradient>
      <radialGradient id="roseDeep3D" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#c98590" />
        <stop offset="55%" stop-color="#9e5964" />
        <stop offset="100%" stop-color="#763c46" />
      </radialGradient>
      <radialGradient id="roseCream3D" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="60%" stop-color="#efe0e4" />
        <stop offset="100%" stop-color="#ccb4bb" />
      </radialGradient>
      <radialGradient id="wisteria3D" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#b99cc4" />
        <stop offset="60%" stop-color="#8b6b99" />
        <stop offset="100%" stop-color="#654973" />
      </radialGradient>
      <linearGradient id="leaf3D" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#9aa88f" />
        <stop offset="55%" stop-color="#748269" />
        <stop offset="100%" stop-color="#515d48" />
      </linearGradient>
      <linearGradient id="stone3D" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fcf7f8" />
        <stop offset="65%" stop-color="#eadce0" />
        <stop offset="100%" stop-color="#cbb7bd" />
      </linearGradient>
      <linearGradient id="roof3D" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#d7aeb5" />
        <stop offset="100%" stop-color="#a87982" />
      </linearGradient>
      <linearGradient id="goldBullion" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f5e1ab" />
        <stop offset="40%" stop-color="#c69c51" />
        <stop offset="75%" stop-color="#9a7230" />
        <stop offset="100%" stop-color="#e8cc88" />
      </linearGradient>
      <linearGradient id="champagneWool" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#f5edd2" />
        <stop offset="100%" stop-color="#d7c58e" />
      </linearGradient>
    </defs>
  `;

  const woolRose = (cx, cy, r, isCream = false) => {
    const fill = isCream ? 'url(#roseCream3D)' : 'url(#roseDeep3D)';
    const stitch = isCream ? '#c4a6ae' : '#ebc9cf';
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

  const pearlBead = (cx, cy, r = 3.2) => `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#pearl3D)" stroke="#bba7ad" stroke-width="0.5"/>
  `;

  // Generate pearls along a quadratic bezier curve
  const pearlSwag = (x0, y0, x1, y1, x2, y2, count = 14, r = 3.2) => {
    let out = '';
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const mt = 1 - t;
      const x = mt * mt * x0 + 2 * mt * t * x1 + t * t * x2;
      const y = mt * mt * y0 + 2 * mt * t * y1 + t * t * y2;
      out += pearlBead(x.toFixed(1), y.toFixed(1), r);
    }
    return out;
  };

  // Climbing Roses Frame (Welcome Section)
  setSVG(
    'climbingRosesFrame',
    `<svg viewBox="0 0 430 220" xmlns="http://www.w3.org/2000/svg">
      ${sharedDefs}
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
    </svg>`
  );

  // Pointed botanical leaf (organic almond shape with stitched midrib)
  const pointedLeaf = (cx, cy, len, wid, rot) => `
    <g transform="translate(${cx},${cy}) rotate(${rot})" filter="url(#woolFuzz)">
      <path d="M-${len},0 Q0,-${wid} ${len},0 Q0,${wid} -${len},0 Z" fill="url(#leaf3D)" stroke="#4d5944" stroke-width="0.6"/>
      <path d="M-${len * 0.78},0 Q0,-${wid * 0.15} ${len * 0.78},0" fill="none" stroke="#b9c6af" stroke-width="0.9"/>
    </g>
  `;

  // Delicate pointed rosebud with green sepal
  const roseBud = (cx, cy, scale, rot) => `
    <g transform="translate(${cx},${cy}) rotate(${rot}) scale(${scale})" filter="url(#woolFuzz)">
      <!-- Sepal base -->
      <path d="M-5,2 Q0,8 5,2 L0,10 Z" fill="#5e6b54" />
      <!-- Plump wool bud -->
      <path d="M-5.5,2 C-6,-6 -2,-11 0,-12 C2,-11 6,-6 5.5,2 C3,5 -3,5 -5.5,2 Z" fill="url(#roseDeep3D)" stroke="#763c46" stroke-width="0.6"/>
      <!-- Inner petal fold -->
      <path d="M-2.5,0 C-2,-5 0,-9 2.5,-4" fill="none" stroke="#ebc9cf" stroke-width="1.2" stroke-linecap="round"/>
    </g>
  `;

  // =========================================================
  // COUNTDOWN SECTION TOP GARLAND (Delicate Botanical Arch, Rosebuds, Wisteria & Pearls)
  // =========================================================
  setSVG(
    'archedGarland',
    `<svg viewBox="0 0 430 128" xmlns="http://www.w3.org/2000/svg">
      ${sharedDefs}
      <!-- Graceful organic arched vine + curling tendrils -->
      <path d="M14,54 Q215,6 416,54" fill="none" stroke="#6d7a63" stroke-width="1.8" filter="url(#woolFuzz)"/>
      <path d="M88,36 Q104,24 116,32" fill="none" stroke="#6d7a63" stroke-width="1.1"/>
      <path d="M342,36 Q326,24 314,32" fill="none" stroke="#6d7a63" stroke-width="1.1"/>

      <!-- Delicate scalloped ivory pearl swags -->
      <g filter="url(#woolFuzz)">
        ${pearlSwag(24, 52, 74, 96, 128, 34, 18, 2.3)}
        ${pearlSwag(128, 34, 172, 82, 215, 28, 16, 2.3)}
        ${pearlSwag(215, 28, 258, 82, 302, 34, 16, 2.3)}
        ${pearlSwag(302, 34, 356, 96, 406, 52, 18, 2.3)}
      </g>

      <!-- Tapered 3D purple wisteria clusters on left & right -->
      <g filter="url(#woolFuzz)" fill="url(#wisteria3D)">
        <circle cx="24" cy="58" r="5"/><circle cx="30" cy="63" r="4.8"/><circle cx="21" cy="68" r="4.5"/><circle cx="28" cy="74" r="4.2"/><circle cx="22" cy="80" r="3.8"/><circle cx="27" cy="86" r="3.4"/><circle cx="24" cy="92" r="2.8"/><circle cx="25" cy="97" r="2.2"/>
        <circle cx="406" cy="58" r="5"/><circle cx="400" cy="63" r="4.8"/><circle cx="409" cy="68" r="4.5"/><circle cx="402" cy="74" r="4.2"/><circle cx="408" cy="80" r="3.8"/><circle cx="403" cy="86" r="3.4"/><circle cx="406" cy="92" r="2.8"/><circle cx="405" cy="97" r="2.2"/>
      </g>

      <!-- Organic leaf pairs along the arch -->
      ${pointedLeaf(52, 42, 10, 4, -22)}
      ${pointedLeaf(64, 48, 9, 3.6, 18)}
      ${pointedLeaf(106, 30, 10, 4, -18)}
      ${pointedLeaf(118, 36, 9, 3.6, 22)}
      ${pointedLeaf(162, 22, 10, 4, -12)}
      ${pointedLeaf(176, 28, 9, 3.6, 20)}
      ${pointedLeaf(215, 22, 10, 4, 0)}
      ${pointedLeaf(254, 28, 9, 3.6, -20)}
      ${pointedLeaf(268, 22, 10, 4, 12)}
      ${pointedLeaf(312, 36, 9, 3.6, -22)}
      ${pointedLeaf(324, 30, 10, 4, 18)}
      ${pointedLeaf(366, 48, 9, 3.6, -18)}
      ${pointedLeaf(378, 42, 10, 4, 22)}

      <!-- Pointed dusty-rose buds along the arch -->
      ${roseBud(80, 32, 0.95, -28)}
      ${roseBud(140, 21, 1.0, -14)}
      ${roseBud(196, 17, 1.05, -6)}
      ${roseBud(236, 17, 1.05, 8)}
      ${roseBud(290, 21, 1.0, 16)}
      ${roseBud(350, 32, 0.95, 28)}
    </svg>`
  );

  // =========================================================
  // CEREMONY & RECEPTION GARLANDS (3D Wool Roses, Wisteria & Pearl Swags)
  // =========================================================
  setSVG(
    'ceremonyOrnaments',
    `<svg viewBox="0 0 390 190" xmlns="http://www.w3.org/2000/svg">
      ${sharedDefs}
      <!-- Stitched inner linen frame -->
      <path d="M24,24 L366,24" stroke="#9e8990" stroke-width="1.5" stroke-dasharray="4 2.2"/>
      <path d="M24,24 L24,180" stroke="#9e8990" stroke-width="1.3" stroke-dasharray="4 2.2"/>
      <path d="M366,24 L366,180" stroke="#9e8990" stroke-width="1.3" stroke-dasharray="4 2.2"/>

      <!-- Draped 3D Pearl Swags -->
      <g filter="url(#woolFuzz)">
        ${pearlSwag(24, 24, 96, 86, 174, 24, 16, 3.4)}
        ${pearlSwag(216, 24, 294, 86, 366, 24, 16, 3.4)}
      </g>

      <!-- Lush Hanging 3D Purple Wisteria Clusters -->
      <g filter="url(#woolFuzz)" fill="url(#wisteria3D)">
        <!-- Left clusters -->
        <circle cx="44" cy="52" r="6.5"/><circle cx="51" cy="60" r="6"/><circle cx="43" cy="68" r="5.5"/><circle cx="49" cy="76" r="5"/><circle cx="44" cy="84" r="4.5"/><circle cx="47" cy="92" r="3.6"/>
        <circle cx="68" cy="46" r="5.5"/><circle cx="73" cy="54" r="5"/><circle cx="67" cy="62" r="4.5"/><circle cx="71" cy="70" r="3.8"/>
        <!-- Right clusters -->
        <circle cx="346" cy="52" r="6.5"/><circle cx="339" cy="60" r="6"/><circle cx="347" cy="68" r="5.5"/><circle cx="341" cy="76" r="5"/><circle cx="346" cy="84" r="4.5"/><circle cx="343" cy="92" r="3.6"/>
        <circle cx="322" cy="46" r="5.5"/><circle cx="317" cy="54" r="5"/><circle cx="323" cy="62" r="4.5"/><circle cx="319" cy="70" r="3.8"/>
      </g>

      <!-- Veined Sage Leaves along corners & sides -->
      ${woolLeaf(54, 22, 12, 5.2, 12)}
      ${woolLeaf(82, 26, 10, 4.4, 22)}
      ${woolLeaf(22, 54, 11, 5, 76)}
      ${woolLeaf(22, 92, 10, 4.4, 68)}
      ${woolLeaf(22, 134, 9, 4, 72)}

      ${woolLeaf(336, 22, 12, 5.2, -12)}
      ${woolLeaf(308, 26, 10, 4.4, -22)}
      ${woolLeaf(368, 54, 11, 5, -76)}
      ${woolLeaf(368, 92, 10, 4.4, -68)}
      ${woolLeaf(368, 134, 9, 4, -72)}

      <!-- Center top accent leaves & rose -->
      ${woolLeaf(180, 22, 10, 4.2, -16)}
      ${woolLeaf(210, 22, 10, 4.2, 16)}
      ${woolRose(195, 22, 9.5, true)}

      <!-- Corner 3D Wool Rose Clusters -->
      ${woolRose(26, 26, 14, false)}
      ${woolRose(48, 34, 10.5, false)}
      ${woolRose(24, 52, 9.5, true)}
      ${woolRose(24, 114, 7.5, false)}

      ${woolRose(364, 26, 14, false)}
      ${woolRose(342, 34, 10.5, false)}
      ${woolRose(366, 52, 9.5, true)}
      ${woolRose(366, 114, 7.5, false)}

      <!-- Tiny pearl accents -->
      ${pearlBead(62, 34, 2.5)}
      ${pearlBead(328, 34, 2.5)}
      ${pearlBead(24, 74, 2.4)}
      ${pearlBead(366, 74, 2.4)}
    </svg>`
  );

  // =========================================================
  // TIMELINE 3D EMBROIDERED WOOL ICONS
  // =========================================================
  setSVG(
    'iconChapel',
    `<svg viewBox="0 0 88 84" width="78" height="74" xmlns="http://www.w3.org/2000/svg">
      ${sharedDefs}
      <g filter="url(#woolFuzz)">
        <!-- Felted Cypress Tree -->
        <ellipse cx="17" cy="48" rx="8.5" ry="24" fill="url(#leaf3D)" stroke="#4c5843" stroke-width="0.9"/>
        <path d="M17,28 L17,68" stroke="#9aa88f" stroke-width="1.2" stroke-dasharray="3 2"/>
        <!-- Stone Orangery / Chapel -->
        <polygon points="29,34 67,34 48,13" fill="url(#roof3D)" stroke="#8b5e67" stroke-width="1.2"/>
        <rect x="29" y="34" width="38" height="34" rx="2.5" fill="url(#stone3D)" stroke="#a9949a" stroke-width="1.2"/>
        <!-- Stitched stone courses -->
        <line x1="33" y1="43" x2="63" y2="43" stroke="#d0bec3" stroke-width="1" stroke-dasharray="4 3"/>
        <line x1="33" y1="53" x2="63" y2="53" stroke="#d0bec3" stroke-width="1" stroke-dasharray="4 3"/>
        <!-- Arched Door -->
        <path d="M41,68 L41,47 C41,40 55,40 55,47 L55,68 Z" fill="#46393d" stroke="#8f7c82" stroke-width="1"/>
        <!-- Cross on Peak -->
        <line x1="48" y1="4" x2="48" y2="13" stroke="#7c686e" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="43.5" y1="7.5" x2="52.5" y2="7.5" stroke="#7c686e" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Flowering Hedge -->
        <circle cx="67" cy="61" r="8" fill="url(#leaf3D)"/>
        <circle cx="64" cy="58" r="1.8" fill="#fffafc"/>
        <circle cx="69" cy="61" r="1.8" fill="#fffafc"/>
        <circle cx="65" cy="64" r="1.6" fill="#fffafc"/>
      </g>
    </svg>`
  );

  setSVG(
    'iconRings',
    `<svg viewBox="0 0 92 74" width="80" height="64" xmlns="http://www.w3.org/2000/svg">
      ${sharedDefs}
      ${woolLeaf(22, 48, 12, 5.2, -24)}
      ${woolLeaf(70, 48, 12, 5.2, 24)}
      ${woolLeaf(32, 54, 9, 4, -8)}
      ${woolLeaf(60, 54, 9, 4, 8)}
      <g filter="url(#woolFuzz)">
        <circle cx="36" cy="31" r="16.5" fill="none" stroke="url(#goldBullion)" stroke-width="6"/>
        <circle cx="56" cy="31" r="16.5" fill="none" stroke="url(#goldBullion)" stroke-width="6"/>
        <!-- Metallic bullion twist stitch highlight -->
        <circle cx="36" cy="31" r="16.5" fill="none" stroke="#fff9e3" stroke-width="1.4" stroke-dasharray="2.2 3.2"/>
        <circle cx="56" cy="31" r="16.5" fill="none" stroke="#fff9e3" stroke-width="1.4" stroke-dasharray="2.2 3.2"/>
      </g>
      ${woolRose(46, 51, 8, false)}
      ${pearlBead(29, 51, 2.2)}
      ${pearlBead(63, 51, 2.2)}
    </svg>`
  );

  setSVG(
    'iconCocktail',
    `<svg viewBox="0 0 78 82" width="70" height="74" xmlns="http://www.w3.org/2000/svg">
      ${sharedDefs}
      <g filter="url(#woolFuzz)">
        <!-- Coupe Bowl -->
        <path d="M18,25 L60,25 C60,42 45,46 39,46 C33,46 18,42 18,25 Z" fill="url(#champagneWool)" stroke="#7b6d5e" stroke-width="1.5"/>
        <!-- Stitched Rim & Liquid Highlight -->
        <ellipse cx="39" cy="25" rx="21" ry="3.5" fill="#f9f4df" stroke="#7b6d5e" stroke-width="1.2"/>
        <path d="M24,30 Q39,36 52,30" fill="none" stroke="#fffdf2" stroke-width="1.8" stroke-dasharray="3 2"/>
        <!-- Stem & Base -->
        <line x1="39" y1="46" x2="39" y2="69" stroke="#7b6d5e" stroke-width="2.6" stroke-linecap="round"/>
        <ellipse cx="39" cy="71" rx="15" ry="4.5" fill="url(#stone3D)" stroke="#7b6d5e" stroke-width="1.4"/>
        <!-- Botanical Garnish Sprig -->
        <line x1="44" y1="26" x2="55" y2="11" stroke="#5d6b53" stroke-width="2" stroke-linecap="round"/>
        ${woolLeaf(51, 16, 7, 3.2, -36)}
        ${pearlBead(49, 21, 2.3)}
      </g>
    </svg>`
  );

  setSVG(
    'iconFarewell',
    `<svg viewBox="0 0 92 82" width="78" height="70" xmlns="http://www.w3.org/2000/svg">
      ${sharedDefs}
      <g filter="url(#woolFuzz)">
        <!-- Crescent Moon -->
        <path d="M22,10 C12,15 12,29 24,31 C17,26 17,15 22,10 Z" fill="url(#stone3D)" stroke="#9b878d" stroke-width="1"/>
        <!-- Left Clinking Flute -->
        <g transform="rotate(-12 36 44)">
          <path d="M29,19 L41,19 L39,46 L31,46 Z" fill="url(#champagneWool)" stroke="#7c6b66" stroke-width="1.4"/>
          <line x1="35" y1="46" x2="35" y2="65" stroke="#7c6b66" stroke-width="2"/>
          <ellipse cx="35" cy="66" rx="8" ry="2.5" fill="url(#stone3D)" stroke="#7c6b66" stroke-width="1.1"/>
        </g>
        <!-- Right Clinking Flute -->
        <g transform="rotate(12 56 44)">
          <path d="M51,19 L63,19 L61,46 L53,46 Z" fill="url(#champagneWool)" stroke="#7c6b66" stroke-width="1.4"/>
          <line x1="57" y1="46" x2="57" y2="65" stroke="#7c6b66" stroke-width="2"/>
          <ellipse cx="57" cy="66" rx="8" ry="2.5" fill="url(#stone3D)" stroke="#7c6b66" stroke-width="1.1"/>
        </g>
        <!-- Greenery & Sparkle -->
        ${woolLeaf(33, 69, 10, 4.2, -16)}
        ${woolLeaf(59, 69, 10, 4.2, 16)}
        ${pearlBead(46, 15, 2.2)}
      </g>
    </svg>`
  );

  // Horizontal Rosebud Vine Divider (above Recovery Day)
  setSVG(
    'vineDivider',
    `<svg viewBox="0 0 430 42" xmlns="http://www.w3.org/2000/svg">
      ${sharedDefs}
      <line x1="0" y1="21" x2="430" y2="21" stroke="#68765e" stroke-width="2.4" stroke-dasharray="4 1.5" filter="url(#woolFuzz)"/>
      ${[36, 98, 162, 224, 288, 352, 404]
        .map(
          (x, i) => `
        ${woolLeaf(x - 12, 14, 9, 4, -24)}
        ${woolLeaf(x + 12, 28, 9, 4, -24)}
        ${woolRose(x, 21, 7.5, i % 2 === 1)}
      `
        )
        .join('')}
    </svg>`
  );
})();
