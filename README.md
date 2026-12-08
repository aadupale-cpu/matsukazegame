# MATSUKAZE 🍵

A Kyoto Matcha Washi Paper tactical hexagonal board game built with **HTML5 Canvas + Vite**, designed to run **100% offline** on modern PCs and phones.

## Features
- **100% Offline & Zero External Dependencies:** Works locally or on GitHub Pages without external CDNs.
- **1P vs AI** (Novice, Tactician, Master) & **2P Pass & Play** on the same device.
- **Guided 6-Step Interactive Tutorial** with an immediate **Skip Tutorial (Seasoned Player)** option.
- **Full Tactical Mechanics:** 29-node hexagonal lattice, Standoff clashes, chain disconnections, 6-axis **Wind Ripple** pushes, **Zen Bell** turn-away, **Waterwheel** 60° twists, Special-to-Basic return, and automatic 5-Special refill.
- **Smooth Animations & Kyoto Audio:** Breathing matcha/vermilion auras, live animated push & twist previews, and synthesized pentatonic koto/woodblock Web Audio SFX.

## Run Locally
```bash
npm install
npm run dev
```

## Build & Publish to GitHub Pages
```bash
npm run build
```
A pre-compiled `dist/` folder and a ready-to-use `.github/workflows/deploy.yml` workflow are included. Push this repo to GitHub and enable **Settings → Pages → Source: GitHub Actions** to publish automatically.

## Inspiration & Credits
Heavily inspired by the nostalgia of playing the classic 2012 hexagonal strategy game by **Hyperfiction** and **Dominique Breton** (unfortunately no longer supported or built for modern devices). See [`CREDITS.md`](./CREDITS.md) for full attribution.
