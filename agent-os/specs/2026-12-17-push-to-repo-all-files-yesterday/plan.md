# Spec Plan: 2026-12-17-push-to-repo-all-files-yesterday

## Goal
Fix GitHub Pages deployment workflow and push all pending changes to repository

## Target Files
- `.github/workflows/deploy.yml`
- `vite.config.js`
- `package.json`

## Execution Checklist (For Baiken)
- [ ] 1. Step 1: Read .github/workflows/deploy.yml to diagnose deployment failure
- [ ] 2. Step 2: Read vite.config.js and verify base path is set to '/matsukazegame/' for GitHub Pages
- [ ] 3. Step 3: Run 'npm run build' locally to verify build succeeds and output goes to 'dist' folder
- [ ] 4. Step 4: Fix deploy.yml to use correct artifact path (dist/) and enable GitHub Pages permissions
- [ ] 5. Step 5: Stage all changes, commit with descriptive message, push to origin main

## Verification Gate (For Yuzuriha)
- Command: `npm run build && echo 'Build successful'`

## Active Standards
- standards/accessibility.md
- standards/components.md
- standards/typescript.md
