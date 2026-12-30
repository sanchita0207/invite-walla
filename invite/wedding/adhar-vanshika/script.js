(function () {
  const data = typeof weddingData !== 'undefined' ? weddingData : null;
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointerQuery = window.matchMedia && window.matchMedia('(pointer: coarse)');
  const hoverNoneQuery = window.matchMedia && window.matchMedia('(hover: none)');

  function detectMobile() {
    return Boolean(
      (navigator.userAgentData && navigator.userAgentData.mobile) ||
      /Android|iPhone|iPad|iPod|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent || '') ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ||
      (coarsePointerQuery && coarsePointerQuery.matches) ||
      (hoverNoneQuery && hoverNoneQuery.matches)
    );
  }

  let isMobile = detectMobile();
  function updateMapsLinks() {
    if (!data || !data.venue || !data.venue.mapsUrl) return;
    const cMap = document.getElementById('ceremonyMapsLink');
    const vMap = document.getElementById('closingMapsLink');
    if (cMap) cMap.href = data.venue.mapsUrl;
    if (vMap) vMap.href = data.venue.mapsUrl;
  }
  function syncPlatformClass() {
    isMobile = detectMobile();
    document.documentElement.classList.toggle('is-mobile', isMobile);
    document.documentElement.classList.toggle('is-desktop', !isMobile);
    updateMapsLinks();
  }
  syncPlatformClass();
  if (coarsePointerQuery && coarsePointerQuery.addEventListener) {
    coarsePointerQuery.addEventListener('change', syncPlatformClass);
  }

  // Helpers
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && typeof text === 'string') el.textContent = text;
  };

  const setMultiline = (id, text) => {
    const el = document.getElementById(id);
    if (!el || typeof text !== 'string') return;
    el.textContent = '';
    const lines = text.split('\n');
    lines.forEach((line, i) => {
      el.appendChild(document.createTextNode(line));
      if (i < lines.length - 1) el.appendChild(document.createElement('br'));
    });
  };

  const setImgSrc = (id, src) => {
    const el = document.getElementById(id);
    if (el && src) el.src = src;
  };

  // =========================================================
  // 0. HYDRATE CONTENT FROM invitation-data.js (weddingData)
  // =========================================================
  if (data) {
    if (data.meta && data.meta.title) {
      document.title = data.meta.title;
    }

    setText('crestMonogram', data.monogram);
    setText('heroGroomName', data.groom && data.groom.name);
    setText('heroBrideName', data.bride && data.bride.name);
    setText('heroWeddingDate', data.weddingDate && data.weddingDate.display);

    if (data.blessings) {
      setMultiline('blessingsHeading', data.blessings.heading);
      setText('grandparentsNames', data.blessings.names);
      setText('blessingsInviteLine', data.blessings.inviteLine);
    }

    setText('bridgeGroomName', data.groom && data.groom.name);
    setText('bridgeGroomRelation', data.groom && data.groom.relation);
    setText('bridgeBrideName', data.bride && data.bride.name);
    setText('bridgeBrideRelation', data.bride && data.bride.relation);
    setText('bridgeWeddingDate', data.weddingDate && data.weddingDate.weekdayDisplay);

    if (data.ceremony) {
      setMultiline('ceremonyHeading', data.ceremony.heading);
      setText('ceremonyEyebrow', data.ceremony.eyebrow);
      const scheduleEl = document.getElementById('ceremonySchedule');
      if (scheduleEl && Array.isArray(data.ceremony.schedule)) {
        scheduleEl.textContent = '';
        data.ceremony.schedule.forEach((item) => {
          const p = document.createElement('p');
          const strong = document.createElement('strong');
          strong.textContent = item.label;
          p.appendChild(strong);
          p.appendChild(document.createTextNode(' \u00B7 ' + item.time));
          scheduleEl.appendChild(p);
        });
      }
    }

    setText('ceremonyDate', data.weddingDate && data.weddingDate.weekdayDisplay);

    if (data.venue) {
      setText('ceremonyVenueName', data.venue.name);
      setText('ceremonyVenueCity', data.venue.city);
      setText('closingVenueName', data.venue.name);
      setText('closingVenueCity', data.venue.city);
      updateMapsLinks();
    }

    if (data.celebrations) {
      setText('celebrationsHeading', data.celebrations.heading);
      const listEl = document.getElementById('celebrationsList');
      if (listEl && Array.isArray(data.celebrations.items)) {
        listEl.textContent = '';
        data.celebrations.items.forEach((ev) => {
          const card = document.createElement('div');
          card.className = 'celebration-card';
          const h3 = document.createElement('h3');
          h3.className = 'celebration-title';
          h3.textContent = ev.title;
          const dateP = document.createElement('p');
          dateP.className = 'celebration-meta';
          dateP.textContent = ev.date;
          const timeP = document.createElement('p');
          timeP.className = 'celebration-time';
          timeP.textContent = ev.time;
          card.append(h3, dateP, timeP);
          listEl.appendChild(card);
        });
      }
    }

    if (data.arch) {
      setMultiline('archHeading', data.arch.heading);
      setText('archBody', data.arch.body);
      setText('archSignature', data.arch.signature);
    }

    const timelineContainer = document.getElementById('timelineItems');
    if (timelineContainer && Array.isArray(data.timeline)) {
      timelineContainer.textContent = '';
      data.timeline.forEach((step, idx) => {
        const article = document.createElement('article');
        article.className = 'timeline-item';
        article.dataset.step = String(idx);

        const iconDiv = document.createElement('div');
        iconDiv.className = 'timeline-icon';
        if (typeof window.getWoolSVG === 'function') {
          iconDiv.innerHTML = window.getWoolSVG(step.icon);
        }

        const details = document.createElement('div');
        details.className = 'timeline-details';
        const timeH3 = document.createElement('h3');
        timeH3.className = 'timeline-time';
        timeH3.textContent = step.time;
        const descP = document.createElement('p');
        descP.className = 'timeline-desc';
        descP.textContent = step.desc;
        details.append(timeH3, descP);

        article.append(iconDiv, details);
        timelineContainer.appendChild(article);
      });
    }

    setText('timelineFootnote', data.timelineFootnote);

    if (data.closing) {
      setText('closingHeading', data.closing.heading);
      setText('closingEyebrow', data.closing.eyebrow);
      setText('closingNote', data.closing.note);
      setText('complimentsHeading', data.closing.complimentsHeading);
      setText('complimentsName', data.closing.complimentsName);
      setText('footerFamily', data.closing.complimentsName);
    }

    setText('closingDateRange', data.weddingDate && data.weddingDate.dateRange);
    setText('footerMonogram', data.monogramSpaced);
    setText('footerDateCode', data.weddingDate && data.weddingDate.footerCode);

    if (data.assets) {
      setImgSrc('assetChateau', data.assets.chateau);
      setImgSrc('assetWisteria', data.assets.wisteriaTop);
      setImgSrc('assetSwans', data.assets.swans);
      setImgSrc('assetBeadedRibbon', data.assets.beadedRibbon);
      setImgSrc('assetVineDivider', data.assets.beadedRibbon);
      setImgSrc('assetArchedGarland', data.assets.archedGarland);
      setImgSrc('assetPearlBorder', data.assets.pearlBorder);
      setImgSrc('assetCeremonyGarland', data.assets.ceremonyGarland);
      setImgSrc('assetHangingVines', data.assets.hangingVines);
      setImgSrc('assetGuests', data.assets.guests);
      setImgSrc('assetFloralArch', data.assets.floralArch);
      setImgSrc('assetRecoveryVilla', data.assets.recoveryVilla);
    }
  }

  // =========================================================
  // 1. HERO CURTAIN GATE REVEAL & SCROLL UNLOCK
  // =========================================================
  const heroSection = document.getElementById('heroSection');
  const curtainGate = document.getElementById('curtainGate');
  const openCurtainBtn = document.getElementById('openCurtainBtn');
  const lockedContent = document.getElementById('lockedContent');

  function unlockScroll() {
    document.documentElement.classList.remove('scroll-locked');
    document.body.classList.remove('scroll-locked');
    if (curtainGate) curtainGate.classList.add('is-settled');
    if (lockedContent) lockedContent.removeAttribute('inert');
  }

  function openCurtains() {
    if (!heroSection || heroSection.classList.contains('curtains-open')) return;
    heroSection.classList.add('curtains-open');

    // Act 1: outer doors glide cleanly off-frame (~1.63s), revealing closed silk drapes.
    // Act 2: after a brief beat (~1.8s), inner silk drapes sweep open smoothly.
    const settleDelay = prefersReducedMotion ? 1050 : 1750;
    setTimeout(unlockScroll, settleDelay);
    setTimeout(animateInnerOpen, prefersReducedMotion ? 1050 : 1800);
  }

  if (openCurtainBtn) {
    openCurtainBtn.addEventListener('click', openCurtains);
  }

  // =========================================================
  // 2. LIVE COUNTDOWN TIMER (IST +05:30 from weddingData)
  // =========================================================
  const countdownIso =
    (data && data.weddingDate && data.weddingDate.countdownIso) || '2027-02-09T18:00:00+05:30';
  const targetDate = new Date(countdownIso).getTime();
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMinutes = document.getElementById('cdMinutes');
  const cdSeconds = document.getElementById('cdSeconds');

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, '0');
  }

  function updateCountdown() {
    const diff = Math.max(0, targetDate - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    if (cdDays) cdDays.textContent = pad(days);
    if (cdHours) cdHours.textContent = pad(hours);
    if (cdMinutes) cdMinutes.textContent = pad(minutes);
    if (cdSeconds) cdSeconds.textContent = pad(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // =========================================================
  // 3. INTERSECTION OBSERVER FOR SECTION REVEALS
  // =========================================================
  const revealSections = document.querySelectorAll('.reveal-on-scroll');
  if (prefersReducedMotion) {
    revealSections.forEach((sec) => sec.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealSections.forEach((sec) => revealObserver.observe(sec));
  }

  // =========================================================
  // 4. INNER SILK TIE-BACK DRAPES WITH GOLD TASSELS (AUTO-OPEN)
  // =========================================================
  const curtainStage = document.getElementById('curtainStage');
  const innerLeftGroup = document.getElementById('innerLeftGroup');
  const innerRightGroup = document.getElementById('innerRightGroup');
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const NUM_PLEATS = 7;
  const EDGE_STEPS = 22;
  const MAX_HEM_STEPS = 16;

  function createSvgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function initSide(group, isRight) {
    if (!group) return null;
    group.textContent = '';

    const basePath = createSvgEl('path', {
      fill: isRight ? 'url(#silkBaseGradR)' : 'url(#silkBaseGradL)',
      stroke: '#afa897',
      'stroke-width': '0.9',
    });
    group.appendChild(basePath);

    const sheenPath = createSvgEl('path', {
      fill: 'url(#silkSheen)',
    });
    group.appendChild(sheenPath);

    const pleats = [];
    for (let i = 1; i < NUM_PLEATS; i++) {
      const p = createSvgEl('path', {
        fill: 'none',
        stroke: i % 2 === 0 ? '#bcb5a5' : '#fffdf8',
        opacity: i % 2 === 0 ? '0.52' : '0.58',
        'stroke-linecap': 'round',
      });
      pleats.push(p);
      group.appendChild(p);
    }

    // Antique-gold embroidered inner border ribbon
    const goldEdge = createSvgEl('path', {
      fill: 'none',
      stroke: 'url(#drapeGoldTrim)',
      'stroke-width': '2.4',
      'stroke-linecap': 'round',
    });
    group.appendChild(goldEdge);

    // Scalloped 3D pearl beading along inner curve
    const edgePearls = [];
    for (let i = 0; i <= EDGE_STEPS; i++) {
      const c = createSvgEl('circle', {
        r: '2.8',
        fill: 'url(#curtainPearl)',
        stroke: '#c39a4e',
        'stroke-width': '0.5',
      });
      edgePearls.push(c);
      group.appendChild(c);
    }

    // Bottom gold hem & pearl fringe
    const hemGold = createSvgEl('line', {
      stroke: 'url(#drapeGoldTrim)',
      'stroke-width': '2.2',
    });
    group.appendChild(hemGold);

    const hemPearls = [];
    for (let i = 1; i <= MAX_HEM_STEPS; i++) {
      const c = createSvgEl('circle', {
        r: '2.6',
        fill: 'url(#curtainPearl)',
        stroke: '#afa897',
        'stroke-width': '0.45',
      });
      hemPearls.push(c);
      group.appendChild(c);
    }

    // Ornate gold bullion tie-back cord & hanging tassel
    const tieGroup = createSvgEl('g', { opacity: '0' });
    const tieCord = createSvgEl('path', {
      fill: 'none',
      stroke: 'url(#drapeGoldTrim)',
      'stroke-width': '3.4',
      'stroke-linecap': 'round',
    });
    const tieKnot = createSvgEl('circle', {
      r: '4.8',
      fill: 'url(#drapeGoldTrim)',
      stroke: '#8a6526',
      'stroke-width': '0.9',
    });
    const tasselCord = createSvgEl('line', {
      stroke: 'url(#drapeGoldTrim)',
      'stroke-width': '2',
    });
    const tasselBell = createSvgEl('path', {
      fill: 'url(#drapeGoldTrim)',
      stroke: '#8a6526',
      'stroke-width': '0.7',
    });
    const tasselPearl = createSvgEl('circle', {
      r: '2.5',
      fill: 'url(#curtainPearl)',
      stroke: '#8a6526',
      'stroke-width': '0.5',
    });
    tieGroup.append(tieCord, tasselCord, tasselBell, tasselPearl, tieKnot);
    group.appendChild(tieGroup);

    return {
      isRight,
      basePath,
      sheenPath,
      pleats,
      goldEdge,
      edgePearls,
      hemGold,
      hemPearls,
      tieGroup,
      tieCord,
      tieKnot,
      tasselCord,
      tasselBell,
      tasselPearl,
    };
  }

  const leftCurtainNodes = initSide(innerLeftGroup, false);
  const rightCurtainNodes = initSide(innerRightGroup, true);

  function updateSide(nodes, t) {
    if (!nodes) return;
    const lerp = (a, b) => a + (b - a) * t;
    const xTop = lerp(215, 130);
    const xPinch = lerp(215, 34);
    const xBot = lerp(215, 92);
    const yTop = 26;
    const yPinch = 208;
    const yBot = 348;

    const mx = (x) => (nodes.isRight ? 430 - x : x);
    const x0 = mx(0);
    const xt = mx(xTop);
    const xp = mx(xPinch);
    const xb = mx(xBot);
    const sgn = nodes.isRight ? -1 : 1;

    const d = `M ${x0},${yTop} L ${xt},${yTop} C ${xt},${yTop + 74} ${xp + sgn * 12},${yPinch - 44} ${xp},${yPinch} C ${xp + sgn * 6},${yPinch + 44} ${xb},${yBot - 38} ${xb},${yBot} L ${x0},${yBot} Z`;
    nodes.basePath.setAttribute('d', d);
    nodes.sheenPath.setAttribute('d', d);

    // Inner curved gold border stroke
    const edgeD = `M ${xt},${yTop} C ${xt},${yTop + 74} ${xp + sgn * 12},${yPinch - 44} ${xp},${yPinch} C ${xp + sgn * 6},${yPinch + 44} ${xb},${yBot - 38} ${xb},${yBot}`;
    nodes.goldEdge.setAttribute('d', edgeD);

    const pleatWidth = lerp(8.5, 4.2).toFixed(1);
    for (let i = 1; i < NUM_PLEATS; i++) {
      const frac = i / NUM_PLEATS;
      const pxTop = mx(xTop * frac);
      const pxPinch = mx(xPinch * frac);
      const pxBot = mx(xBot * frac);
      nodes.pleats[i - 1].setAttribute('d', `M ${pxTop},${yTop} Q ${pxPinch},${yPinch} ${pxBot},${yBot}`);
      nodes.pleats[i - 1].setAttribute('stroke-width', pleatWidth);
    }

    for (let i = 0; i <= EDGE_STEPS; i++) {
      const s = i / EDGE_STEPS;
      let px, py;
      if (s <= 0.56) {
        const u = s / 0.56;
        px = mx(xTop + (xPinch - xTop) * (u * u * (3 - 2 * u)));
        py = yTop + (yPinch - yTop) * u;
      } else {
        const u = (s - 0.56) / 0.44;
        px = mx(xPinch + (xBot - xPinch) * (u * u * (3 - 2 * u)));
        py = yPinch + (yBot - yPinch) * u;
      }
      nodes.edgePearls[i].setAttribute('cx', (px - sgn * 5).toFixed(1));
      nodes.edgePearls[i].setAttribute('cy', py.toFixed(1));
    }

    // Bottom gold hem & pearl fringe
    nodes.hemGold.setAttribute('x1', String(x0));
    nodes.hemGold.setAttribute('y1', String(yBot));
    nodes.hemGold.setAttribute('x2', xb.toFixed(1));
    nodes.hemGold.setAttribute('y2', String(yBot));

    const hemSteps = Math.max(4, Math.min(MAX_HEM_STEPS, Math.round(xBot / 12)));
    for (let i = 0; i < MAX_HEM_STEPS; i++) {
      const c = nodes.hemPearls[i];
      if (i < hemSteps) {
        const u = (i + 1) / hemSteps;
        c.setAttribute('cx', mx(xBot * (1 - u)).toFixed(1));
        c.setAttribute('cy', String(yBot + 2));
        c.setAttribute('display', '');
      } else {
        c.setAttribute('display', 'none');
      }
    }

    // Gold bullion tie-back cord & hanging tassel fade in as drapes cinch
    const tieOpacity = Math.min(1, Math.max(0, (t - 0.18) / 0.42));
    nodes.tieGroup.setAttribute('opacity', tieOpacity.toFixed(3));
    const cordStartY = yPinch - 26;
    nodes.tieCord.setAttribute('d', `M ${x0},${cordStartY} Q ${mx(xPinch * 0.5)},${yPinch + 4} ${xp},${yPinch}`);
    nodes.tieKnot.setAttribute('cx', xp.toFixed(1));
    nodes.tieKnot.setAttribute('cy', String(yPinch));
    nodes.tasselCord.setAttribute('x1', xp.toFixed(1));
    nodes.tasselCord.setAttribute('y1', String(yPinch));
    nodes.tasselCord.setAttribute('x2', (xp + sgn * 4).toFixed(1));
    nodes.tasselCord.setAttribute('y2', String(yPinch + 16));
    const tx = xp + sgn * 4;
    nodes.tasselBell.setAttribute(
      'd',
      `M ${tx - 3},${yPinch + 16} L ${tx + 3},${yPinch + 16} L ${tx + 6.5},${yPinch + 34} Q ${tx},${yPinch + 37} ${tx - 6.5},${yPinch + 34} Z`
    );
    nodes.tasselPearl.setAttribute('cx', tx.toFixed(1));
    nodes.tasselPearl.setAttribute('cy', String(yPinch + 14));
  }

  let innerOpen = 0;

  function setInnerOpen(val) {
    innerOpen = Math.min(1, Math.max(0, val));
    if (curtainStage) {
      curtainStage.style.setProperty('--inner-open', innerOpen.toFixed(3));
    }
    updateSide(leftCurtainNodes, innerOpen);
    updateSide(rightCurtainNodes, innerOpen);
  }

  function animateInnerOpen() {
    const start = performance.now();
    const duration = 1750;
    function step(now) {
      const p = Math.min(1, (now - start) / duration);
      // Smooth ease-in-out so the closed drapes visibly begin parting at the center
      const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      setInnerOpen(eased);
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  setInnerOpen(0);

  // =========================================================
  // 5. SCROLL-DRIVEN TIMELINE PEARL & PARALLAX VINES
  // =========================================================
  const timelineWrapper = document.getElementById('timelineTrackWrapper');
  const timelineLine = document.getElementById('timelineLine');
  const timelinePearl = document.getElementById('timelinePearl');
  const timelineItems = document.querySelectorAll('.timeline-item');
  const parallaxEls = document.querySelectorAll('.parallax-sway');

  let ticking = false;

  function onScrollUpdate() {
    ticking = false;

    if (timelineWrapper && timelineLine && timelinePearl) {
      const lineRect = timelineLine.getBoundingClientRect();
      const viewportAnchor = window.innerHeight * 0.56;
      const rawProgress = (viewportAnchor - lineRect.top) / Math.max(1, lineRect.height);
      const progress = Math.min(1, Math.max(0, rawProgress));
      const pearlY = lineRect.top + progress * lineRect.height;

      timelinePearl.style.top = `${progress * lineRect.height}px`;

      timelineItems.forEach((item) => {
        const itemRect = item.getBoundingClientRect();
        const itemCenter = itemRect.top + itemRect.height * 0.5;
        if (pearlY >= itemCenter - 32) {
          item.classList.add('is-active');
        } else {
          item.classList.remove('is-active');
        }
      });
    }

    if (!prefersReducedMotion) {
      parallaxEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > window.innerHeight + 100) return;
        const offset = (rect.top - window.innerHeight * 0.5) * 0.04;
        el.style.transform = `translateY(${offset.toFixed(1)}px)`;
      });
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(onScrollUpdate);
        ticking = true;
      }
    },
    { passive: true }
  );
  onScrollUpdate();

  // =========================================================
  // 6. RFC 5545 COMPLIANT CALENDAR (.ICS) DOWNLOADS
  // =========================================================
  function escapeICSText(value) {
    return String(value || '')
      .replace(/\\/g, '\\\\')
      .replace(/\r?\n/g, '\\n')
      .replace(/,/g, '\\,')
      .replace(/;/g, '\\;');
  }

  function toICSStamp(date) {
    return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  }

  function buildGoogleCalendarUrl({ title, start, end, location, description }) {
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title || '',
      dates: `${start}/${end}`,
      details: description || '',
      location: location || '',
      ctz: 'Asia/Kolkata',
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function downloadICS(event) {
    const { uid, title, start, end, location, description, filename, icsFile } = event;
    const ua = navigator.userAgent || '';
    const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    // On Android (and non-iOS browsers), browsers download .ics instead of opening an app.
    // Opening the Google Calendar TEMPLATE URL launches the app if installed, or web Calendar otherwise.
    if (!isIOS) {
      window.open(buildGoogleCalendarUrl(event), '_blank', 'noopener,noreferrer');
      return;
    }

    // On ALL iOS browsers (Safari, Chrome, WhatsApp, Instagram):
    // Navigate directly to the real static .ics file to open Apple Calendar's native "Add Event" sheet.
    if (icsFile && /^https?:$/i.test(window.location.protocol)) {
      window.location.href = icsFile;
      return;
    }

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//InviteWalla//Wedding Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${uid || `${Date.now()}@invitewalla.com`}`,
      `DTSTAMP:${toICSStamp(new Date())}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${escapeICSText(title)}`,
      `LOCATION:${escapeICSText(location)}`,
      `DESCRIPTION:${escapeICSText(description)}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    try {
      window.location.href = `data:text/calendar;charset=utf-8,${encodeURIComponent(icsContent)}`;
    } catch (_) {
      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename || 'wedding-event.ics';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    }
  }

  const weddingCalBtn = document.getElementById('weddingCalendarBtn');
  if (weddingCalBtn && data && data.calendars && data.calendars.wedding) {
    weddingCalBtn.addEventListener('click', () => downloadICS(data.calendars.wedding));
  }

  const engagementCalBtn = document.getElementById('engagementCalendarBtn');
  if (engagementCalBtn && data && data.calendars && data.calendars.engagement) {
    const wrap = engagementCalBtn.closest('.action-links');
    if (wrap) wrap.classList.add('calendar-only-wrap');
    engagementCalBtn.addEventListener('click', () => downloadICS(data.calendars.engagement));
  }

  // =========================================================
  // 7. OPTIONAL GENTLE AMBIENT HARP ARPEGGIO (WEB AUDIO API)
  // =========================================================
  const audioToggle = document.getElementById('audioToggle');
  let audioCtx = null;
  let audioTimer = null;
  let isPlaying = false;
  let wasPlayingBeforeHide = false;

  const notes = [261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63];
  let noteIndex = 0;

  function playSoftNote() {
    if (!audioCtx || document.hidden) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(notes[noteIndex % notes.length], now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 1.9);
    noteIndex++;
  }

  function startAudio() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    if (audioTimer) clearInterval(audioTimer);
    isPlaying = true;
    if (audioToggle) {
      audioToggle.classList.add('is-playing');
      audioToggle.setAttribute('aria-pressed', 'true');
    }
    playSoftNote();
    audioTimer = setInterval(playSoftNote, 950);
  }

  function stopAudio() {
    isPlaying = false;
    if (audioTimer) {
      clearInterval(audioTimer);
      audioTimer = null;
    }
    if (audioToggle) {
      audioToggle.classList.remove('is-playing');
      audioToggle.setAttribute('aria-pressed', 'false');
    }
  }

  if (audioToggle) {
    audioToggle.addEventListener('click', () => {
      if (!isPlaying) startAudio();
      else {
        wasPlayingBeforeHide = false;
        stopAudio();
      }
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      wasPlayingBeforeHide = isPlaying;
      if (isPlaying) stopAudio();
    } else if (wasPlayingBeforeHide) {
      wasPlayingBeforeHide = false;
      startAudio();
    }
  });

  window.addEventListener('pagehide', () => {
    wasPlayingBeforeHide = false;
    stopAudio();
  });
})();
