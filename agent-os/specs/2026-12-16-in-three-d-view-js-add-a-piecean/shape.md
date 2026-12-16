# Shape: 2026-12-16-in-three-d-view-js-add-a-piecean

## Original Request
In three-d-view.js, add a PieceAnimator class with methods: animatePlace(nodeId), animatePush(path[]), animateTwist(axis, angle), animateCapture(nodeId). Each returns a Promise that resolves when the animation completes. Hook into the existing game event bus (window.MatsukazeEvents) so AI and human moves trigger these automatically. Keep all animations < 600ms and use THREE.Tween for easing.

## Clarified Goal
Add PieceAnimator class to three-d-view.js with animatePlace, animatePush, animateTwist, animateCapture methods returning Promises, hooked to window.MatsukazeEvents for automatic AI/human move triggers, all animations <600ms using THREE.Tween

## Constraints & Notes
Ensure THREE.Tween is imported (likely from 'three/examples/jsm/libs/tween.module.js' or similar). The existing animate() function at L64 may already use THREE.Tween - follow that pattern. Keep all durations under 600ms as specified. The event bus window.MatsukazeEvents should already exist - just subscribe to it. No need to modify three-setup.js unless PieceAnimator needs references from there.
