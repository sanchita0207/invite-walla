(function () {
  const data = typeof weddingData !== 'undefined' ? weddingData : null;
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
      const cMap = document.getElementById('ceremonyMapsLink');
      const vMap = document.getElementById('closingMapsLink');
      if (cMap && data.venue.mapsUrl) cMap.href = data.venue.mapsUrl;
      if (vMap && data.venue.mapsUrl) vMap.href = data.venue.mapsUrl;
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

    if (prefersReducedMotion) {
      setInnerOpen(1);
      unlockScroll();
      return;
    }

    // Wait for curtain-panel (2.8s) + valance (2.65s) animations to finish before settling
    setTimeout(unlockScroll, 2900);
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
  // 4. TIE-BACK CURTAINS (REUSED SVG NODES — NO innerHTML THRASH)
  // =========================================================
  const curtainStage = document.getElementById('curtainStage');
  const innerLeftGroup = document.getElementById('innerLeftGroup');
  const innerRightGroup = document.getElementById('innerRightGroup');
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const NUM_PLEATS = 7;
  const EDGE_STEPS = 22;
  const MAX_HEM_STEPS = 18;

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
      fill: 'url(#curtainBaseGrad)',
      stroke: '#bba7ad',
      'stroke-width': '1',
    });
    group.appendChild(basePath);

    const pleats = [];
    for (let i = 1; i < NUM_PLEATS; i++) {
      const p = createSvgEl('path', {
        fill: 'none',
        stroke: i % 2 === 0 ? '#c3b1b7' : '#f7eff2',
        opacity: i % 2 === 0 ? '0.55' : '0.45',
      });
      pleats.push(p);
      group.appendChild(p);
    }

    const grainPath = createSvgEl('path', {
      fill: 'none',
      filter: 'url(#curtainWool)',
    });
    group.appendChild(grainPath);

    const edgePearls = [];
    for (let i = 0; i <= EDGE_STEPS; i++) {
      const c = createSvgEl('circle', {
        r: '3.4',
        fill: 'url(#curtainPearl)',
        stroke: '#b8a1a8',
        'stroke-width': '0.5',
      });
      edgePearls.push(c);
      group.appendChild(c);
    }

    const hemPearls = [];
    for (let i = 1; i <= MAX_HEM_STEPS; i++) {
      const c = createSvgEl('circle', {
        r: '3.2',
        fill: 'url(#curtainPearl)',
        stroke: '#b8a1a8',
        'stroke-width': '0.5',
      });
      hemPearls.push(c);
      group.appendChild(c);
    }

    return { isRight, basePath, grainPath, pleats, edgePearls, hemPearls };
  }

  const leftCurtainNodes = initSide(innerLeftGroup, false);
  const rightCurtainNodes = initSide(innerRightGroup, true);

  function updateSide(nodes, t) {
    if (!nodes) return;
    const lerp = (a, b) => a + (b - a) * t;
    const xTop = lerp(215, 136);
    const xPinch = lerp(215, 34);
    const xBot = lerp(215, 84);
    const yTop = 36;
    const yPinch = 216;
    const yBot = 342;

    const mx = (x) => (nodes.isRight ? 430 - x : x);
    const x0 = mx(0);
    const xt = mx(xTop);
    const xp = mx(xPinch);
    const xb = mx(xBot);

    const d = `M ${x0},${yTop} L ${xt},${yTop} C ${xt},${yTop + 70} ${xp + (nodes.isRight ? -10 : 10)},${yPinch - 45} ${xp},${yPinch} C ${xp + (nodes.isRight ? -6 : 6)},${yPinch + 45} ${xb},${yBot - 40} ${xb},${yBot} L ${x0},${yBot} Z`;
    nodes.basePath.setAttribute('d', d);
    nodes.grainPath.setAttribute('d', d);

    const pleatWidth = lerp(9, 4.5).toFixed(1);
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
      if (s <= 0.58) {
        const u = s / 0.58;
        px = mx(xTop + (xPinch - xTop) * (u * u * (3 - 2 * u)));
        py = yTop + (yPinch - yTop) * u;
      } else {
        const u = (s - 0.58) / 0.42;
        px = mx(xPinch + (xBot - xPinch) * (u * u * (3 - 2 * u)));
        py = yPinch + (yBot - yPinch) * u;
      }
      nodes.edgePearls[i].setAttribute('cx', px.toFixed(1));
      nodes.edgePearls[i].setAttribute('cy', py.toFixed(1));
    }

    const hemSteps = Math.max(4, Math.min(MAX_HEM_STEPS, Math.round(xBot / 12)));
    for (let i = 0; i < MAX_HEM_STEPS; i++) {
      const c = nodes.hemPearls[i];
      if (i < hemSteps) {
        const u = (i + 1) / hemSteps;
        const hx = mx(xBot * (1 - u));
        c.setAttribute('cx', hx.toFixed(1));
        c.setAttribute('cy', String(yBot));
        c.setAttribute('display', '');
      } else {
        c.setAttribute('display', 'none');
      }
    }
  }

  let innerOpen = 0;
  let pendingInnerFrame = false;

  function applyInnerOpen() {
    pendingInnerFrame = false;
    if (curtainStage) {
      curtainStage.style.setProperty('--inner-open', innerOpen.toFixed(3));
      curtainStage.classList.toggle('inner-opened', innerOpen > 0.1);
    }
    updateSide(leftCurtainNodes, innerOpen);
    updateSide(rightCurtainNodes, innerOpen);
  }

  function setInnerOpen(val) {
    // Clamp monotonically once fully opened so trackpad bounce never slams curtains shut
    const next = Math.min(1, Math.max(innerOpen === 1 ? 1 : 0, val));
    if (next === innerOpen) return;
    innerOpen = next;
    if (!pendingInnerFrame) {
      pendingInnerFrame = true;
      window.requestAnimationFrame(applyInnerOpen);
    }
  }

  applyInnerOpen();

  // Wheel & Touch pinning: part inner curtains smoothly before scrolling down
  window.addEventListener(
    'wheel',
    (e) => {
      if (document.body.classList.contains('scroll-locked')) return;
      if (e.deltaY > 0 && innerOpen < 1 && window.scrollY <= 4) {
        e.preventDefault();
        setInnerOpen(innerOpen + e.deltaY / 360);
      }
    },
    { passive: false }
  );

  let lastTouchY = null;
  window.addEventListener(
    'touchstart',
    (e) => {
      lastTouchY = e.touches[0] ? e.touches[0].clientY : null;
    },
    { passive: true }
  );

  window.addEventListener(
    'touchmove',
    (e) => {
      if (document.body.classList.contains('scroll-locked') || lastTouchY === null || !e.touches[0]) return;
      const currentY = e.touches[0].clientY;
      const deltaY = lastTouchY - currentY;
      lastTouchY = currentY;
      if (deltaY > 0 && innerOpen < 1 && window.scrollY <= 4) {
        e.preventDefault();
        setInnerOpen(innerOpen + deltaY / 320);
      }
    },
    { passive: false }
  );

  // Guard: use instant scroll reset so smooth scrolling never fights the pin
  window.addEventListener(
    'scroll',
    () => {
      if (!document.body.classList.contains('scroll-locked') && innerOpen < 1 && window.scrollY > 0) {
        const jumped = window.scrollY;
        window.scrollTo({ top: 0, behavior: 'instant' });
        setInnerOpen(innerOpen + jumped / 360);
      }
    },
    { passive: true }
  );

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

  function downloadICS({ uid, title, start, end, location, description, filename }) {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//InviteWalla//Wedding Invitation//EN',
      'CALSCALE:GREGORIAN',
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

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  const weddingCalBtn = document.getElementById('weddingCalendarBtn');
  if (weddingCalBtn && data && data.calendars && data.calendars.wedding) {
    weddingCalBtn.addEventListener('click', () => downloadICS(data.calendars.wedding));
  }

  const engagementCalBtn = document.getElementById('engagementCalendarBtn');
  if (engagementCalBtn && data && data.calendars && data.calendars.engagement) {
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
