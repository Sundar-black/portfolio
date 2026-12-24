import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { PORTFOLIO } from '../data/portfolio';

interface ExperienceSceneProps {
  isMobile: boolean;
  prefersReducedMotion: boolean;
}

function createCounterTexture(value: string, label: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 512, 320);
  grad.addColorStop(0, 'rgba(28, 11, 6, 0.96)');
  grad.addColorStop(1, 'rgba(18, 7, 4, 0.96)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 320);

  ctx.strokeStyle = accent;
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 492, 300);

  ctx.fillStyle = accent;
  ctx.font = '800 112px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(value, 256, 165);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 30px monospace';
  ctx.fillText(label.toUpperCase(), 256, 238);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function ExperienceScene({ isMobile, prefersReducedMotion }: ExperienceSceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  const textures = useMemo(() => {
    const accents = ['#FF6B00', '#FFB800', '#FF2E00'];
    return PORTFOLIO.experience.counters.map((c, i) =>
      createCounterTexture(c.value, c.label, accents[i % accents.length])
    );
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current || prefersReducedMotion) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, i) => {
      child.position.y = Math.sin(t * 1.2 + i * 1.4) * 0.14 + (i - 1) * -0.05;
      child.rotation.y = Math.sin(t * 0.6 + i) * 0.12 - 0.18;
    });
  });

  const posX = isMobile ? 0 : 1.75;
  const scale = isMobile ? 0.65 : 0.95;

  return (
    <group position={[posX, -28, 0]} scale={scale}>
      <group ref={groupRef}>
        {PORTFOLIO.experience.counters.map((c, idx) => {
          const offsetY = (1 - idx) * 1.35;
          const offsetX = idx === 1 ? 0.35 : -0.15;
          const offsetZ = idx === 1 ? 0.35 : 0;
          return (
            <group key={c.label} position={[offsetX, offsetY, offsetZ]}>
              <RoundedBox args={[2.25, 1.35, 0.14]} radius={0.1} smoothness={3}>
                <meshStandardMaterial
                  color="#0b1020"
                  metalness={0.7}
                  roughness={0.25}
                />
              </RoundedBox>
              <mesh position={[0, 0, 0.075]}>
                <planeGeometry args={[2.12, 1.24]} />
                <meshBasicMaterial map={textures[idx]} toneMapped={false} />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}
