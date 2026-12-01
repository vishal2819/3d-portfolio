/* eslint-disable react/no-unknown-property */
/* eslint-disable no-unused-vars */
import {OrbitControls, Preload, useGLTF} from '@react-three/drei';

import { Canvas } from '@react-three/fiber'
import React, { useEffect, useRef } from 'react'
import { Suspense } from 'react'

const Earth = () => {
  const earth = useGLTF('/planet/scene.gltf');
  const earthRef = useRef();

  useEffect(() => {
    // Ensure materials are properly configured
    if (earth.scene) {
      earth.scene.traverse((child) => {
        if (child.isMesh) {
          // Enable shadows
          child.castShadow = true;
          child.receiveShadow = true;
          
          // Ensure materials are properly set
          if (child.material) {
            if (Array.isArray(child.material)) {
              child.material.forEach(material => {
                material.needsUpdate = true;
              });
            } else {
              child.material.needsUpdate = true;
            }
          }
        }
      });
    }

    // Cleanup on unmount
    return () => {
      const currentEarthRef = earthRef.current;
      if (currentEarthRef) {
        currentEarthRef.traverse((child) => {
          if (child.geometry) {
            child.geometry.dispose();
          }
          if (child.material) {
            if (Array.isArray(child.material)) {
              child.material.forEach(material => material.dispose());
            } else {
              child.material.dispose();
            }
          }
        });
      }
    };
  }, [earth.scene]);

  return (
    <group ref={earthRef}>
      <primitive 
        object={earth.scene}
        scale={2.5}
        position-y={0}
        rotation-y={0}
      />
    </group>
  )
}


const EarthCanvas = () => {
  const canvasRef = useRef();

  useEffect(() => {
    // Handle WebGL context loss
    const handleContextLost = (event) => {
      event.preventDefault();
      console.warn('WebGL context lost in Earth canvas, attempting to restore...');
    };

    const handleContextRestored = () => {
      console.log('WebGL context restored in Earth canvas');
    };

    if (canvasRef.current) {
      const canvas = canvasRef.current.querySelector('canvas');
      if (canvas) {
        canvas.addEventListener('webglcontextlost', handleContextLost);
        canvas.addEventListener('webglcontextrestored', handleContextRestored);
      }
    }

    return () => {
      const currentCanvasRef = canvasRef.current;
      if (currentCanvasRef) {
        const canvas = currentCanvasRef.querySelector('canvas');
        if (canvas) {
          canvas.removeEventListener('webglcontextlost', handleContextLost);
          canvas.removeEventListener('webglcontextrestored', handleContextRestored);
        }
      }
    };
  }, []);

  return (
    <div ref={canvasRef}>
      <Canvas
        shadows
        frameloop='always'
        gl={{ 
          preserveDrawingBuffer: true,
          antialias: true,
          alpha: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 2]}
        camera={{ 
          fov: 45,
          near: 0.1,
          far: 200,
          position: [-4, 3, 6]
         }}
        >
        <Suspense fallback={null}>
          {/* Enhanced lighting setup */}
          <ambientLight intensity={0.3} />
          <directionalLight 
            position={[5, 5, 5]} 
            intensity={1} 
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <pointLight position={[-5, -5, -5]} intensity={0.2} color="#4a90e2" />
          
          <OrbitControls
           autoRotate
           enableZoom={false}
           maxPolarAngle={Math.PI / 2}
           minPolarAngle={Math.PI / 2}
           autoRotateSpeed={0.5}
            />
        <Earth />
        </Suspense>
        </Canvas>
    </div>
  )
}

export default EarthCanvas;