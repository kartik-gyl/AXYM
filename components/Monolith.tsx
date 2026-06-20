'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Monolith() {
  const monolithRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Slow hovering effect
    if (monolithRef.current) {
      monolithRef.current.position.y = Math.sin(t * 0.5) * 0.1;
      monolithRef.current.rotation.y = Math.sin(t * 0.2) * 0.05;
      monolithRef.current.rotation.z = Math.sin(t * 0.3) * 0.02;
    }

    // Core pulsing effect
    if (coreRef.current && glowRef.current) {
      const pulse = Math.sin(t * 2) * 0.5 + 0.5;
      coreRef.current.scale.setScalar(1 + pulse * 0.1);
      glowRef.current.intensity = 2 + pulse * 2;
    }
  });

  return (
    <group>
      {/* Main Monolith Body */}
      <mesh ref={monolithRef} castShadow receiveShadow>
        <boxGeometry args={[2, 4, 0.5]} />
        <meshPhysicalMaterial
          color="#080808"
          metalness={0.9}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={2}
        />

        {/* Energy Core cut-out / inset */}
        <mesh position={[0, 0, 0.26]} ref={coreRef}>
          <boxGeometry args={[0.5, 2, 0.1]} />
          <meshBasicMaterial color="#681B8E" />
        </mesh>

        {/* Core Glow */}
        <pointLight ref={glowRef} position={[0, 0, 0.5]} color="#681B8E" distance={5} />
      </mesh>
    </group>
  );
}
