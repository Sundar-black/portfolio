import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { scrollState } from '../state/scrollStore';

interface HeroPortraitProps {
  particleCount: number;
  prefersReducedMotion: boolean;
  isMobile: boolean;
}

/** Soft feathered edge alphaMask so the portrait blends into the fire portal without touching the face */
function createPortraitVignetteMask(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, 512, 512);

  // Inner solid white oval/rounded-rect keeping face & upper body 100% crisp
  const grad = ctx.createRadialGradient(256, 240, 145, 256, 256, 252);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.72, '#ffffff');
  grad.addColorStop(0.92, '#777777');
  grad.addColorStop(1, '#000000');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

function PortraitGLB({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  const { scene } = useGLTF('/me.glb');
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const p = scrollState.progress;
    const fade = 1 - THREE.MathUtils.smoothstep(p, 0.015, 0.09);
    groupRef.current.visible = fade > 0.02;
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(0.75, 1, fade));

    if (!prefersReducedMotion) {
      const targetRotY = scrollState.mouseX * 0.35;
      const targetRotX = -scrollState.mouseY * 0.2;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        1 - Math.exp(-5 * delta)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        1 - Math.exp(-5 * delta)
      );
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      <primitive object={scene} scale={1.8} />
    </group>
  );
}

function PortraitImage({
  prefersReducedMotion,
  isMobile,
}: {
  prefersReducedMotion: boolean;
  isMobile: boolean;
}) {
  const texture = useTexture('/me.png');
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  const alphaMask = useMemo(() => createPortraitVignetteMask(), []);

  const groupRef = useRef<THREE.Group>(null);
  const rimRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const hudRef = useRef<THREE.Group>(null);
  const planeMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const aspect = useMemo(() => {
    const img = texture.image as HTMLImageElement | undefined;
    if (img && img.width && img.height) return img.width / img.height;
    return 1219 / 1536;
  }, [texture]);

  const height = isMobile ? 2.85 : 3.4;
  const width = height * aspect;
  const portalRadius = isMobile ? 1.52 : 1.82;

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return;
    const p = scrollState.progress;
    const t = clock.getElapsedTime();

    // Dissolve portrait between 1.5% and 9.5% scroll
    const fade = 1 - THREE.MathUtils.smoothstep(p, 0.015, 0.095);
    groupRef.current.visible = fade > 0.01;

    if (planeMatRef.current) {
      planeMatRef.current.opacity = fade;
    }

    const floatY = prefersReducedMotion ? 0 : Math.sin(t * 1.35) * 0.06;
    groupRef.current.position.y = floatY - p * 3.5;

    if (!prefersReducedMotion) {
      const targetRotY = scrollState.mouseX * 0.24;
      const targetRotX = -scrollState.mouseY * 0.15;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        1 - Math.exp(-6 * delta)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        1 - Math.exp(-6 * delta)
      );
    }

    if (rimRef.current) {
      rimRef.current.position.x = -scrollState.mouseX * 0.16;
      rimRef.current.position.y = -scrollState.mouseY * 0.16;
      const pulse = 1 + Math.sin(t * 2.2) * 0.04;
      rimRef.current.scale.setScalar(pulse);
    }

    if (!prefersReducedMotion) {
      if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.28;
      if (ring2Ref.current) {
        ring2Ref.current.rotation.z = -t * 0.22;
        ring2Ref.current.rotation.x = Math.sin(t * 0.5) * 0.28 + 0.35;
      }
      if (ring3Ref.current) {
        ring3Ref.current.rotation.z = t * 0.16;
        ring3Ref.current.rotation.y = Math.cos(t * 0.4) * 0.28 - 0.35;
      }
      if (hudRef.current) {
        hudRef.current.position.x = scrollState.mouseX * 0.12;
        hudRef.current.position.y = scrollState.mouseY * 0.1;
      }
    }
  });

  const bx = width * 0.46;
  const by = height * 0.44;

  return (
    <group ref={groupRef} position={[0, 0.05, 0.2]}>
      {/* Blazing Fire Aura behind portrait */}
      <mesh ref={rimRef} position={[0, 0, -0.35]}>
        <circleGeometry args={[portalRadius * 1.18, 48]} />
        <meshBasicMaterial
          color="#FF6B00"
          transparent
          opacity={0.28 * (1 - Math.min(1, scrollState.progress * 10))}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Secondary Crimson Core Glow */}
      <mesh position={[0.08, -0.06, -0.45]}>
        <circleGeometry args={[portalRadius * 1.35, 48]} />
        <meshBasicMaterial
          color="#FF2E00"
          transparent
          opacity={0.16}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Counter-rotating 3D Fire Portal Rings */}
      <mesh ref={ring1Ref} position={[0, 0, -0.18]}>
        <torusGeometry args={[portalRadius, 0.022, 12, 72]} />
        <meshBasicMaterial color="#FFB800" transparent opacity={0.7} />
      </mesh>
      <mesh ref={ring2Ref} position={[0, 0, -0.25]}>
        <torusGeometry args={[portalRadius * 1.12, 0.014, 12, 72, Math.PI * 1.4]} />
        <meshBasicMaterial color="#FF6B00" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring3Ref} position={[0, 0, -0.3]}>
        <torusGeometry args={[portalRadius * 1.24, 0.012, 12, 72, Math.PI * 1.1]} />
        <meshBasicMaterial color="#FF2E00" transparent opacity={0.45} />
      </mesh>

      {/* Crisp unmodified portrait plane with soft edge feathering */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial
          ref={planeMatRef}
          map={texture}
          alphaMap={alphaMask}
          transparent
          toneMapped={false}
        />
      </mesh>

      {/* Foreground 3D HUD corner brackets for multi-layer parallax */}
      <group ref={hudRef} position={[0, 0, 0.22]}>
        {[
          [-bx, by, 1, -1],
          [bx, by, -1, -1],
          [-bx, -by, 1, 1],
          [bx, -by, -1, 1],
        ].map(([x, y, sx, sy], idx) => (
          <group key={idx} position={[x, y, 0]}>
            <mesh position={[sx * 0.12, 0, 0]}>
              <boxGeometry args={[0.24, 0.022, 0.01]} />
              <meshBasicMaterial color="#FFB800" transparent opacity={0.85} />
            </mesh>
            <mesh position={[0, sy * 0.12, 0]}>
              <boxGeometry args={[0.022, 0.24, 0.01]} />
              <meshBasicMaterial color="#FF6B00" transparent opacity={0.85} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/**
 * Rising ember particles around the portrait that burst on first scroll
 * and morph downward into the 3D phone at Scene 2 (y = -14).
 */
function PortraitToPhoneParticles({
  count,
  prefersReducedMotion,
}: {
  count: number;
  prefersReducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { startPos, endPos, colors, seeds } = useMemo(() => {
    const s = new Float32Array(count * 3);
    const e = new Float32Array(count * 3);
    const c = new Float32Array(count * 3);
    const sd = new Float32Array(count);

    const moltenOrange = new THREE.Color('#FF6B00');
    const blazeAmber = new THREE.Color('#FFB800');
    const crimson = new THREE.Color('#FF2E00');
    const whiteHot = new THREE.Color('#FFF3D6');

    for (let i = 0; i < count; i++) {
      // Ring + aura distribution around the hero portal at y = 0
      const ang = Math.random() * Math.PI * 2;
      const rad = 1.25 + Math.random() * 1.45;
      s[i * 3] = Math.cos(ang) * rad;
      s[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
      s[i * 3 + 2] = Math.sin(ang) * 0.7;

      // Phone silhouette distribution at Scene 2 (y = -14, x = -1.65)
      const phoneW = 1.65;
      const phoneH = 3.3;
      const phoneD = 0.18;
      const edgeBias = Math.random();
      let tx: number;
      let ty: number;
      let tz: number;

      if (edgeBias < 0.45) {
        const side = Math.floor(Math.random() * 4);
        if (side === 0) {
          tx = -phoneW / 2;
          ty = (Math.random() - 0.5) * phoneH;
        } else if (side === 1) {
          tx = phoneW / 2;
          ty = (Math.random() - 0.5) * phoneH;
        } else if (side === 2) {
          tx = (Math.random() - 0.5) * phoneW;
          ty = phoneH / 2;
        } else {
          tx = (Math.random() - 0.5) * phoneW;
          ty = -phoneH / 2;
        }
        tz = (Math.random() - 0.5) * phoneD;
      } else {
        tx = (Math.random() - 0.5) * phoneW;
        ty = (Math.random() - 0.5) * phoneH;
        tz = (Math.random() > 0.5 ? 1 : -1) * (phoneD / 2);
      }

      e[i * 3] = tx - 1.65;
      e[i * 3 + 1] = ty - 14;
      e[i * 3 + 2] = tz;

      const mix = Math.random();
      const col =
        mix < 0.45
          ? moltenOrange
          : mix < 0.78
          ? blazeAmber
          : mix < 0.92
          ? crimson
          : whiteHot;
      c[i * 3] = col.r;
      c[i * 3 + 1] = col.g;
      c[i * 3 + 2] = col.b;

      sd[i] = Math.random() * Math.PI * 2;
    }

    return { startPos: s, endPos: e, colors: c, seeds: sd };
  }, [count]);

  const currentPos = useMemo(() => new Float32Array(startPos), [startPos]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const p = scrollState.progress;
    const t = clock.getElapsedTime();

    const morphT = THREE.MathUtils.smoothstep(p, 0.01, 0.115);
    const swirl = Math.sin(morphT * Math.PI);

    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const sx = startPos[i3];
      // Subtle rising ember drift at rest
      const driftY = prefersReducedMotion
        ? 0
        : (((startPos[i3 + 1] + t * 0.45 + seeds[i]) % 3.8 + 3.8) % 3.8) - 1.9;
      const sy = THREE.MathUtils.lerp(driftY, startPos[i3 + 1], morphT);
      const sz = startPos[i3 + 2];

      const ex = endPos[i3];
      const ey = endPos[i3 + 1];
      const ez = endPos[i3 + 2];

      const angle = seeds[i] + t * 0.75;
      const burst = prefersReducedMotion ? 0 : swirl * 1.45;

      arr[i3] = THREE.MathUtils.lerp(sx, ex, morphT) + Math.cos(angle) * burst;
      arr[i3 + 1] = THREE.MathUtils.lerp(sy, ey, morphT) + Math.sin(angle * 0.7) * (burst * 0.35);
      arr[i3 + 2] = THREE.MathUtils.lerp(sz, ez, morphT) + Math.sin(angle) * burst;
    }

    posAttr.needsUpdate = true;
    const mat = pointsRef.current.material as THREE.PointsMaterial;
    mat.opacity = p < 0.13 ? 0.9 * (1 - THREE.MathUtils.smoothstep(p, 0.1, 0.13)) : 0;
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={currentPos}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

export function HeroPortrait({
  particleCount,
  prefersReducedMotion,
  isMobile,
}: HeroPortraitProps) {
  const [hasGlb, setHasGlb] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch('/me.glb', { method: 'HEAD' })
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        if (!cancelled && res.ok && !ct.includes('text/html')) {
          setHasGlb(true);
        }
      })
      .catch(() => {
        // Ignore; fallback to me.png
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <group>
      <Suspense fallback={null}>
        {hasGlb ? (
          <PortraitGLB prefersReducedMotion={prefersReducedMotion} />
        ) : (
          <PortraitImage
            prefersReducedMotion={prefersReducedMotion}
            isMobile={isMobile}
          />
        )}
      </Suspense>

      <PortraitToPhoneParticles
        count={particleCount}
        prefersReducedMotion={prefersReducedMotion}
      />
    </group>
  );
}
