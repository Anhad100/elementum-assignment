# Elementum – React Landing Page

A responsive React implementation of the "Elementum" Figma design (assignment submission).

## Tech
- React 19 + Vite
- Plain CSS (per-component stylesheets), CSS variables for design tokens
- Fonts: Shantell Sans (display) + Satoshi (body) via Google Fonts / Fontshare CDN

## Sections
1. Sticky navbar with mobile hamburger menu
2. Hero with headline, decorative highlights, and avatar collage
3. Two alternating text/image feature rows
4. "What we can offer you" services list
5. Testimonials with scattered avatar decoration
6. Footer with newsletter signup + link columns

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview   # to test the production build locally
```

## Deploy to Vercel

1. Push this project to a GitHub repo
2. Go to https://vercel.com/new and import the repo
3. Framework preset: **Vite** (auto-detected)
4. Build command: `npm run build`, Output directory: `dist`
5. Deploy — Vercel will give you a live `.vercel.app` URL

Alternatively, from the CLI:

```bash
npm i -g vercel
vercel
```
