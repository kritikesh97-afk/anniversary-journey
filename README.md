# Our Anniversary Journey 💌

An 8-chapter interactive anniversary web app — glassmorphic sunset aesthetic, Framer Motion transitions, click-to-burst particles, an ambient audio widget, a hold-to-pause memory carousel, a "limit break" romance ledger, a magic mirror, a secret garden scavenger hunt, a wishing-skies terminal, and a final envelope letter with a reset loop.

## 1. First run

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## 2. Personalize it (do this first)

Everything text-based lives in **one file**: `src/data/anniversaryData.js`.

- `NAMES` — your name, your partner's name, the anniversary label
- `loaderMessages`, `welcomeContent` — Chapter 1 copy
- `portraitTraits` — Chapter 2's five trait cards
- `carouselSlides` — Chapter 3's 10 memory cards
- `ledgerMetrics` — Chapter 4's relationship stats (can exceed 100 for the overflow badge)
- `mirrorContent` — Chapter 5's prompt + secret reveal
- `gardenSecrets` — Chapter 6's 4 hidden Hindi couplets
- `wishesContent` — Chapter 7's terminal copy
- `envelopeLetter` — Chapter 8's 3-page letter

Swap in your own photos by adding image URLs to any of these objects and rendering an `<img>` where you'd like — the current build keeps everything text/emoji-driven so it works with zero assets.

## 3. Add your photos (Chapter 8's gallery)

The final envelope page opens into a photo gallery instead of an instant reset. Drop your images into `public/memories/` named `1.jpg` through `6.jpg` (or edit `memoryGallery.photos` in `src/data/anniversaryData.js` to point at whatever filenames/captions you like — you can add more than 6 too). Until a photo exists, that slot shows a placeholder card so nothing looks broken. The "Relive Our Story From The Beginning" reset button now lives at the bottom of the gallery modal.

## 4. Add music (optional)

Drop an `.mp3` into `public/` (e.g. `public/ambient-theme.mp3`) and point `audioTrack.src` in `anniversaryData.js` at it (e.g. `/ambient-theme.mp3`). The floating top-right widget will play/pause it.

## 5. Build & deploy

```bash
npm run build
```

This outputs a static site to `dist/`. Given your past projects were deployed on Netlify/Vercel, either works:

- **Netlify**: drag the `dist/` folder into Netlify's deploy dashboard, or connect the repo and set build command `npm run build`, publish directory `dist`.
- **Vercel**: `vercel --prod` from this folder, or import the repo (framework preset: Vite).

## 6. Project structure

```
src/
  context/AppContext.jsx       # chapter, audio, and milestone state
  data/anniversaryData.js      # all editable content
  components/
    AmbientAudio.jsx
    ChapterWrapper.jsx
    ParticleCanvas.jsx
    MemoryGallery.jsx
    Chapters/
      Ch1_Loader.jsx  Ch2_Portrait.jsx  Ch3_Carousel.jsx  Ch4_Ledger.jsx
      Ch5_Mirror.jsx  Ch6_Garden.jsx    Ch7_Wishes.jsx    Ch8_Envelope.jsx
  App.jsx
  main.jsx
```

Built and verified with `npm run build` — no errors, no unused-code warnings.
