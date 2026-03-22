'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';
import * as THREE from 'three';

function Globe() {
  const globeRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const positions: number[] = [];
    for (let i = 0; i < 500; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.8 + Math.random() * 0.2;
      
      positions.push(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      );
    }
    return new Float32Array(positions);
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    return geo;
  }, [particlePositions]);

  useFrame(() => {
    if (globeRef.current) {
      globeRef.current.rotation.y += 0.002;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.002;
    }
  });

  return (
    <>
      <Sphere ref={globeRef} args={[1.5, 64, 64]}>
        <meshPhongMaterial
          color="#050510"
          transparent
          opacity={0.9}
          shininess={100}
        />
      </Sphere>

      <points ref={pointsRef} geometry={geometry}>
        <pointsMaterial
          size={0.02}
          color="#00f5ff"
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>

      <lineSegments>
        <edgesGeometry args={[new THREE.SphereGeometry(1.5, 16, 16)]} />
        <lineBasicMaterial color="#8338ec" transparent opacity={0.15} />
      </lineSegments>
    </>
  );
}

export default function Globe3D() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 4], fov: 60 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} color="#00f5ff" intensity={1} />
        <pointLight position={[-10, -10, -10]} color="#8338ec" intensity={0.5} />
        
        <Globe />
        
        <OrbitControls 
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
