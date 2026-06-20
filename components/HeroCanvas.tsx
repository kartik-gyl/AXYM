'use client';

import { Canvas } from '@react-three/fiber';
import { Environment, Float, PresentationControls } from '@react-three/drei';
import Monolith from './Monolith';
import ParticleField from './ParticleField';
import Loader from './Loader';
import { Suspense } from 'react';

export default function HeroCanvas() {
  return (
    <div className="h-screen w-full absolute inset-0 z-0 bg-axym-black">
      <Loader />
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#080808']} />

        {/* Environment & Lighting */}
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />

        <Suspense fallback={null}>
          <Environment preset="city" />
          <ParticleField />

          <PresentationControls
            global
            snap={true}
            rotation={[0, 0.3, 0]}
            polar={[-Math.PI / 3, Math.PI / 3]}
            azimuth={[-Math.PI / 1.4, Math.PI / 2]}
          >
            <Float rotationIntensity={0.4} floatIntensity={2} speed={1.5}>
              <Monolith />
            </Float>
          </PresentationControls>
        </Suspense>
      </Canvas>
    </div>
  );
}
