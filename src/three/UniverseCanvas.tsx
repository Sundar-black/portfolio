import { Suspense, lazy, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { CameraRig } from './CameraRig';
import { WidgetTreeLine } from './WidgetTreeLine';
import { HeroPortrait } from './HeroPortrait';
import type { DeviceCapabilities } from '../hooks/useDeviceCapabilities';

// Lazy load downstream 3D scenes for faster initial Hero load
const AboutScene = lazy(() =>
  import('./AboutScene').then((m) => ({ default: m.AboutScene }))
);
const ExperienceScene = lazy(() =>
  import('./ExperienceScene').then((m) => ({ default: m.ExperienceScene }))
);
const SkillsScene = lazy(() =>
  import('./SkillsScene').then((m) => ({ default: m.SkillsScene }))
);
const ProjectsScene = lazy(() =>
  import('./ProjectsScene').then((m) => ({ default: m.ProjectsScene }))
);
const EducationAndContactScene = lazy(() =>
  import('./EducationAndContactScene').then((m) => ({
    default: m.EducationAndContactScene,
  }))
);

function DeepSpaceField({ count }: { count: number }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 28;
      arr[i * 3 + 1] = 8 - Math.random() * 145;
      arr[i * 3 + 2] = -2 - Math.random() * 18;
    }
    return arr;
  }, [count]);

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#FF6B00"
        size={0.048}
        transparent
        opacity={0.45}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

interface UniverseCanvasProps {
  caps: DeviceCapabilities;
  hoveredSkill: string | null;
  onHoverSkill: (skill: string | null) => void;
}

export function UniverseCanvas({
  caps,
  hoveredSkill,
  onHoverSkill,
}: UniverseCanvasProps) {
  return (
    <div className="fixed inset-0 z-10 pointer-events-auto">
      <Canvas
        dpr={caps.dpr}
        camera={{
          position: [0, 0, caps.isMobile ? 7.4 : 5.8],
          fov: 45,
          near: 0.1,
          far: 180,
        }}
        gl={{
          antialias: !caps.isMobile,
          powerPreference: 'high-performance',
          alpha: false,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor('#070302', 1);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.08;
        }}
      >
        <fog attach="fog" args={['#070302', 14, 42]} />
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 6, 5]} intensity={1.2} color="#FFB800" />
        <pointLight position={[-4, -2, 3]} intensity={1.0} color="#FF2E00" />

        <CameraRig
          prefersReducedMotion={caps.prefersReducedMotion}
          isMobile={caps.isMobile}
        />

        <Suspense fallback={null}>
          <DeepSpaceField count={caps.isMobile ? 450 : 1200} />
          <WidgetTreeLine />
          <HeroPortrait
            particleCount={caps.particleCount}
            prefersReducedMotion={caps.prefersReducedMotion}
            isMobile={caps.isMobile}
          />
          <AboutScene
            isMobile={caps.isMobile}
            prefersReducedMotion={caps.prefersReducedMotion}
          />
          <ExperienceScene
            isMobile={caps.isMobile}
            prefersReducedMotion={caps.prefersReducedMotion}
          />
          <SkillsScene
            isMobile={caps.isMobile}
            prefersReducedMotion={caps.prefersReducedMotion}
            hoveredSkill={hoveredSkill}
            onHoverSkill={onHoverSkill}
          />
          <ProjectsScene
            isMobile={caps.isMobile}
            prefersReducedMotion={caps.prefersReducedMotion}
          />
          <EducationAndContactScene
            isMobile={caps.isMobile}
            prefersReducedMotion={caps.prefersReducedMotion}
            particleCount={caps.particleCount}
          />
        </Suspense>

        {!caps.prefersReducedMotion && (
          <EffectComposer multisampling={0}>
            <Bloom
              intensity={caps.isMobile ? 0.35 : 0.5}
              luminanceThreshold={0.75}
              luminanceSmoothing={0.25}
              mipmapBlur
            />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
