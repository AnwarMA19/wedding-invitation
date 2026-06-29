/**
 * Wedding Invitation Configuration
 * Edit this file to customize all wedding details
 */

const WEDDING_CONFIG = {
  // ─── Couple Details ──────────────────────────────────────────────────────
  groom: {
    name: "Abdul Muthalief",
    nameShort: "Abdul",
    initial: "M"
  },
  bride: {
    name: "Ashika",
    nameShort: "Ashika",
    initial: "A"
  },

  // ─── Monogram ────────────────────────────────────────────────────────────
  monogram: {
    text: "M & A",
    style: "ornate" // ornate | minimal | classic
  },

  // ─── Wedding Date & Time ─────────────────────────────────────────────────
  wedding: {
    dayName: "Sunday",
    date: "05 July 2026",
    time: "11:00 AM",
    // ISO format for countdown (local time)
    isoDateTime: "2026-07-05T11:00:00",
    timezone: "Asia/Kolkata"
  },

  // ─── Venue ────────────────────────────────────────────────────────────────
  venue: {
    name: "PAS Mahal",
    city: "Karaikal",
    fullAddress: "PAS Mahal, Karaikal, Tamil Nadu, India",
    googleMapsUrl: "https://share.google/o4yZO5fHzhT0lcml2"
  },

  // ─── Invitation Message ──────────────────────────────────────────────────
  invitationMessage: `With hearts full of gratitude to Allah (SWT), we joyfully invite you to witness and celebrate the blessed union of our beloved Abdul Muthalief and Ashika. Your presence, prayers, and blessings will make this sacred occasion truly complete. We humbly request you to join us and share in our happiness as we begin this new journey together, inshallah.`,

  // ─── Quran Verse ─────────────────────────────────────────────────────────
  quranVerse: {
    arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا",
    translation: "And among His signs is that He created for you spouses from among yourselves so that you may find tranquility in them, and He placed between you affection and mercy.",
    reference: "Qur'an 30:21"
  },

  // ─── Closing Dua ─────────────────────────────────────────────────────────
  dua: "May Allah bless this marriage with love, mercy, barakah and happiness. Ameen.",

  // ─── Theme Colors ────────────────────────────────────────────────────────
  colors: {
    gold: "#D4AF37",
    goldLight: "#F0D060",
    goldDark: "#A8891E",
    ivory: "#FFFDF7",
    white: "#FFFFFF",
    charcoal: "#2C2C2C",
    charcoalLight: "#4A4A4A"
  },

  // ─── Gallery Images ──────────────────────────────────────────────────────
  // Replace src with your actual image paths
  gallery: [
    { src: "assets/images/gallery-1.jpg", alt: "Wedding decoration" },
    { src: "assets/images/gallery-2.jpg", alt: "Floral arrangement" },
    { src: "assets/images/gallery-3.jpg", alt: "Venue ambiance" },
    { src: "assets/images/gallery-4.jpg", alt: "Decorative detail" },
    { src: "assets/images/gallery-5.jpg", alt: "Elegant setup" },
    { src: "assets/images/gallery-6.jpg", alt: "Wedding details" }
  ],

  // ─── SEO & Social ────────────────────────────────────────────────────────
  seo: {
    title: "Abdul Muthalief & Ashika | Wedding Invitation",
    description: "We joyfully invite you to celebrate the Nikah ceremony of Abdul Muthalief and Ashika on 05 July 2026 at PAS Mahal, Karaikal.",
    ogImage: "assets/images/og-image.jpg",
    themeColor: "#D4AF37"
  }
};

// Make config available globally
window.WEDDING_CONFIG = WEDDING_CONFIG;
