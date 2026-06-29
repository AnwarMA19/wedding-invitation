# 💍 Wedding Invitation Website
## Abdul Muthalief & Ashika | 05 July 2026

A premium cinematic Islamic wedding invitation website with luxury animations, scratch card date reveal, live countdown, and elegant faceless couple illustrations.

---

## 🚀 Quick Start

1. Extract the ZIP file
2. Open `index.html` in any modern browser
3. That's it — no build step, no server required!

---

## ✏️ How to Customize

### Edit Names, Date, Venue & All Details

Open `config.js` and update the values:

```javascript
const WEDDING_CONFIG = {
  groom: {
    name: "Abdul Muthalief",   // ← Change groom's full name
    initial: "M"               // ← Change monogram initial
  },
  bride: {
    name: "Ashika",            // ← Change bride's full name
    initial: "A"               // ← Change monogram initial
  },
  wedding: {
    dayName: "Sunday",
    date: "05 July 2026",
    time: "11:00 AM",
    isoDateTime: "2026-07-05T11:00:00",  // ← Used for countdown
  },
  venue: {
    name: "PAS Mahal",
    city: "Karaikal",
    googleMapsUrl: "https://share.google/..."   // ← Your Maps link
  },
  invitationMessage: `Your custom message here...`
};
```

### Change Photos

Replace the files in `assets/images/`:
- `gallery-1.jpg` through `gallery-6.jpg` — Your wedding photos
- Keep the same filenames, or update the paths in `config.js` under `gallery`

Recommended image size: **800×600px** or larger at 3:4 or 4:3 ratio.

### Change Venue

In `config.js`:
```javascript
venue: {
  name: "Your Venue Name",
  city: "Your City",
  fullAddress: "Full address here",
  googleMapsUrl: "https://your-maps-link"
}
```

### Change Theme Colors

```javascript
colors: {
  gold: "#D4AF37",      // Primary gold
  goldLight: "#F0D060",
  ivory: "#FFFDF7",     // Background
  charcoal: "#2C2C2C"   // Text color
}
```

### Change Invitation Message

Edit the `invitationMessage` field in `config.js`.

### Change Quran Verse

Edit the `quranVerse` object in `config.js`:
```javascript
quranVerse: {
  arabic: "Arabic text here",
  translation: "English translation",
  reference: "Qur'an X:XX"
}
```

---

## 🌐 Deployment

### GitHub Pages

1. Create a new GitHub repository
2. Upload all project files to the repo
3. Go to **Settings → Pages**
4. Set source to `main` branch, root `/`
5. Your site will be live at `https://yourusername.github.io/repo-name`

### Netlify (Recommended — Free)

1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the entire project folder onto the Netlify dashboard
3. Your site goes live instantly with a free URL
4. Optional: connect a custom domain

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project folder
3. Follow the prompts
4. Or drag-and-drop at [vercel.com/new](https://vercel.com/new)

### Simple Hosting

Upload all files to any web host (cPanel File Manager, FTP, etc.)
Ensure `index.html` is in the root directory.

---

## 📁 Project Structure

```
Wedding-Invitation/
├── index.html          Main HTML file
├── style.css           All styles & animations
├── script.js           JavaScript interactions
├── config.js           ⭐ Edit this to customize
├── sw.js               Service worker (offline)
└── assets/
    ├── images/
    │   ├── gallery-1.jpg to gallery-6.jpg  (Replace with your photos)
    │   └── og-image.jpg                    (Social media preview)
    ├── favicon/
    │   ├── favicon.svg
    │   ├── favicon-32.png
    │   ├── apple-touch-icon.png
    │   └── manifest.json
    └── monogram.svg    Wedding monogram
```

---

## ✨ Features

- **Hero screen** with Islamic geometric pattern & gold particles
- **Animated M & A monogram** with spinning rings & gold shimmer
- **Tap to open** cinematic transition
- **Bismillah** in Arabic & English
- **Couple names** with animated entrance
- **Quranic verse** (30:21) in Arabic & English
- **Real scratch card** — finger/mouse scratch to reveal date
- **Flower petal burst** after scratch reveal
- **Live countdown** to wedding date (days, hours, minutes, seconds)
- **Faceless couple illustrations** (modest, Islamic, no facial features)
- **Gallery** with 6 images, lazy loading, lightbox viewer
- **Venue card** with Google Maps link
- **Closing Du'a** in Arabic & English
- **Scroll reveal** animations throughout
- **Gold particles** floating in hero
- **Parallax** on hero scroll
- **Mobile-first** design (iOS & Android optimized)
- **Offline support** via Service Worker
- **PWA** manifest for add-to-home-screen
- **SEO** Open Graph & Twitter Card meta tags
- **Accessibility** — ARIA labels, keyboard navigation, reduced motion

---

## 🎨 Fonts Used (Google Fonts — Free)

- **Cinzel** — Display, titles, monogram
- **Cormorant Garamond** — Body, verses, Arabic
- **Poppins** — UI labels, buttons, captions
- **Playfair Display** — Accent text, italic quotes

---

## 🛠️ Browser Support

Works on all modern browsers:
- Chrome / Chrome Android ✓
- Safari / Safari iOS ✓
- Firefox ✓
- Edge ✓

Minimum: Chrome 80+, Safari 14+, Firefox 75+

---

## 📱 Tested On

- iPhone (Safari)
- Android (Chrome)
- iPad (Safari)
- Desktop (Chrome, Firefox, Safari, Edge)

---

## 📝 License

See `LICENSE.txt` for details.

---

*With love and barakah — May Allah bless this union. Ameen.*
