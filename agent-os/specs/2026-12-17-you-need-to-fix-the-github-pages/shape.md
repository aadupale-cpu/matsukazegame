# Shape: 2026-12-17-you-need-to-fix-the-github-pages

## Original Request
You need to fix the GitHub Pages deployment trigger and ensure all local files are properly committed and pushed to the repository (`aadupale-cpu/matsukazegame`, branch `main`).

Follow these instructions strictly in order:

### 1. Prevent GitHub Actions & Pages Releases on Markdown-Only Changes
- Locate the GitHub Actions workflow file(s) in `.github/workflows/` (including the "Deploy MATSUKAZE to GitHub Pages" workflow).
- Update the `on.push` (and `on.pull_request` if present) trigger to ignore markdown files so commits that only modify `.md` files never trigger a build or GitHub Pages deployment:
  ```yaml
  on:
    push:
      branches:
        - main
      paths-ignore:
        - '*.md'
        - '**/*.md'
---

### Why this works
* **`paths-ignore` with `'*.md'` and `'**/*.md'`**: GitHub Actions will automatically skip the workflow whenever *every* file in a push is a Markdown file (like your `chore: update changelog...` commit). If a commit changes code *and* a `.md` file together, it will still deploy normally.
* **Safe full-repo sync**: Telling the agent to inspect `.gitignore` and `git status` before running `git add -A` ensures all your actual game/source files get committed and pushed without accidentally uploading `node_modules` or secret keys.

## Clarified Goal
Update GitHub Actions workflow to ignore markdown-only changes, preventing unnecessary builds/deployments when only .md files are modified

## Constraints & Notes
The deploy.yml workflow is the 'Deploy MATSUKAZE to GitHub Pages' workflow. Need to ensure both push and pull_request triggers have paths-ignore for markdown files. The release-apk.yml should not be modified as it's for APK releases.
