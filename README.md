# 🎁 Raksha Bandhan Surprise Website for Sister 💖

A handmade digital scrapbook and interactive surprise gift website created specifically for sisters on Raksha Bandhan.

---

## 🌟 Features

- **Digital Scrapbook Aesthetic**: Cream paper texture background, red checkered borders, polaroid frames, taped photo corners, handwritten fonts (`Caveat`, `Pacifico`, `Patrick Hand`), ribbon seals, and floating hearts.
- **Interactive Sequential Flow**:
  1. **Welcome Screen**: Cute loading sequence ("I made something special for you...").
  2. **Surprise Question**: "IMAGINE receiving this on Rakshabandhan 🥹❤️" with a **YES ❤️** button (confetti explosion) and a playful **NO 😏** button that dodges mouse/touch and shows a funny response ("HOW DARE YOU 😭") with a **TRY AGAIN** button.
  3. **3 Interactive Gift Boxes**:
     - 💌 **Gift 1 — Rakhi Greeting**: Taped polaroid photo greeting card with expandable handwritten message note.
     - 📸 **Gift 2 — Memories**: Interactive polaroid grid with tilt effects, tape stickers, and full-screen modal lightbox view.
     - 🏆 **Gift 3 — Sister Award**: Handmade "Best Sister Award" certificate with official seal and brother's signature.
  4. **You Are My...**: Trait bubbles floating and popping in around sister's attributes.
  5. **Emotional Letter**: Handwritten paper letter with floral corners and paragraph-by-paragraph reveal.
  6. **Final Surprise**: Emotional quote reveal ("If I could choose my sister again... I'd choose YOU. Every single time. ❤️") with continuous confetti storm.
- **Audio Experience**: Floating music toggle button with built-in Web Audio API fallback synthesizer (plays a gentle ambient chime melody if local audio is unavailable).
- **Mobile-First & Responsive**: Tailored for 360px–430px smartphone screens and desktop monitors.

---

## 🚀 Quick Start

1. Install dependencies:
```bash
npm install
```

2. Start dev server:
```bash
npm run dev
```

3. Open the URL shown in terminal (e.g. `http://localhost:5173`).

---

## ✍️ Customization Guide

All text, names, messages, memories, and photos can be edited in a single file:

📁 **`src/data/sisterData.js`**

### 1. Change Sister's & Brother's Names
Open `src/data/sisterData.js` and edit:
```js
sisterName: "Sister Name",  // Replace with your sister's name
brotherName: "Your Brother", // Replace with your name
```

### 2. Replace Sister's Photo
Place her picture in `public/images/sister.jpg` or edit `greeting.photo` in `src/data/sisterData.js`.

### 3. Replace Memory Photos
Place memory pictures in `public/images/`:
- `public/images/memory1.jpg`
- `public/images/memory2.jpg`
- `public/images/memory3.jpg`

You can add or modify memory entries in `sisterData.js`:
```js
memories: [
  {
    id: 1,
    image: "/images/memory1.jpg",
    caption: "Our childhood days ❤️",
    rotation: "-3deg"
  },
  ...
]
```

### 4. Edit the Emotional Letter
Edit `letter.body` in `src/data/sisterData.js`:
```js
letter: {
  heading: "A Letter For You ❤️",
  body: [
    "To my forever best friend...",
    "Your personalized message paragraph 1...",
    "Your personalized message paragraph 2..."
  ],
  signOff: "With lots of love,"
}
```

### 5. Add Background Music
Place your audio file at `public/music/background.mp3`. If no audio file is provided, the website automatically falls back to a gentle Web Audio API background chime synth!

---

## 📦 Build for Deployment

To build production bundle:
```bash
npm run build
```
The output files will be in the `dist/` directory, ready to deploy to Netlify, Vercel, or GitHub Pages.

---

Made with ❤️ for Raksha Bandhan.
