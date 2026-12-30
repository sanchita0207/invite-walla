/**
 * invitation-data.js — Adhar & Vanshika
 * ─────────────────────────────────────────────────────────────
 * All couple- and event-specific content lives here, matching
 * the convention used in /invite/wedding/mitali-karan/.
 * The HTML/CSS/JS presentation layer reads from `weddingData`
 * so content updates never require editing markup or scripts.
 */

const weddingData = {

  /* ── Meta & SEO ──────────────────────────────────────────── */
  meta: {
    title: "Adhar & Vanshika — 9 February 2027 | InviteWalla",
    description: "With the blessings of grandparents Smt. Harsh Grover and Late Sh. Narendra Grover, we invite you to the Wedding Ceremony of Adhar and Vanshika at Mantra The Sterling, Haridwar.",
    url: "https://invitewalla.com/invite/wedding/adhar-vanshika/",
    ogImage: "https://invitewalla.com/images/banner.jpeg",
    robots: "noindex, nofollow",
  },

  /* ── Couple ──────────────────────────────────────────────── */
  monogram: "A&V",
  monogramSpaced: "A & V",
  groom: {
    name: "Adhar",
    relation: "Son of Smt. Beenu and Sh. Manvendra Grover",
  },
  bride: {
    name: "Vanshika",
    relation: "D/o Smt. Poonam Monga & Sh. Mahendra Monga",
  },

  /* ── Wedding date ────────────────────────────────────────── */
  weddingDate: {
    display: "9 February 2027",
    weekdayDisplay: "Tuesday, 9 February 2027",
    footerCode: "09 · 02 · 2027",
    dateRange: "8 – 9 February 2027",
    countdownIso: "2027-02-09T18:00:00+05:30", // Sehra Bandi — 6:00 PM IST
  },

  /* ── Blessings & Welcome ─────────────────────────────────── */
  blessings: {
    heading: "With the Blessings\nof Grandparents",
    names: "Smt. Harsh Grover & Late Sh. Narendra Grover",
    inviteLine: "We invite you to the Wedding Ceremony of",
  },

  /* ── Primary Venue ───────────────────────────────────────── */
  venue: {
    name: "Mantra The Sterling",
    city: "HARIDWAR",
    fullAddress: "Mantra The Sterling, Haridwar",
    country: "India",
    mapsUrl: "https://www.google.com/maps/place/Sterling+Mantra+Haridwar/@29.9183931,78.0645212,19z/data=!4m10!3m9!1s0x39094936c7f2f7bd:0xa91c51bc42c07ec4!5m3!1s2027-04-01!4m1!1i2!8m2!3d29.9183931!4d78.0651649!16s%2Fg%2F11h10zq1hx",
  },

  /* ── Pre-Wedding Celebrations (Section 5) ────────────────── */
  celebrations: {
    heading: "Celebrations",
    items: [
      {
        title: "Engagement & Sagan Ceremony",
        date: "8 February 2027",
        time: "7:00 PM onwards",
      },
      {
        title: "Haldi & Mehendi",
        date: "9 February 2027",
        time: "11:00 AM onwards",
      },
    ],
  },

  /* ── Wedding Ceremony Card (Section 4) ───────────────────── */
  ceremony: {
    heading: "The Wedding\nCeremony",
    eyebrow: "WHERE WE CELEBRATE",
    schedule: [
      { label: "Sehra Bandi", time: "6:00 PM onwards" },
      { label: "Reception of Baraat", time: "7:30 PM" },
      { label: "Vidaai", time: "Under the stars" },
    ],
  },

  /* ── Floral Arch Message (Section 6) ─────────────────────── */
  arch: {
    heading: "With Best\nCompliments",
    body: "Join us with your blessings and warm wishes as Adhar and Vanshika begin their new journey together.",
    signature: "Grover Family",
  },

  /* ── Scroll-Driven Timeline (Section 7) ──────────────────── */
  timeline: [
    {
      icon: "iconRings",
      time: "8 Feb · 7:00 PM",
      desc: "ENGAGEMENT & SAGAN CEREMONY",
    },
    {
      icon: "iconHaldiMehendi",
      time: "9 Feb · 11:00 AM",
      desc: "HALDI & MEHENDI",
    },
    {
      icon: "iconSehraBandi",
      time: "9 Feb · 6:00 PM",
      desc: "SEHRA BANDI",
    },
    {
      icon: "iconBaraat",
      time: "9 Feb · 7:30 PM",
      desc: "RECEPTION OF BARAAT",
    },
    {
      icon: "iconVidaai",
      time: "Under the stars",
      desc: "VIDAAI",
    },
  ],
  timelineFootnote: "All celebrations will be held at Mantra The Sterling, Haridwar.",

  /* ── Closing / Venue Section (Section 8) ─────────────────── */
  closing: {
    heading: "The Venue",
    eyebrow: "WITH BEST COMPLIMENTS",
    note: "Your presence and blessings mean the world to us as we celebrate this joyous union.",
    complimentsHeading: "With Best Compliments",
    complimentsName: "Grover Family",
  },

  /* ── Calendar Downloads (.ics, UTC times converted from IST +05:30) ── */
  calendars: {
    wedding: {
      uid: "adhar-vanshika-wedding-20270209@invitewalla.com",
      title: "Adhar & Vanshika — Wedding Ceremony",
      start: "20270209T123000Z", // 6:00 PM IST
      end: "20270209T183000Z",   // 12:00 AM IST
      location: "Mantra The Sterling, Haridwar, India",
      description: "Sehra Bandi at 6:00 PM onwards, Reception of Baraat at 7:30 PM, followed by Vidaai under the stars.",
      filename: "adhar-vanshika-wedding.ics",
      icsFile: "adhar-vanshika-wedding.ics",
    },
    engagement: {
      uid: "adhar-vanshika-engagement-sagan-20270208@invitewalla.com",
      title: "Adhar & Vanshika — Engagement & Sagan Ceremony",
      start: "20270208T133000Z", // 7:00 PM IST
      end: "20270208T173000Z",   // 11:00 PM IST
      location: "Mantra The Sterling, Haridwar, India",
      description: "Engagement & Sagan Ceremony on 8 February 2027 from 7:00 PM onwards, followed by Haldi & Mehendi on 9 February at 11:00 AM.",
      filename: "adhar-vanshika-engagement-sagan.ics",
      icsFile: "adhar-vanshika-engagement-sagan.ics",
    },
  },

  /* ── Assets ──────────────────────────────────────────────── */
  assets: {
    chateau: "assets/chateau.png",
    wisteriaTop: "assets/wisteria-top.png",
    swans: "assets/swans.png",
    beadedRibbon: "assets/beaded-ribbon.png",
    archedGarland: "assets/arched-garland.png",
    pearlBorder: "assets/pearl-border.png",
    ceremonyGarland: "assets/ceremony-garland.png",
    hangingVines: "assets/hanging-vines.png",
    guests: "assets/guests.png",
    floralArch: "assets/floral-arch.png",
    recoveryVilla: "assets/recovery-villa.png",
  },
};
