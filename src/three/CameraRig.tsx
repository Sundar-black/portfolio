import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SCENES } from '../data/portfolio';
import { scrollState } from '../state/scrollStore';

interface CameraRigProps {
  prefersReducedMotion: boolean;
  isMobile: boolean;
}

export function CameraRig({ prefersReducedMotion, isMobile }: CameraRigProps) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0, isMobile ? 7.2 : 5.8));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    const p = scrollState.progress;

    // Interpolate Y smoothly across scenes
    let y = 0;
    for (let i = 0; i < SCENES.length - 1; i++) {
      const curr = SCENES[i];
      const next = SCENES[i + 1];
      if (p >= curr.scrollStart && p <= next.scrollStart) {
        const localT = (p - curr.scrollStart) / (next.scrollStart - curr.scrollStart);
        y = THREE.MathUtils.lerp(curr.y, next.y, localT);
        break;
      }
      if (p > SCENES[SCENES.length - 1].scrollStart) {
        y = SCENES[SCENES.length - 1].y;
      }
    }

    const baseZ = isMobile ? 7.4 : 5.8;
    // Slight sinusoidal dive offset so the camera feels like travelling through a 3D tree
    const swayX = prefersReducedMotion ? 0 : Math.sin(p * Math.PI * 4) * 0.45;
    const mouseX = prefersReducedMotion ? 0 : scrollState.mouseX * 0.45;
    const mouseY = prefersReducedMotion ? 0 : scrollState.mouseY * 0.3;

    targetPos.current.set(swayX + mouseX, y + mouseY * 0.5, baseZ);
    targetLook.current.set(swayX * 0.35, y - 0.15, 0);

    const damp = 1 - Math.exp(-6 * delta);
    camera.position.lerp(targetPos.current, damp);
    currentLook.current.lerp(targetLook.current, damp);
    camera.lookAt(currentLook.current);
  });

  return null;
}
