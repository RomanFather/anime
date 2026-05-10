# Sakura Static — Anime Blog

A professional anime blog built with React + Vite.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Deploy to Vercel

```bash
# Push to GitHub first
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/YOUR_USERNAME/anime-blog.git
git push -u origin main
```

Then import the repo on [vercel.com](https://vercel.com) — it auto-detects Vite. Hit Deploy.

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
anime-blog/
├── public/
│   └── images/        # All anime-themed SVG images
├── src/
│   ├── App.jsx        # Main app with all components
│   ├── main.jsx       # React entry point
│   └── index.css      # Global styles + Google Fonts
├── index.html
├── package.json
└── vite.config.js
```

## Sections

- **Navbar** — Sticky with scroll-aware glass effect
- **Hero** — Full-screen cinematic with animated background
- **Ticker** — Live news marquee
- **Featured** — Asymmetric editorial grid
- **Reviews** — Score cards with verdict badges
- **Spotlight** — Director deep-dive feature
- **Top 5** — Interactive ranked list
- **Newsletter** — Email signup
- **Footer** — Clean minimal
