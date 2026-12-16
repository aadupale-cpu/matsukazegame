# Tech Stack

- **Runtime:** Vanilla ES modules, HTML5 Canvas 2D API (no WebGL)
- **Build:** Vite 5 (ESM, code-splitting for lazy-loaded effects)
- **Graphics:** Custom Canvas 2D renderer with offscreen canvases for texture atlases
- **Assets:** Procedural generation only (Perlin noise for washi, signed distance fields for hex edges)
- **Animation:** requestAnimationFrame + Web Animations API for UI transitions
- **Audio:** Existing Web Audio API synth (unchanged)
- **Deployment:** GitHub Pages + APK via Capacitor (existing workflow)
