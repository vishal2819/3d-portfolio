import * as random from "maath/random/dist/maath-random.esm";

import { Canvas, useFrame } from "@react-three/fiber";
import { PointMaterial, Points, Preload } from "@react-three/drei";
import { Suspense, useRef, useState, useEffect } from "react";

const Stars = (props) => {
  const ref = useRef();
  const [sphere] = useState(() => {
    try {
      const positions = random.inSphere(new Float32Array(2000), { radius: 1.2 });
      // Validate positions to prevent NaN values
      for (let i = 0; i < positions.length; i++) {
        if (isNaN(positions[i]) || !isFinite(positions[i])) {
          positions[i] = 0;
        }
      }
      
      // Additional validation: ensure all values are finite
      const validPositions = positions.filter((val, index) => {
        if (isNaN(val) || !isFinite(val)) {
          console.warn(`Invalid position at index ${index}: ${val}`);
          return false;
        }
        return true;
      });
      
      // If we have too many invalid positions, regenerate
      if (validPositions.length < positions.length * 0.8) {
        console.warn('Too many invalid positions, regenerating...');
        return new Float32Array(2000 * 3).fill(0);
      }
      
      return positions;
    } catch (error) {
      console.warn('Error generating star positions:', error);
      return new Float32Array(2000 * 3).fill(0);
    }
  });

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (ref.current) {
        ref.current.geometry?.dispose();
      }
    };
  }, []);

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color='#f272c8'
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => {
  const canvasRef = useRef();

  useEffect(() => {
    // Handle WebGL context loss
    const handleContextLost = (event) => {
      event.preventDefault();
      console.warn('WebGL context lost, attempting to restore...');
    };

    const handleContextRestored = () => {
      console.log('WebGL context restored');
    };

    if (canvasRef.current) {
      const canvas = canvasRef.current.querySelector('canvas');
      if (canvas) {
        canvas.addEventListener('webglcontextlost', handleContextLost);
        canvas.addEventListener('webglcontextrestored', handleContextRestored);
      }
    }

    return () => {
      if (canvasRef.current) {
        const canvas = canvasRef.current.querySelector('canvas');
        if (canvas) {
          canvas.removeEventListener('webglcontextlost', handleContextLost);
          canvas.removeEventListener('webglcontextrestored', handleContextRestored);
        }
      }
    };
  }, []);

  return (
    <div ref={canvasRef} className='w-full h-auto absolute inset-0 z-[-1]'>
      <Canvas 
        camera={{ position: [0, 0, 1] }}
        gl={{ 
          antialias: false,
          alpha: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <Stars />
        </Suspense>

        <Preload all />
      </Canvas>
    </div>
  );
};

export default StarsCanvas;