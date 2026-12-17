# Shape: 2026-12-17-last-push-published-a-changelog-

## Original Request
last push published a changelog.md file into github. i want the game and the files updated redo gh push

## Clarified Goal
Update CHANGELOG.md with a new release entry and push to GitHub to trigger GitHub Pages redeployment via existing workflow.

## Constraints & Notes
GitHub Actions workflow (.github/workflows/deploy.yml) handles build and deploy on push to main. No local build needed. Ensure working tree is clean before commit.
