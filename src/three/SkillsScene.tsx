import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { PORTFOLIO } from '../data/portfolio';

interface SkillsSceneProps {
  isMobile: boolean;
  prefersReducedMotion: boolean;
  hoveredSkill: string | null;
  onHoverSkill: (skill: string | null) => void;
}

export function SkillsScene({
  isMobile,
  prefersReducedMotion,
  hoveredSkill,
  onHoverSkill,
}: SkillsSceneProps) {
  const orbitRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const nodes = useMemo(() => {
    const count = PORTFOLIO.skills.length;
    const radius = isMobile ? 2.15 : 2.95;
    return PORTFOLIO.skills.map((skill, i) => {
      // Fibonacci-like 3D spherical distribution
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi) * 0.72;
      const z = radius * Math.sin(phi) * Math.sin(theta);
      return { skill, pos: [x, y, z] as [number, number, number] };
    });
  }, [isMobile]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (coreRef.current && !prefersReducedMotion) {
      coreRef.current.rotation.y += delta * 0.45;
      coreRef.current.rotation.x = Math.sin(t * 0.5) * 0.25;
    }
    if (orbitRef.current && !prefersReducedMotion) {
      // Slow down orbit when hovering a skill for easy inspection
      const speed = hoveredSkill ? 0.06 : 0.22;
      orbitRef.current.rotation.y += delta * speed;
    }
  });

  return (
    <group position={[isMobile ? 0 : 0.6, -42, 0]}>
      {/* Glowing Fire Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial
          color="#FF6B00"
          emissive="#FF6B00"
          emissiveIntensity={0.95}
          wireframe
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.45, 24, 24]} />
        <meshBasicMaterial color="#FFB800" transparent opacity={0.75} />
      </mesh>

      {/* Orbital rings */}
      <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
        <torusGeometry args={[isMobile ? 2.15 : 2.95, 0.012, 8, 64]} />
        <meshBasicMaterial color="#FF6B00" transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[-Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[isMobile ? 2.0 : 2.7, 0.012, 8, 64]} />
        <meshBasicMaterial color="#FF2E00" transparent opacity={0.28} />
      </mesh>

      {/* Orbiting skill nodes */}
      <group ref={orbitRef}>
        {nodes.map(({ skill, pos }) => {
          const isHovered = hoveredSkill === skill;
          return (
            <group key={skill} position={pos}>
              <mesh
                onPointerOver={(e) => {
                  e.stopPropagation();
                  onHoverSkill(skill);
                }}
                onPointerOut={() => onHoverSkill(null)}
              >
                <sphereGeometry args={[isHovered ? 0.16 : 0.1, 16, 16]} />
                <meshBasicMaterial color={isHovered ? '#FFF3D6' : '#FF6B00'} />
              </mesh>
              <Html
                center
                distanceFactor={8}
                style={{ pointerEvents: 'auto' }}
              >
                <button
                  type="button"
                  onMouseEnter={() => onHoverSkill(skill)}
                  onMouseLeave={() => onHoverSkill(null)}
                  className={`whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[11px] transition-all duration-200 border ${
                    isHovered
                      ? 'bg-[#FF6B00] text-[#070302] border-[#FFB800] font-bold scale-110 shadow-[0_0_20px_rgba(255,107,0,0.9)]'
                      : 'bg-[#160905]/90 text-orange-100 border-[#FF6B00]/40 hover:border-[#FFB800]'
                  }`}
                >
                  {skill}
                </button>
              </Html>
            </group>
          );
        })}
      </group>
    </group>
  );
}
