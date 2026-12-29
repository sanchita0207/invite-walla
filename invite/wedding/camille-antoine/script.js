(function () {
  // =========================================================
  // 1. HERO CURTAIN GATE REVEAL & SCROLL UNLOCK
  // =========================================================
  const heroSection = document.getElementById('heroSection');
  const openCurtainBtn = document.getElementById('openCurtainBtn');

  function openCurtains() {
    if (!heroSection.classList.contains('curtains-open')) {
      heroSection.classList.add('curtains-open');
      // Unlock scrolling once the slow curtain reveal completes
      setTimeout(() => {
        document.documentElement.classList.remove('scroll-locked');
        document.body.classList.remove('scroll-locked');
      }, 2200);
    }
  }

  if (openCurtainBtn) {
    openCurtainBtn.addEventListener('click', openCurtains);
  }

  // =========================================================
  // 2. LIVE COUNTDOWN TIMER (June 12, 2027 at 5:00 PM CEST)
  // =========================================================
  const targetDate = new Date('2027-06-12T17:00:00+02:00').getTime();
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMinutes = document.getElementById('cdMinutes');
  const cdSeconds = document.getElementById('cdSeconds');

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, '0');
  }

  function updateCountdown() {
    const now = Date.now();
    const diff = Math.max(0, targetDate - now);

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
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.12 }
  );

  revealSections.forEach((sec) => revealObserver.observe(sec));

  // =========================================================
  // 4. SCROLL-DRIVEN TIMELINE PEARL & PARALLAX VINES
  // =========================================================
  const curtainStage = document.getElementById('curtainStage');
  const timelineWrapper = document.getElementById('timelineTrackWrapper');
  const timelineLine = document.getElementById('timelineLine');
  const timelinePearl = document.getElementById('timelinePearl');
  const timelineItems = document.querySelectorAll('.timeline-item');
  const parallaxEls = document.querySelectorAll('.parallax-sway');

  const innerLeftGroup = document.getElementById('innerLeftGroup');
  const innerRightGroup = document.getElementById('innerRightGroup');

  let ticking = false;
  let innerOpen = 0;

  // Render curved tie-back wool curtains + pearl trim for progress t (0 = closed, 1 = wide open)
  function renderTieBackCurtains(t) {
    if (!innerLeftGroup || !innerRightGroup) return;

    const lerp = (a, b) => a + (b - a) * t;
    // Key X coordinates for the left curtain (width 430, height 360)
    const xTop = lerp(215, 136);
    const xPinch = lerp(215, 34);
    const xBot = lerp(215, 84);
    const yTop = 36;
    const yPinch = 216;
    const yBot = 342;

    const buildSide = (isRight) => {
      const mx = (x) => (isRight ? 430 - x : x);
      const x0 = mx(0);
      const xt = mx(xTop);
      const xp = mx(xPinch);
      const xb = mx(xBot);

      // Smooth S-curve from top -> tie-back pinch -> flared bottom
      const d = `M ${x0},${yTop} L ${xt},${yTop} C ${xt},${yTop + 70} ${xp + (isRight ? -10 : 10)},${yPinch - 45} ${xp},${yPinch} C ${xp + (isRight ? -6 : 6)},${yPinch + 45} ${xb},${yBot - 40} ${xb},${yBot} L ${x0},${yBot} Z`;

      // Radial pleat fold lines from top through pinch to bottom
      let pleats = '';
      const numPleats = 7;
      for (let i = 1; i < numPleats; i++) {
        const frac = i / numPleats;
        const pxTop = mx(xTop * frac);
        const pxPinch = mx(xPinch * frac);
        const pxBot = mx(xBot * frac);
        const shade = i % 2 === 0 ? '#c3b1b7' : '#f7eff2';
        const op = i % 2 === 0 ? '0.55' : '0.45';
        pleats += `<path d="M ${pxTop},${yTop} Q ${pxPinch},${yPinch} ${pxBot},${yBot}" fill="none" stroke="${shade}" stroke-width="${lerp(9, 4.5).toFixed(1)}" opacity="${op}" />`;
      }

      // 3D Pearl beads along the curved inner edge (upper & lower) and bottom hem
      let pearls = '';
      const edgeSteps = 22;
      for (let i = 0; i <= edgeSteps; i++) {
        const s = i / edgeSteps;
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
        pearls += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.4" fill="url(#curtainPearl)" stroke="#b8a1a8" stroke-width="0.5"/>`;
      }
      const hemSteps = Math.max(4, Math.round(xBot / 12));
      for (let i = 1; i <= hemSteps; i++) {
        const u = i / hemSteps;
        const hx = mx(xBot * (1 - u));
        pearls += `<circle cx="${hx.toFixed(1)}" cy="${yBot}" r="3.2" fill="url(#curtainPearl)" stroke="#b8a1a8" stroke-width="0.5"/>`;
      }

      return `
        <path d="${d}" fill="url(#curtainBaseGrad)" stroke="#bba7ad" stroke-width="1"/>
        ${pleats}
        <path d="${d}" fill="none" filter="url(#curtainWool)"/>
        ${pearls}
      `;
    };

    innerLeftGroup.innerHTML = buildSide(false);
    innerRightGroup.innerHTML = buildSide(true);
  }

  function setInnerOpen(val) {
    innerOpen = Math.min(1, Math.max(0, val));
    if (curtainStage) {
      curtainStage.style.setProperty('--inner-open', innerOpen.toFixed(3));
    }
    renderTieBackCurtains(innerOpen);
  }

  // Initial closed state
  setInnerOpen(0);

  // Wheel & Touch pinning: open inner curtains before scrolling down, close them when scrolling back up at top
  window.addEventListener(
    'wheel',
    (e) => {
      if (document.body.classList.contains('scroll-locked')) return;
      if (e.deltaY > 0 && innerOpen < 1 && window.scrollY <= 4) {
        e.preventDefault();
        setInnerOpen(innerOpen + e.deltaY / 360);
      } else if (e.deltaY < 0 && innerOpen > 0 && window.scrollY <= 4) {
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
      } else if (deltaY < 0 && innerOpen > 0 && window.scrollY <= 4) {
        e.preventDefault();
        setInnerOpen(innerOpen + deltaY / 320);
      }
    },
    { passive: false }
  );

  // Guard: if scrollbar or keyboard jumps scrollY while innerOpen < 1, pin at 0 and advance innerOpen
  window.addEventListener(
    'scroll',
    () => {
      if (!document.body.classList.contains('scroll-locked') && innerOpen < 1 && window.scrollY > 0) {
        const jumped = window.scrollY;
        window.scrollTo(0, 0);
        setInnerOpen(innerOpen + jumped / 360);
      }
    },
    { passive: true }
  );

  function onScrollUpdate() {
    ticking = false;

    // Update Timeline Pearl position based on viewport center
    if (timelineWrapper && timelineLine && timelinePearl) {
      const rect = timelineWrapper.getBoundingClientRect();
      const viewportAnchor = window.innerHeight * 0.56;
      const rawProgress = (viewportAnchor - rect.top) / rect.height;
      const progress = Math.min(1, Math.max(0, rawProgress));

      const lineHeight = timelineLine.clientHeight;
      timelinePearl.style.top = `${progress * lineHeight}px`;

      // Activate timeline milestones as the pearl passes them
      timelineItems.forEach((item, index) => {
        const threshold = index / Math.max(1, timelineItems.length - 1);
        if (progress >= threshold - 0.08) {
          item.classList.add('is-active');
        } else {
          item.classList.remove('is-active');
        }
      });
    }

    // Subtle vertical parallax on hanging wisteria & vines
    parallaxEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const offset = (rect.top - window.innerHeight * 0.5) * 0.04;
      el.style.transform = `translateY(${offset.toFixed(1)}px)`;
    });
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
  // 5. CALENDAR (.ICS) DOWNLOAD BUTTONS
  // =========================================================
  function downloadICS({ title, start, end, location, description, filename }) {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Camille & Antoine Wedding//EN',
      'BEGIN:VEVENT',
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${title}`,
      `LOCATION:${location}`,
      `DESCRIPTION:${description}`,
      'END:VEVENT',
      'END:VCALENDAR'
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

  const ceremonyBtn = document.getElementById('ceremonyCalendarBtn');
  if (ceremonyBtn) {
    ceremonyBtn.addEventListener('click', () => {
      downloadICS({
        title: 'Camille & Antoine — Wedding Ceremony & Reception',
        start: '20270612T150000Z',
        end: '20270612T220000Z',
        location: 'Château de Belvent, Gevrey-Chambertin, Bourgogne, France',
        description: 'Ceremony in The Orangery at 5:00 PM, followed by Reception in The Wine Cellar at 7:00 PM.',
        filename: 'camille-antoine-wedding.ics'
      });
    });
  }

  const recoveryBtn = document.getElementById('recoveryCalendarBtn');
  if (recoveryBtn) {
    recoveryBtn.addEventListener('click', () => {
      downloadICS({
        title: 'Camille & Antoine — Recovery Day Brunch',
        start: '20270613T100000Z',
        end: '20270613T150000Z',
        location: 'Le Comptoir des Halles, 4 Rue Monge, Beaune, Bourgogne, France',
        description: 'Relaxed afternoon of food and wine on the Garden Terrace from 12:00 PM.',
        filename: 'camille-antoine-recovery-day.ics'
      });
    });
  }

  // =========================================================
  // 6. OPTIONAL GENTLE AMBIENT HARP ARPEGGIO (WEB AUDIO API)
  // =========================================================
  const audioToggle = document.getElementById('audioToggle');
  let audioCtx = null;
  let audioTimer = null;
  let isPlaying = false;

  const notes = [261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63]; // Cmaj7 arpeggio
  let noteIndex = 0;

  function playSoftNote() {
    if (!audioCtx) return;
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

  if (audioToggle) {
    audioToggle.addEventListener('click', () => {
      if (!isPlaying) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        if (!audioCtx) audioCtx = new AudioContextClass();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        isPlaying = true;
        audioToggle.classList.add('is-playing');
        playSoftNote();
        audioTimer = setInterval(playSoftNote, 950);
      } else {
        isPlaying = false;
        audioToggle.classList.remove('is-playing');
        clearInterval(audioTimer);
      }
    });
  }
})();
