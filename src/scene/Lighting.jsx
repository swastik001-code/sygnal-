import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import useScrollStore from '@/lib/scrollStore';

export default function Lighting() {
  const keyLightRef = useRef();
  
  useFrame(() => {
    if (keyLightRef.current) {
      const { lightIntensity } = useScrollStore.getState();
      keyLightRef.current.intensity = lightIntensity * 1.5;
    }
  });

  return (
    <group>
      <Environment preset="studio" environmentIntensity={0.58} />
      <hemisphereLight color="#fffaf1" groundColor="#bbc0c4" intensity={0.35} />
      <directionalLight
        ref={keyLightRef}
        color="#fff6e7"
        position={[-5, 7, 6]}
        intensity={2.1}
      />
      <rectAreaLight
        color="#dce7ef"
        position={[4, 2, 4]}
        intensity={3.6}
        width={5}
        height={4}
      />
      <rectAreaLight color="#f0b55d" position={[-3, -1, -2]} intensity={1.6} width={3} height={3} />
      <directionalLight color="#c6d7ea" position={[2, 3, -5]} intensity={1.4} />
    </group>
  );
}
