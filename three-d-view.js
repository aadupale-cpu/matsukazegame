// PieceAnimator class for animating piece movements on the 3D board
class PieceAnimator {
  constructor(scene, camera, renderer, pieceMeshes) {
    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;
    this.pieceMeshes = pieceMeshes || new Map();
    this.tweens = new Map();

    // Hook into the game event bus
    if (window.MatsukazeEvents) {
      window.MatsukazeEvents.on('piece:place', (nodeId) => this.animatePlace(nodeId));
      window.MatsukazeEvents.on('piece:push', (path) => this.animatePush(path));
      window.MatsukazeEvents.on('piece:twist', (axis, angle) => this.animateTwist(axis, angle));
      window.MatsukazeEvents.on('piece:capture', (nodeId) => this.animateCapture(nodeId));
    }
  }

  animatePlace(nodeId) {
    return new Promise((resolve) => {
      const mesh = this.pieceMeshes.get(nodeId);
      if (!mesh) { resolve(); return; }

      mesh.visible = true;
      mesh.scale.set(0, 0, 0);

      const tween = new THREE.Tween(mesh.scale)
        .to({ x: 1, y: 1, z: 1 }, 400)
        .easing(THREE.Easing.ElasticOut)
        .start();

      this.tweens.set(nodeId, tween);

      tween.onComplete(() => {
        this.tweens.delete(nodeId);
        resolve();
      });
    });
  }

  animatePush(path) {
    return new Promise((resolve) => {
      if (path.length === 0) { resolve(); return; }

      const startMesh = this.pieceMeshes.get(path[0]);
      if (!startMesh) { resolve(); return; }

      // Get positions for all nodes in the path (skip first, it's the starting position)
      const positions = path.slice(1).map(nodeId => {
        const mesh = this.pieceMeshes.get(nodeId);
        return mesh ? mesh.position.clone() : null;
      }).filter(p => p !== null);

      if (positions.length === 0) { resolve(); return; }

      // Animate along the path using smooth interpolation
      const totalDuration = 500;
      const tween = new THREE.Tween({ progress: 0 })
        .to({ progress: 1 }, totalDuration)
        .easing(THREE.Easing.CubicOut)
        .onUpdate(({ progress }) => {
          const eased = THREE.MathUtils.smoothstep(0, 1, progress);
          const idx = eased * (positions.length - 1);
          const lower = Math.floor(idx);
          const upper = Math.min(lower + 1, positions.length - 1);
          const lerp = idx - lower;

          const startPos = positions[lower];
          const endPos = positions[upper];
          startMesh.position.lerpVectors(startPos, endPos, lerp);
        })
        .onComplete(() => {
          startMesh.position.copy(positions[positions.length - 1]);
          resolve();
        })
        .start();

      this.tweens.set('push', tween);
    });
  }

  animateTwist(axis, angle) {
    return new Promise((resolve) => {
      const rotationRad = THREE.MathUtils.degToRad(angle);
      const duration = 450;

      const tween = new THREE.Tween({ progress: 0 })
        .to({ progress: 1 }, duration)
        .easing(THREE.Easing.QuartOut)
        .onUpdate(({ progress }) => {
          const angle = rotationRad * progress;
          this.pieceMeshes.forEach(mesh => {
            const quat = new THREE.Quaternion();
            quat.setFromAxisAngle(axis, angle);
            mesh.quaternion.multiply(quat);
          });
        })
        .onComplete(() => {
          this.pieceMeshes.forEach(mesh => {
            mesh.quaternion.normalize();
          });
          resolve();
        })
        .start();

      this.tweens.set('twist', tween);
    });
  }

  animateCapture(nodeId) {
    return new Promise((resolve) => {
      const mesh = this.pieceMeshes.get(nodeId);
      if (!mesh) { resolve(); return; }

      // Scale down
      const scaleTween = new THREE.Tween(mesh.scale)
        .to({ x: 0, y: 0, z: 0 }, 350)
        .easing(THREE.Easing.CubicIn)
        .start();

      // Fade out - tween material opacity
      const material = mesh.material;
      if (material) {
        const opacityTween = new THREE.Tween(material)
          .to({ opacity: 0 }, 350)
          .easing(THREE.Easing.CubicIn)
          .start();

        this.tweens.set(nodeId, { scaleTween, opacityTween });

        opacityTween.onComplete(() => {
          mesh.visible = false;
          resolve();
        });
      } else {
        scaleTween.onComplete(() => {
          mesh.visible = false;
          resolve();
        });
      }

      scaleTween.onComplete(() => {
        mesh.visible = false;
        this.tweens.delete(nodeId);
        resolve();
      });
    });
  }
}

// Export the PieceAnimator class
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PieceAnimator };
} else {
  window.PieceAnimator = PieceAnimator;
}
