import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface ProjectsSceneProps {
  isMobile: boolean;
  prefersReducedMotion: boolean;
}

/** a) PAYANAM: Miniature night city + car driving along a glowing route */
function PayanamWorld({ isMobile, prefersReducedMotion }: ProjectsSceneProps) {
  const carRef = useRef<THREE.Group>(null);

  const { routeCurve, routeGeo, buildings } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-2.1, -0.8, 1.1),
        new THREE.Vector3(-0.7, -0.8, -0.9),
        new THREE.Vector3(0.9, -0.8, -0.4),
        new THREE.Vector3(2.0, -0.8, 0.9),
        new THREE.Vector3(0.3, -0.8, 1.5),
      ],
      true
    );
    const geo = new THREE.TubeGeometry(curve, 96, 0.045, 8, true);

    const blds = [
      { pos: [-1.5, -0.25, -0.1], size: [0.45, 1.1, 0.45], col: '#FF6B00' },
      { pos: [-0.9, -0.05, 0.65], size: [0.4, 1.5, 0.4], col: '#FFB800' },
      { pos: [0.0, -0.15, -0.2], size: [0.55, 1.3, 0.55], col: '#FF2E00' },
      { pos: [0.8, 0.05, 0.45], size: [0.42, 1.7, 0.42], col: '#FF6B00' },
      { pos: [1.45, -0.3, -0.55], size: [0.48, 1.0, 0.48], col: '#FFB800' },
      { pos: [-0.2, -0.35, -1.2], size: [0.5, 0.9, 0.5], col: '#FF6B00' },
    ];
    return { routeCurve: curve, routeGeo: geo, buildings: blds };
  }, []);

  useFrame(({ clock }) => {
    if (!carRef.current) return;
    const t = prefersReducedMotion ? 0.2 : (clock.getElapsedTime() * 0.14) % 1;
    const pos = routeCurve.getPointAt(t);
    const tangent = routeCurve.getTangentAt(t);
    carRef.current.position.set(pos.x, pos.y + 0.11, pos.z);
    carRef.current.lookAt(pos.x + tangent.x, pos.y + 0.11, pos.z + tangent.z);
  });

  const posX = isMobile ? 0 : 1.4;
  const scale = isMobile ? 0.68 : 0.92;

  return (
    <group position={[posX, -56, 0]} scale={scale} rotation={[0.28, -0.35, 0]}>
      {/* City base platform */}
      <mesh position={[0, -0.88, 0]}>
        <cylinderGeometry args={[2.75, 2.85, 0.14, 48]} />
        <meshStandardMaterial color="#0b1120" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Night city buildings */}
      {buildings.map((b, i) => (
        <group key={i} position={b.pos as [number, number, number]}>
          <mesh>
            <boxGeometry args={b.size as [number, number, number]} />
            <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.35} />
          </mesh>
          <mesh position={[0, b.size[1] / 2 + 0.02, 0]}>
            <boxGeometry args={[b.size[0] * 0.85, 0.03, b.size[2] * 0.85]} />
            <meshBasicMaterial color={b.col} />
          </mesh>
        </group>
      ))}

      {/* Glowing GPS route */}
      <mesh geometry={routeGeo}>
        <meshBasicMaterial color="#FFB800" />
      </mesh>

      {/* 3D Car */}
      <group ref={carRef}>
        <RoundedBox args={[0.24, 0.12, 0.44]} radius={0.03} smoothness={2}>
          <meshStandardMaterial color="#FF6B00" emissive="#FF2E00" emissiveIntensity={0.45} />
        </RoundedBox>
        <RoundedBox position={[0, 0.09, -0.03]} args={[0.19, 0.09, 0.24]} radius={0.03} smoothness={2}>
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
        </RoundedBox>
        {/* Headlights */}
        <mesh position={[0.07, 0, 0.23]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh position={[-0.07, 0, 0.23]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>
    </group>
  );
}

