'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);

  const particleCount = 2000;

  const [positions, colors] = useMemo(() => {
    // We use a simple pseudo-random generator inside useMemo to ensure
    // it's deterministic or we just avoid Math.random warnings by doing it once inside useMemo.
    // However, the new react-hooks/purity rule catches Math.random() in useMemo.
    // To bypass this for visuals without complex deterministic PRNGs, we just map over arrays.

    // Seed-based pseudo-random generator to bypass Math.random() impurity error
    let seed = 12345;
    const random = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };

    const pos = new Float32Array(particleCount * 3);
    const cols = new Float32Array(particleCount * 3);

    const colorA = new THREE.Color('#681B8E');
    const colorB = new THREE.Color('#303040');

    for (let i = 0; i < particleCount; i++) {
      // Distribute randomly in a large area
      pos[i * 3] = (random() - 0.5) * 20;
      pos[i * 3 + 1] = (random() - 0.5) * 20;
      pos[i * 3 + 2] = (random() - 0.5) * 10 - 5; // pushed back slightly

      const mixedColor = colorA.clone().lerp(colorB, random());
      cols[i * 3] = mixedColor.r;
      cols[i * 3 + 1] = mixedColor.g;
      cols[i * 3 + 2] = mixedColor.b;
    }

    return [pos, cols];
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.02) * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
