import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import useScrollStore from '@/lib/scrollStore';

export default function InstrumentObject() {
  const groupRef = useRef();
  const revealRef = useRef();
  const idleTimeRef = useRef(0);
  const { scene } = useGLTF('/models/sygnal-coin.glb');
  const coin = useMemo(() => {
    const clone = scene.clone(true);
    clone.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(clone);
    const center = bounds.getCenter(new THREE.Vector3());
    const size = bounds.getSize(new THREE.Vector3());
    const largestDimension = Math.max(size.x, size.y, size.z);

    // GLB exporters often retain an arbitrary local pivot. Normalise the actual
    // loaded hierarchy before it is attached to the animated group.
    clone.position.sub(center);
    clone.scale.setScalar(3.2 / largestDimension);

    clone.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = true;
      child.receiveShadow = true;
      const material = child.material.clone();
      material.metalness = Math.max(material.metalness ?? 0, 0.78);
      material.roughness = THREE.MathUtils.clamp(material.roughness ?? 0.42, 0.3, 0.52);
      material.envMapIntensity = 0.9;
      material.color?.lerp(new THREE.Color('#b8bdc1'), 0.3);
      child.material = material;
    });
    return clone;
  }, [scene]);

  useEffect(() => () => {
    coin.traverse((child) => child.isMesh && child.material?.dispose());
  }, [coin]);

  useFrame((frameState, delta) => {
    if (!groupRef.current) return;
    const { objectScale, objectPosition, objectRotation, objectVisible } = useScrollStore.getState();
    const smoothing = 1 - Math.exp(-delta * 5);
    
    groupRef.current.visible = objectVisible;
    groupRef.current.scale.lerp(new THREE.Vector3(objectScale, objectScale, objectScale), smoothing);
    groupRef.current.position.lerp(new THREE.Vector3(...objectPosition), smoothing);
    groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, objectRotation[0], 6, delta);
    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, objectRotation[1], 6, delta);
    groupRef.current.rotation.z = THREE.MathUtils.damp(groupRef.current.rotation.z, objectRotation[2], 6, delta);

    if (revealRef.current) {
      idleTimeRef.current += delta;
      const time = idleTimeRef.current;
      revealRef.current.position.y = Math.sin(time * 0.72) * 0.055;
      revealRef.current.rotation.y = time * 0.08;
      revealRef.current.scale.setScalar(1 + Math.sin(time * 0.58) * 0.009);
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={revealRef}>
        <primitive object={coin} dispose={null} />
      </group>
    </group>
  );
}

useGLTF.preload('/models/sygnal-coin.glb');