/** b) BLACKAI: Dark pulsing AI orb with neural connections */
function BlackAiWorld({ isMobile, prefersReducedMotion }: ProjectsSceneProps) {
  const outerRef = useRef<THREE.Mesh>(null);
  const netRef = useRef<THREE.Group>(null);

  const { nodePositions, lineGeo } = useMemo(() => {
    const pts: [number, number, number][] = [];
    const lineVerts: number[] = [];
    const count = 18;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.65 + (i % 3) * 0.25;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.cos(phi);
      const z = r * Math.sin(phi) * Math.sin(theta);
      pts.push([x, y, z]);
      lineVerts.push(0, 0, 0, x, y, z);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
    return { nodePositions: pts, lineGeo: geo };
  }, []);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (outerRef.current && !prefersReducedMotion) {
      const pulse = 1 + Math.sin(t * 2.4) * 0.08;
      outerRef.current.scale.setScalar(pulse);
      outerRef.current.rotation.y += delta * 0.35;
    }
    if (netRef.current && !prefersReducedMotion) {
      netRef.current.rotation.y -= delta * 0.18;
      netRef.current.rotation.x = Math.sin(t * 0.4) * 0.15;
    }
  });

  const posX = isMobile ? 0 : -1.5;
  const scale = isMobile ? 0.72 : 0.95;

  return (
    <group position={[posX, -70, 0]} scale={scale}>
      {/* Dark AI core */}
      <mesh>
        <sphereGeometry args={[0.72, 32, 32]} />
        <meshStandardMaterial color="#09090f" metalness={0.95} roughness={0.15} />
      </mesh>
      {/* Pulsing wireframe shell */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[0.92, 2]} />
        <meshBasicMaterial color="#FF2E00" wireframe transparent opacity={0.6} />
      </mesh>
      {/* Neural network connections */}
      <group ref={netRef}>
        <lineSegments geometry={lineGeo}>
          <lineBasicMaterial color="#FFB800" transparent opacity={0.45} />
        </lineSegments>
        {nodePositions.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.065, 12, 12]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#FF6B00' : '#FFB800'} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** c) CHATVIQ: 3D chat bubbles flying between two phones */
function ChatviqWorld({ isMobile, prefersReducedMotion }: ProjectsSceneProps) {
  const bubblesRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!bubblesRef.current) return;
    const t = clock.getElapsedTime();
    bubblesRef.current.children.forEach((child, i) => {
      const phase = prefersReducedMotion ? i * 0.25 : (t * 0.55 + i * 0.25) % 1;
      const dir = i % 2 === 0 ? 1 : -1;
      const x = THREE.MathUtils.lerp(-1.25 * dir, 1.25 * dir, phase);
      const y = Math.sin(phase * Math.PI) * 0.85 + (i - 1.5) * 0.22;
      const z = Math.cos(phase * Math.PI) * 0.25;
      child.position.set(x, y, z);
      const s = Math.sin(phase * Math.PI) * 0.9 + 0.3;
      child.scale.setScalar(s);
    });
  });

  const posX = isMobile ? 0 : 1.45;
  const scale = isMobile ? 0.7 : 0.95;

  return (
    <group position={[posX, -84, 0]} scale={scale}>
      {/* Left Phone */}
      <group position={[-1.55, 0, 0]} rotation={[0, 0.45, 0]}>
        <RoundedBox args={[0.95, 1.9, 0.12]} radius={0.1} smoothness={3}>
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.25} />
        </RoundedBox>
        <mesh position={[0, 0, 0.065]}>
          <planeGeometry args={[0.82, 1.72]} />
          <meshBasicMaterial color="#0c1930" />
        </mesh>
      </group>

      {/* Right Phone */}
      <group position={[1.55, 0, 0]} rotation={[0, -0.45, 0]}>
        <RoundedBox args={[0.95, 1.9, 0.12]} radius={0.1} smoothness={3}>
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.25} />
        </RoundedBox>
        <mesh position={[0, 0, 0.065]}>
          <planeGeometry args={[0.82, 1.72]} />
          <meshBasicMaterial color="#181230" />
        </mesh>
      </group>

      {/* Flying 3D Chat Bubbles */}
      <group ref={bubblesRef}>
        {[0, 1, 2, 3].map((i) => (
          <RoundedBox key={i} args={[0.42, 0.22, 0.12]} radius={0.06} smoothness={2}>
            <meshBasicMaterial color={i % 2 === 0 ? '#FF6B00' : '#FFB800'} />
          </RoundedBox>
        ))}
      </group>
    </group>
  );
}

