# Spec Plan: 2026-12-17-push-everything-to-gh

## Goal
Push all local commits and tags to the GitHub remote so GitHub Pages deploy and APK release workflows trigger.

## Target Files
- (Identify exact target file from repo tree)

## Execution Checklist (For Baiken)
- [ ] 1. Step 1: Run `git status` to confirm working tree is clean
- [ ] 2. Step 2: Run `git push origin main --tags` to push commits and tags to GitHub

## Verification Gate (For Yuzuriha)
- Command: `git ls-remote --heads origin main | grep -q 'main$' && echo 'Remote main up to date'`

## Active Standards
- standards/accessibility.md
- standards/components.md
- standards/typescript.md
