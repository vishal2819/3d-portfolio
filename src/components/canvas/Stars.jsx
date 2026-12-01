/* eslint-disable react/no-unknown-property */
import * as random from "maath/random/dist/maath-random.esm";

import { Canvas, useFrame } from "@react-three/fiber";
import { PointMaterial, Points, Preload } from "@react-three/drei";
import { Suspense, useRef, useMemo, useEffect } from "react";
import { useDeviceProfile } from "../../hooks/useDeviceProfile";

const Stars = (props) => {
  const ref = useRef();
  const { isMobile, prefersReducedMotion } = useDeviceProfile();

  const pointCount = prefersReducedMotion ? 0 : (isMobile ? 1200 : 2400);

  const sphere = useMemo(() => {
    if (!pointCount) return null;
    const buffer = new Float32Array(pointCount * 3);
    try {
      random.inSphere(buffer, { radius: isMobile ? 1.1 : 1.25 });
    } catch (error) {
      console.warn('Error generating star positions:', error);
      buffer.fill(0);
    }

    for (let i = 0; i < buffer.length; i++) {
      const value = buffer[i];
      buffer[i] = Number.isFinite(value) ? value : 0;
    }

    return buffer;
  }, [isMobile, pointCount]);

  useFrame((state, delta) => {
    if (prefersReducedMotion || !ref.current) return;
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  // Cleanup on unmount
  useEffect(() => {
    const currentRef = ref.current;
    return () => {
      if (currentRef) {
        currentRef.geometry?.dispose();
      }
    };
  }, []);

  if (!sphere) {
    return null;
  }

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color='#f272c8'
          size={isMobile ? 0.0018 : 0.0022}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => {
  const canvasRef = useRef();
  const { isMobile, prefersReducedMotion } = useDeviceProfile();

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
    <div ref={canvasRef} className='w-full h-auto absolute inset-0 z-[-1] pointer-events-none'>
      <Canvas 
        camera={{ position: [0, 0, 1], fov: prefersReducedMotion ? 45 : 35 }}
        gl={{ 
          antialias: !isMobile,
          alpha: true,
          powerPreference: prefersReducedMotion ? "low-power" : "high-performance"
        }}
        dpr={prefersReducedMotion ? [1, 1] : isMobile ? [1, 1.3] : [1, 2]}
        frameloop={prefersReducedMotion ? 'demand' : 'always'}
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