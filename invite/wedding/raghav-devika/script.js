(function () {
  const data = typeof weddingData !== 'undefined' ? weddingData : null;
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && typeof text === 'string') el.textContent = text;
  };

  // =========================================================
  // 0. HYDRATE CONTENT FROM invitation-data.js (weddingData)
  // =========================================================
  if (data) {
    if (data.meta && data.meta.title) document.title = data.meta.title;

    setText('sealMonogram', data.monogram);
    setText('heroCityEyebrow', data.weddingDate && data.weddingDate.city);
    setText('heroGroom', data.groom && data.groom.name);
    setText('heroBride', data.bride && data.bride.name);
    setText('heroDateRange', data.weddingDate && data.weddingDate.display);

    if (data.assets) {
      const setImg = (id, src) => {
        const el = document.getElementById(id);
        if (el && src) el.src = src;
      };
      setImg('assetDoorToran', data.assets.toran);
      setImg('assetHeroToran', data.assets.toran);
      setImg('assetHeroHaveli', data.assets.haveli);
      setImg('assetKalash', data.assets.kalash);
      setImg('assetFloralArch', data.assets.floralArch);
      setImg('assetVenueToran', data.assets.toran);
      setImg('assetVenueHaveli', data.assets.haveli);
    }

    if (data.arch) {
      setText('archEyebrow', data.arch.eyebrow);
      setText('archBody', data.arch.body);
      setText('archSignature', data.arch.signature);
    }

    if (data.blessings) {
      setText('blessingsEyebrow', data.blessings.eyebrow);
      setText('grandparentsNames', data.blessings.names);
      setText('inviteLine', data.blessings.inviteLine);
      setText('familyConnector', data.blessings.connector);
    }

    setText('introGroomName', data.groom && data.groom.name);
    setText('introGroomRelation', data.groom && data.groom.relation);
    setText('introBrideName', data.bride && data.bride.name);
    setText('introBrideRelation', data.bride && data.bride.relation);
    setText('countdownLabel', data.weddingDate && data.weddingDate.countdownLabel);

    // Render Day 1 & Day 2 chronological itinerary cards
    const daysContainer = document.getElementById('daysContainer');
    if (daysContainer && Array.isArray(data.days)) {
      daysContainer.textContent = '';
      data.days.forEach((day) => {
        const block = document.createElement('div');
        block.className = `day-block day-block-${day.id} reveal-on-scroll`;

        const header = document.createElement('div');
        header.className = 'day-header';
        const label = document.createElement('p');
        label.className = 'day-label';
        label.textContent = day.label;
        const dateHeading = document.createElement('h2');
        dateHeading.className = 'day-date';
        dateHeading.textContent = day.date;
        header.append(label, dateHeading);

        const list = document.createElement('div');
        list.className = 'event-list';

        (day.events || []).forEach((ev) => {
          const card = document.createElement('article');
          card.className = `event-card event-card-${ev.tone || 'ivory'}`;

          const iconWrap = document.createElement('div');
          iconWrap.className = 'event-icon';
          if (typeof window.getRoyalSVG === 'function') {
            iconWrap.innerHTML = window.getRoyalSVG(ev.icon);
          }

          const info = document.createElement('div');
          const timeP = document.createElement('p');
          timeP.className = 'event-time';
          timeP.textContent = ev.time;
          const titleH3 = document.createElement('h3');
          titleH3.className = 'event-title';
          titleH3.textContent = ev.title;
          const subP = document.createElement('p');
          subP.className = 'event-subtitle';
          subP.textContent = ev.subtitle;
          info.append(timeP, titleH3, subP);

          card.append(iconWrap, info);
          list.appendChild(card);
        });

        block.append(header, list);

        if (day.calendarKey && data.calendars && data.calendars[day.calendarKey]) {
          const calBtn = document.createElement('button');
          calBtn.type = 'button';
          calBtn.className = 'outline-pill-btn';
          calBtn.innerHTML =
            '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
            '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>' +
            '<line x1="16" y1="2" x2="16" y2="6"></line>' +
            '<line x1="8" y1="2" x2="8" y2="6"></line>' +
            '<line x1="3" y1="10" x2="21" y2="10"></line>' +
            '</svg>';
          calBtn.appendChild(document.createTextNode(day.calendarLabel || 'Save to Calendar'));
          calBtn.addEventListener('click', () => downloadICS(data.calendars[day.calendarKey]));
          block.appendChild(calBtn);
        }

        daysContainer.appendChild(block);
      });
    }

    if (data.venue) {
      setText('venueEyebrow', data.venue.eyebrow);
      setText('venueName', data.venue.name);
      setText('venueCity', data.venue.city);
      setText('venueNote', data.venue.note);
      const mapEl = document.getElementById('venueMapsLink');
      if (mapEl && data.venue.mapsUrl) mapEl.href = data.venue.mapsUrl;
    }

    if (data.closing) {
      setText('closingEyebrow', data.closing.eyebrow);
      setText('closingFamily', data.closing.family);
      setText('closingTagline', data.closing.tagline);
    }

    setText('footerMonogram', data.monogramSpaced);
    setText('footerDateCode', data.weddingDate && data.weddingDate.footerCode);
  }

  // =========================================================
  // 1. SINGLE-ACT 3D JHAROKHA DOUBLE DOOR REVEAL
  // =========================================================
  const doorGate = document.getElementById('doorGate');
  const openDoorBtn = document.getElementById('openDoorBtn');
  const lockedContent = document.getElementById('lockedContent');

  function settleDoors() {
    document.documentElement.classList.remove('scroll-locked');
    document.body.classList.remove('scroll-locked');
    if (doorGate) doorGate.classList.add('is-settled');
    if (lockedContent) lockedContent.removeAttribute('inert');
  }

  function openDoors() {
    if (!doorGate || doorGate.classList.contains('doors-open')) return;
    doorGate.classList.add('doors-open');
    if (prefersReducedMotion) {
      settleDoors();
      return;
    }
    setTimeout(settleDoors, 2500);
  }

  if (openDoorBtn) {
    openDoorBtn.addEventListener('click', openDoors);
  }

  // =========================================================
  // 2. LIVE COUNTDOWN TIMER (IST +05:30)
  // =========================================================
  const countdownIso =
    (data && data.weddingDate && data.weddingDate.countdownIso) || '2027-11-15T18:00:00+05:30';
  const targetDate = new Date(countdownIso).getTime();
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMinutes = document.getElementById('cdMinutes');
  const cdSeconds = document.getElementById('cdSeconds');

  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

  function updateCountdown() {
    const diff = Math.max(0, targetDate - Date.now());
    if (cdDays) cdDays.textContent = pad(Math.floor(diff / 86400000));
    if (cdHours) cdHours.textContent = pad(Math.floor((diff / 3600000) % 24));
    if (cdMinutes) cdMinutes.textContent = pad(Math.floor((diff / 60000) % 60));
    if (cdSeconds) cdSeconds.textContent = pad(Math.floor((diff / 1000) % 60));
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // =========================================================
  // 3. INTERSECTION OBSERVER REVEALS
  // =========================================================
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  // =========================================================
  // 4. RFC 5545 COMPLIANT CALENDAR (.ICS) DOWNLOADS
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
    const ics = [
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

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  // =========================================================
  // 5. OPTIONAL AMBIENT CHIME (Raag Yaman-inspired soft notes)
  // =========================================================
  const audioToggle = document.getElementById('audioToggle');
  let audioCtx = null;
  let audioTimer = null;
  let isPlaying = false;
  let wasPlayingBeforeHide = false;

  const notes = [261.63, 293.66, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66];
  let noteIndex = 0;

  function playSoftNote() {
    if (!audioCtx || document.hidden) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(notes[noteIndex % notes.length], now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.032, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.0);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 2.1);
    noteIndex++;
  }

  function startAudio() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    if (audioTimer) clearInterval(audioTimer);
    isPlaying = true;
    if (audioToggle) {
      audioToggle.classList.add('is-playing');
      audioToggle.setAttribute('aria-pressed', 'true');
    }
    playSoftNote();
    audioTimer = setInterval(playSoftNote, 1100);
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
