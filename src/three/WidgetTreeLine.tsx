import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SCENES } from '../data/portfolio';

export function WidgetTreeLine() {
  const pulseRef = useRef<THREE.Mesh>(null);

  const { lineGeo, nodePositions } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const steps = 80;
    const topY = 3.5;
    const bottomY = -130;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = THREE.MathUtils.lerp(topY, bottomY, t);
      const x = Math.sin(t * Math.PI * 5) * 0.45 - 2.6;
      const z = Math.cos(t * Math.PI * 4) * 0.35 - 1.5;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.TubeGeometry(curve, 160, 0.025, 8, false);

    const nodes = SCENES.map((s) => {
      const t = THREE.MathUtils.clamp((topY - s.y) / (topY - bottomY), 0, 1);
      return curve.getPointAt(t);
    });

    return { lineGeo: geo, nodePositions: nodes };
  }, []);

  useFrame(({ clock }) => {
    if (pulseRef.current) {
      const t = (clock.getElapsedTime() * 0.12) % 1;
      pulseRef.current.position.y = THREE.MathUtils.lerp(3.5, -130, t);
    }
  });

  return (
    <group>
      <mesh geometry={lineGeo}>
        <meshBasicMaterial color="#FF6B00" transparent opacity={0.5} />
      </mesh>

      {nodePositions.map((pos, idx) => (
        <group key={SCENES[idx].id} position={[pos.x, pos.y, pos.z]}>
          <mesh>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshBasicMaterial color={idx % 2 === 0 ? '#FFB800' : '#FF2E00'} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.14, 0.18, 24]} />
            <meshBasicMaterial
              color="#FF6B00"
              transparent
              opacity={0.5}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Widget tree horizontal branch */}
          <mesh position={[0.45, 0, 0]}>
            <boxGeometry args={[0.85, 0.015, 0.015]} />
            <meshBasicMaterial color="#FFB800" transparent opacity={0.38} />
          </mesh>
        </group>
      ))}

      <mesh ref={pulseRef} position={[-2.6, 0, -1.5]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshBasicMaterial color="#FFF3D6" />
      </mesh>
    </group>
  );
}
