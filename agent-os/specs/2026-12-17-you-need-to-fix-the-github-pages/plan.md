# Spec Plan: 2026-12-17-you-need-to-fix-the-github-pages

## Goal
Update GitHub Actions workflow to ignore markdown-only changes, preventing unnecessary builds/deployments when only .md files are modified

## Target Files
- `.github/workflows/deploy.yml`

## Execution Checklist (For Baiken)
- [ ] 1. Step 1: Read .github/workflows/deploy.yml to see current trigger configuration
- [ ] 2. Step 2: Add paths-ignore patterns to on.push and on.pull_request (if present) to ignore *.md and **/*.md files

## Verification Gate (For Yuzuriha)
- Command: `cat .github/workflows/deploy.yml | grep -A 10 'on:'`

## Active Standards
- standards/accessibility.md
- standards/components.md
- standards/typescript.md
