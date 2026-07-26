import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import useScrollStore from '@/lib/scrollStore';

export default function CameraRig() {
  const cameraRef = useRef();
  const targetPos = new THREE.Vector3();
  const targetLook = new THREE.Vector3();
  
  useFrame((state, delta) => {
    if (!cameraRef.current) return;
    
    const { cameraPosition, cameraLookAt } = useScrollStore.getState();
    targetPos.set(...cameraPosition);
    targetLook.set(...cameraLookAt);
    
    cameraRef.current.position.lerp(targetPos, delta * 4);
    cameraRef.current.lookAt(targetLook);
  });

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      fov={45}
      near={0.1}
      far={100}
      position={[0, 0, 8]}
    />
  );
}
