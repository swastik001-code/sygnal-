import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import CameraRig from './CameraRig';
import Lighting from './Lighting';
import InstrumentObject from './InstrumentObject';

export default function SceneCanvas() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const dpr = isMobile ? Math.min(window.devicePixelRatio, 1.5) : window.devicePixelRatio;

  return (
    <div 
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        pointerEvents: 'none',
        zIndex: 0,
        background: 'transparent'
      }}
      aria-hidden="true"
    >
      <Canvas
        dpr={dpr}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
          outputColorSpace: THREE.SRGBColorSpace
        }}
      >
        <CameraRig />
        <Lighting />
        <Suspense fallback={null}>
          <InstrumentObject />
        </Suspense>
      </Canvas>
    </div>
  );
}
