/**
 * invitation-data.js — Raghav & Devika (Sample Portfolio)
 * ─────────────────────────────────────────────────────────────
 * Showcase sample for InviteWalla's 3D embroidered wool-felt
 * Hindu Royal Wedding theme (Maroon, Sandstone-Ivory, Marigold
 * & Antique Gold). Uses dummy data.
 */

const weddingData = {

  /* ── Meta & SEO ──────────────────────────────────────────── */
  meta: {
    title: "Raghav & Devika — Sample Royal Wedding Invitation | InviteWalla",
    description: "Explore Raghav & Devika's sample digital wedding invitation — a 3D embroidered wool-felt Hindu royal wedding showcase by InviteWalla.",
    url: "https://invitewalla.com/invite/wedding/raghav-devika/",
    ogImage: "https://invitewalla.com/images/banner.jpeg",
    robots: "index, follow",
  },

  /* ── Couple ──────────────────────────────────────────────── */
  monogram: "R&D",
  monogramSpaced: "R & D",
  groom: {
    name: "Raghav",
    relation: "Son of Smt. Meera and Sh. Rajesh Sharma",
  },
  bride: {
    name: "Devika",
    relation: "D/o Smt. Anjali Kapoor & Sh. Vikram Kapoor",
  },

  /* ── Wedding Dates ───────────────────────────────────────── */
  weddingDate: {
    display: "14 – 15 November 2027",
    primaryDisplay: "15 November 2027",
    city: "Jaipur",
    footerCode: "15 · 11 · 2027",
    countdownLabel: "Counting Down to Sehra Bandi",
    countdownIso: "2027-11-15T18:00:00+05:30", // 6:00 PM IST
  },

  /* ── Blessings & Family Intro ────────────────────────────── */
  blessings: {
    eyebrow: "With the blessings of grandparents",
    names: "Smt. Savitri Sharma & Late Sh. Harish Sharma",
    inviteLine: "We invite you to the Wedding Ceremony of",
    connector: "with",
  },

  /* ── Venue ───────────────────────────────────────────────── */
  venue: {
    eyebrow: "The Venue",
    name: "The Heritage Courtyard",
    city: "Jaipur",
    region: "Rajasthan, India",
    mapsUrl: "https://maps.google.com/?q=Jaipur,+Rajasthan,+India",
    note: "Join us across two joyful days of tradition, music, and celebration in the Pink City.",
  },

  /* ── Day-by-Day Itinerary ────────────────────────────────── */
  days: [
    {
      id: "day1",
      label: "Day One",
      date: "Sunday · 14 November 2027",
      calendarKey: "engagement",
      calendarLabel: "Save Day 1",
      events: [
        {
          icon: "rings",
          tone: "ivory",
          time: "7:00 PM onwards",
          title: "Engagement & Sagan Ceremony",
          subtitle: "Ring exchange, blessings & celebratory evening",
        },
      ],
    },
    {
      id: "day2",
      label: "Day Two",
      date: "Monday · 15 November 2027",
      calendarKey: "wedding",
      calendarLabel: "Save Wedding Day",
      events: [
        {
          icon: "haldi",
          tone: "daylight",
          time: "11:00 AM onwards",
          title: "Haldi & Mehendi",
          subtitle: "Turmeric blessings, marigold hues & henna",
        },
        {
          icon: "sehra",
          tone: "dusk",
          time: "6:00 PM onwards",
          title: "Sehra Bandi",
          subtitle: "The groom's ceremonial turban & pearl sehra",
        },
        {
          icon: "baraat",
          tone: "twilight",
          time: "7:30 PM",
          title: "Reception of Baraat",
          subtitle: "Dhol beats & the grand royal welcome",
        },
        {
          icon: "vidaai",
          tone: "starlight",
          time: "Under the stars",
          title: "Vidaai",
          subtitle: "A heartfelt farewell beneath the night sky",
        },
      ],
    },
  ],

  /* ── Compliments Arch (Section 5) ────────────────────────── */
  arch: {
    eyebrow: "With Best Compliments",
    body: "Join us with your blessings and warm wishes as Raghav and Devika begin their new journey together.",
    signature: "Sharma Family",
  },

  /* ── Closing Compliments ─────────────────────────────────── */
  closing: {
    eyebrow: "With Best Compliments",
    family: "Sharma Family",
    tagline: "Sample portfolio design crafted by InviteWalla — fully customizable for your wedding.",
  },

  /* ── Calendar Files (.ics — UTC converted from IST +05:30) ─ */
  calendars: {
    engagement: {
      uid: "raghav-devika-sample-engagement-20271114@invitewalla.com",
      title: "Raghav & Devika — Engagement & Sagan Ceremony",
      start: "20271114T133000Z", // 7:00 PM IST
      end: "20271114T173000Z",   // 11:00 PM IST
      location: "The Heritage Courtyard, Jaipur, Rajasthan, India",
      description: "Engagement & Sagan Ceremony on Sunday, 14 November 2027 from 7:00 PM onwards.",
      filename: "raghav-devika-engagement-sagan.ics",
    },
    wedding: {
      uid: "raghav-devika-sample-wedding-20271115@invitewalla.com",
      title: "Raghav & Devika — Wedding Ceremony",
      start: "20271115T123000Z", // 6:00 PM IST
      end: "20271115T183000Z",   // 12:00 AM IST
      location: "The Heritage Courtyard, Jaipur, Rajasthan, India",
      description: "Haldi & Mehendi at 11:00 AM, Sehra Bandi at 6:00 PM onwards, Reception of Baraat at 7:30 PM, Vidaai under the stars.",
      filename: "raghav-devika-wedding.ics",
    },
  },

  /* ── 3D Wool-Felt Assets ─────────────────────────────────── */
  assets: {
    haveli: "assets/haveli.jpg",
    toran: "assets/marigold-toran.jpg",
    kalash: "assets/mangal-kalash.jpg",
    floralArch: "assets/floral-arch.jpg",
  },
};
