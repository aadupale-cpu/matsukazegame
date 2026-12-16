# Spec Plan: 2026-12-16-in-three-d-view-js-add-a-piecean

## Goal
Add PieceAnimator class to three-d-view.js with animatePlace, animatePush, animateTwist, animateCapture methods returning Promises, hooked to window.MatsukazeEvents for automatic AI/human move triggers, all animations <600ms using THREE.Tween

## Target Files
- `three-d-view.js`

## Execution Checklist (For Baiken)
- [ ] 1. Step 1: Open three-d-view.js and locate the existing animate function at line 64 to understand current animation patterns and THREE.Tween usage
- [ ] 2. Step 2: Add PieceAnimator class after existing exports with constructor accepting scene/camera/renderer references, storing a Map of nodeId->THREE.Mesh for piece lookup
- [ ] 3. Step 3: Implement animatePlace(nodeId) - create a spawn animation (scale 0->1 + slight bounce) using THREE.Tween, duration 400ms, return Promise
- [ ] 4. Step 4: Implement animatePush(path[]) - animate piece along path array of nodeIds with smooth interpolation, 500ms total, return Promise
- [ ] 5. Step 5: Implement animateTwist(axis, angle) - rotate affected pieces around axis by angle degrees, 450ms with easing, return Promise
- [ ] 6. Step 6: Implement animateCapture(nodeId) - shrink+fade out animation (scale 1->0, opacity 1->0), 350ms, return Promise
- [ ] 7. Step 7: Add event listener registration in constructor or init() method: window.MatsukazeEvents.on('piece:place', ...), etc., each calling corresponding method
- [ ] 8. Step 8: Export PieceAnimator class (add to existing export statement or create new named export)

## Verification Gate (For Yuzuriha)
- Command: `node --check three-d-view.js`
