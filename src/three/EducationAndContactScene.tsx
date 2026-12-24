import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { scrollState } from '../state/scrollStore';

interface SceneProps {
  isMobile: boolean;
  prefersReducedMotion: boolean;
  particleCount: number;
}

export function EducationAndContactScene({
  isMobile,
  prefersReducedMotion,
  particleCount,
}: SceneProps) {
  const eduGroupRef = useRef<THREE.Group>(null);
  const contactPortraitRef = useRef<THREE.Group>(null);
  const contactMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const texture = useTexture('/me.png');
  texture.colorSpace = THREE.SRGBColorSpace;

  const aspect = useMemo(() => {
    const img = texture.image as HTMLImageElement | undefined;
    if (img && img.width && img.height) return img.width / img.height;
    return 1219 / 1536;
  }, [texture]);

  const height = isMobile ? 2.35 : 2.85;
  const width = height * aspect;
  const contactX = isMobile ? 0 : -1.55;

  const count = Math.min(particleCount, isMobile ? 450 : 1200);
  const { scatteredPos, portraitPos, colors } = useMemo(() => {
    const s = new Float32Array(count * 3);
    const p = new Float32Array(count * 3);
    const c = new Float32Array(count * 3);
    const blue = new THREE.Color('#FF6B00');
    const violet = new THREE.Color('#FFB800');

    for (let i = 0; i < count; i++) {
      // Scattered ring above/around Contact
      const ang = Math.random() * Math.PI * 2;
      const rad = 2.2 + Math.random() * 2.5;
      s[i * 3] = Math.cos(ang) * rad + contactX;
      s[i * 3 + 1] = -126 + (Math.random() - 0.5) * 4.5 + 1.5;
      s[i * 3 + 2] = Math.sin(ang) * rad - 0.5;

      // Converged portrait frame
      p[i * 3] = contactX + (Math.random() - 0.5) * width;
      p[i * 3 + 1] = -126 + (Math.random() - 0.5) * height;
      p[i * 3 + 2] = (Math.random() - 0.5) * 0.25;

      const col = i % 2 === 0 ? blue : violet;
      c[i * 3] = col.r;
      c[i * 3 + 1] = col.g;
      c[i * 3 + 2] = col.b;
    }
    return { scatteredPos: s, portraitPos: p, colors: c };
  }, [count, contactX, width, height]);

  const currentPos = useMemo(() => new Float32Array(scatteredPos), [scatteredPos]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();

    // Education prism rotation
    if (eduGroupRef.current && !prefersReducedMotion) {
      eduGroupRef.current.rotation.y += delta * 0.35;
      eduGroupRef.current.position.y = -112 + Math.sin(t * 1.1) * 0.14;
    }

    // Contact particle reassembly (scroll 0.87 -> 0.96)
    const converge = THREE.MathUtils.smoothstep(scrollState.progress, 0.87, 0.96);

    if (particlesRef.current) {
      const attr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        arr[i3] = THREE.MathUtils.lerp(scatteredPos[i3], portraitPos[i3], converge);
        arr[i3 + 1] = THREE.MathUtils.lerp(scatteredPos[i3 + 1], portraitPos[i3 + 1], converge);
        arr[i3 + 2] = THREE.MathUtils.lerp(scatteredPos[i3 + 2], portraitPos[i3 + 2], converge);
      }
      attr.needsUpdate = true;
      const mat = particlesRef.current.material as THREE.PointsMaterial;
      mat.opacity = 0.75 * (1 - THREE.MathUtils.smoothstep(scrollState.progress, 0.95, 0.99));
    }

    if (contactPortraitRef.current && contactMatRef.current) {
      const reveal = THREE.MathUtils.smoothstep(scrollState.progress, 0.92, 0.97);
      contactPortraitRef.current.visible = reveal > 0.01;
      contactMatRef.current.opacity = reveal;
      if (!prefersReducedMotion) {
        contactPortraitRef.current.rotation.y = scrollState.mouseX * 0.18;
        contactPortraitRef.current.rotation.x = -scrollState.mouseY * 0.12;
      }
    }
  });

  return (
    <group>
      {/* SCENE 6: EDUCATION (y = -112) */}
      <group ref={eduGroupRef} position={[isMobile ? 0 : 1.55, -112, 0]} scale={isMobile ? 0.72 : 1}>
        <mesh>
          <octahedronGeometry args={[0.95, 0]} />
          <meshStandardMaterial
            color="#FF6B00"
            emissive="#FF2E00"
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[1.22, 1]} />
          <meshBasicMaterial color="#FFB800" wireframe transparent opacity={0.45} />
        </mesh>
        <mesh rotation={[Math.PI / 2.3, 0.25, 0]}>
          <torusGeometry args={[1.75, 0.018, 12, 64]} />
          <meshBasicMaterial color="#FF6B00" transparent opacity={0.5} />
        </mesh>
      </group>

      {/* SCENE 7: CONTACT (y = -126) */}
      <points ref={particlesRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={count} array={currentPos} itemSize={3} />
          <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          vertexColors
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      <group ref={contactPortraitRef} position={[contactX, -126, 0]}>
        <mesh position={[0, 0, -0.18]}>
          <planeGeometry args={[width + 0.32, height + 0.32]} />
          <meshBasicMaterial
            color="#FF6B00"
            transparent
            opacity={0.22}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        <mesh>
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial ref={contactMatRef} map={texture} transparent toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}
