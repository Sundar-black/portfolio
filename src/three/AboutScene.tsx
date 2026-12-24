import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { scrollState } from '../state/scrollStore';

interface AboutSceneProps {
  isMobile: boolean;
  prefersReducedMotion: boolean;
}

function createPhoneScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, 0, 1024);
  bg.addColorStop(0, '#140805');
  bg.addColorStop(1, '#220b06');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 1024);

  // Status bar
  ctx.fillStyle = '#FFB800';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('9:41', 36, 48);
  ctx.fillStyle = '#fdba74';
  ctx.fillText('5G  100%', 380, 48);

  // Flutter App Header
  ctx.fillStyle = 'rgba(255, 107, 0, 0.16)';
  ctx.beginPath();
  ctx.roundRect(28, 84, 456, 130, 24);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 184, 0, 0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#FFB800';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('Flutter Widget Tree', 54, 140);
  ctx.fillStyle = '#fed7aa';
  ctx.font = '20px monospace';
  ctx.fillText('Provider · BLoC · Firebase', 54, 182);

  // UI Widget cards
  const cards = [
    { title: 'Cross-Platform UI', sub: 'Android & iOS · 60fps', color: '#FF6B00' },
    { title: 'Clean Architecture', sub: 'Maintainable & Reusable', color: '#FFB800' },
    { title: 'Cloud Sync', sub: 'Firestore & REST APIs', color: '#FF2E00' },
  ];

  cards.forEach((c, idx) => {
    const y = 250 + idx * 175;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.beginPath();
    ctx.roundRect(28, y, 456, 145, 22);
    ctx.fill();
    ctx.strokeStyle = c.color;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.arc(72, y + 72, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText(c.title, 114, y + 66);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '20px sans-serif';
    ctx.fillText(c.sub, 114, y + 104);
  });

  // Bottom nav bar
  ctx.fillStyle = 'rgba(84, 197, 248, 0.12)';
  ctx.beginPath();
  ctx.roundRect(48, 880, 416, 84, 42);
  ctx.fill();
  ctx.strokeStyle = 'rgba(139, 92, 246, 0.45)';
  ctx.stroke();

  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i === 0 ? '#54C5F8' : '#64748b';
    ctx.beginPath();
    ctx.arc(118 + i * 92, 922, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function AboutScene({ isMobile, prefersReducedMotion }: AboutSceneProps) {
  const phoneRef = useRef<THREE.Group>(null);
  const screenTex = useMemo(() => createPhoneScreenTexture(), []);

  useFrame(({ clock }) => {
    if (!phoneRef.current) return;
    const t = clock.getElapsedTime();
    if (prefersReducedMotion) {
      phoneRef.current.rotation.y = 0.35;
      return;
    }
    phoneRef.current.rotation.y =
      Math.sin(t * 0.55) * 0.45 + 0.35 + scrollState.mouseX * 0.25;
    phoneRef.current.rotation.x = Math.cos(t * 0.45) * 0.08 - scrollState.mouseY * 0.15;
    phoneRef.current.position.y = Math.sin(t * 1.1) * 0.12;
  });

  const posX = isMobile ? 0 : -1.65;
  const scale = isMobile ? 0.8 : 1;

  return (
    <group position={[posX, -14, 0]} scale={scale}>
      <group ref={phoneRef}>
        {/* Phone chassis */}
        <RoundedBox args={[1.68, 3.38, 0.18]} radius={0.18} smoothness={4}>
          <meshStandardMaterial
            color="#111827"
            metalness={0.85}
            roughness={0.22}
          />
        </RoundedBox>

        {/* Glowing edge accent */}
        <RoundedBox args={[1.72, 3.42, 0.12]} radius={0.18} smoothness={4}>
          <meshBasicMaterial color="#FF6B00" transparent opacity={0.18} wireframe />
        </RoundedBox>

        {/* Screen */}
        <mesh position={[0, 0, 0.095]}>
          <planeGeometry args={[1.5, 3.16]} />
          <meshBasicMaterial map={screenTex} toneMapped={false} />
        </mesh>

        {/* Dynamic island notch */}
        <mesh position={[0, 1.44, 0.1]}>
          <capsuleGeometry args={[0.04, 0.24, 4, 8]} />
          <meshBasicMaterial color="#020617" />
        </mesh>

        {/* Back camera module */}
        <group position={[-0.42, 1.18, -0.1]}>
          <RoundedBox args={[0.52, 0.52, 0.04]} radius={0.08} smoothness={2}>
            <meshStandardMaterial color="#0b1120" metalness={0.9} roughness={0.2} />
          </RoundedBox>
          <mesh position={[-0.12, 0.12, -0.025]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.02, 16]} />
            <meshBasicMaterial color="#54C5F8" />
          </mesh>
          <mesh position={[0.12, -0.12, -0.025]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.02, 16]} />
            <meshBasicMaterial color="#8B5CF6" />
          </mesh>
        </group>
      </group>

      {/* Orbiting widget rings */}
      <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[2.25, 0.015, 12, 64]} />
        <meshBasicMaterial color="#FF6B00" transparent opacity={0.4} />
      </mesh>
      <mesh rotation={[Math.PI / 2.8, -0.3, 0.4]}>
        <torusGeometry args={[2.55, 0.012, 12, 64]} />
        <meshBasicMaterial color="#FFB800" transparent opacity={0.32} />
      </mesh>
    </group>
  );
}