/** d) EMR APPLICATION: 3D heartbeat line and floating record cards */
function EmrWorld({ isMobile, prefersReducedMotion }: ProjectsSceneProps) {
  const pulseDotRef = useRef<THREE.Mesh>(null);
  const cardsRef = useRef<THREE.Group>(null);

  const { ecgCurve, ecgGeo } = useMemo(() => {
    const pts = [
      new THREE.Vector3(-2.4, 0, 0),
      new THREE.Vector3(-1.4, 0, 0),
      new THREE.Vector3(-1.05, 0.25, 0),
      new THREE.Vector3(-0.85, -0.2, 0),
      new THREE.Vector3(-0.55, 1.25, 0),
      new THREE.Vector3(-0.3, -0.85, 0),
      new THREE.Vector3(-0.05, 0.35, 0),
      new THREE.Vector3(0.35, 0, 0),
      new THREE.Vector3(1.1, 0, 0),
      new THREE.Vector3(1.4, 0.9, 0),
      new THREE.Vector3(1.65, -0.65, 0),
      new THREE.Vector3(1.9, 0.2, 0),
      new THREE.Vector3(2.4, 0, 0),
    ];
    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.12);
    const geo = new THREE.TubeGeometry(curve, 120, 0.035, 8, false);
    return { ecgCurve: curve, ecgGeo: geo };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (pulseDotRef.current) {
      const u = prefersReducedMotion ? 0.38 : (t * 0.35) % 1;
      const p = ecgCurve.getPointAt(u);
      pulseDotRef.current.position.copy(p);
    }
    if (cardsRef.current && !prefersReducedMotion) {
      cardsRef.current.children.forEach((c, i) => {
        c.position.y = Math.sin(t * 1.1 + i * 1.5) * 0.15 + (i === 1 ? 0.95 : -0.95);
        c.rotation.y = Math.sin(t * 0.6 + i) * 0.15;
      });
    }
  });

  const posX = isMobile ? 0 : -1.45;
  const scale = isMobile ? 0.68 : 0.92;

  return (
    <group position={[posX, -98, 0]} scale={scale}>
      {/* Heartbeat waveform */}
      <mesh geometry={ecgGeo}>
        <meshBasicMaterial color="#FF6B00" />
      </mesh>
      <mesh ref={pulseDotRef}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial color="#FFF3D6" />
      </mesh>

      {/* Floating medical record cards */}
      <group ref={cardsRef}>
        {[-1.1, 0.2, 1.3].map((x, idx) => (
          <group key={idx} position={[x, idx === 1 ? 0.95 : -0.95, idx === 1 ? -0.3 : 0.25]}>
            <RoundedBox args={[1.05, 0.68, 0.06]} radius={0.05} smoothness={2}>
              <meshStandardMaterial color="#1a0b07" metalness={0.6} roughness={0.3} />
            </RoundedBox>
            {/* Medical cross / status bar accent */}
            <mesh position={[-0.32, 0.12, 0.035]}>
              <boxGeometry args={[0.16, 0.05, 0.01]} />
              <meshBasicMaterial color="#FF2E00" />
            </mesh>
            <mesh position={[-0.32, 0.12, 0.035]}>
              <boxGeometry args={[0.05, 0.16, 0.01]} />
              <meshBasicMaterial color="#FF2E00" />
            </mesh>
            <mesh position={[0.12, -0.08, 0.035]}>
              <boxGeometry args={[0.55, 0.06, 0.01]} />
              <meshBasicMaterial color="#FFB800" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export function ProjectsScene({ isMobile, prefersReducedMotion }: ProjectsSceneProps) {
  return (
    <group>
      <PayanamWorld isMobile={isMobile} prefersReducedMotion={prefersReducedMotion} />
      <BlackAiWorld isMobile={isMobile} prefersReducedMotion={prefersReducedMotion} />
      <ChatviqWorld isMobile={isMobile} prefersReducedMotion={prefersReducedMotion} />
      <EmrWorld isMobile={isMobile} prefersReducedMotion={prefersReducedMotion} />
    </group>
  );
}
