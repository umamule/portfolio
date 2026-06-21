# Uma Mule — Portfolio

A creative, animated single-page portfolio built with **React + Vite + Framer Motion**.

## ✨ Features
- Animated gradient background with floating blobs + grain texture
- Custom magnetic cursor
- Typewriter role animation in the hero
- Scroll-reveal animations on every section + scroll progress bar
- Glassmorphism cards, animated photo ring, floating tech chips
- Fully responsive (mobile menu, reduced-motion support)

## 🖼️ Add your photo (important)
Save your photo as:
```
public/profile.jpg
```
(Until you do, an animated initials placeholder shows instead.)

## 🚀 Run locally
```bash
npm install
npm run dev      # open the printed localhost URL
```

## 📦 Build for production
```bash
npm run build    # outputs the /dist folder
npm run preview  # preview the production build
```

## 🌐 Deploy for free (pick one)

### Option A — Netlify (drag & drop, easiest)
1. Run `npm run build`
2. Go to https://app.netlify.com/drop
3. Drag the **`dist`** folder onto the page → you get a free `*.netlify.app` URL instantly.

### Option B — Vercel
1. Push this folder to a GitHub repo.
2. Import it at https://vercel.com/new → it auto-detects Vite → Deploy.

### Option C — GitHub Pages
1. Push to GitHub.
2. `npm run build`, then publish the `dist` folder (e.g. with the `gh-pages` package or Pages → "Deploy from branch").

## ✏️ Edit your content
All text (skills, experience, projects, contact) lives in **`src/data.js`**.
