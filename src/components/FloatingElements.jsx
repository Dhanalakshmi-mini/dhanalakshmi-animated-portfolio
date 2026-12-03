import React, { Component, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function RedOrbitRing({ radius = 2.6, tube = 0.015, speed = 0.25, tilt = [0.5, 0.2, 0] }) {
  const ref = useRef();

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += delta * speed;
    ref.current.rotation.x = tilt[0] + Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
  });

  return (
    <mesh ref={ref} rotation={tilt}>
      <torusGeometry args={[radius, tube, 16, 100]} />
      <meshStandardMaterial
        color="#FF1744"
        emissive="#FF1744"
        emissiveIntensity={1.6}
        roughness={0.25}
        metalness={0.7}
        transparent
        opacity={0.45}
      />
    </mesh>
  );
}

function FloatingCrystal({ position, scale = 0.45, speed = 1 }) {
  const meshRef = useRef();

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.3 * speed;
    meshRef.current.rotation.y += delta * 0.45 * speed;
  });

  return (
    <Float speed={1.5 * speed} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#161616"
          emissive="#D50032"
          emissiveIntensity={0.55}
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>
    </Float>
  );
}

function SceneContent() {
  const nodes = useMemo(
    () => [
      { pos: [-4.4, 2.2, -2.5], scale: 0.42, speed: 0.8 },
      { pos: [4.6, -1.9, -3.0], scale: 0.55, speed: 1.05 },
      { pos: [-3.2, -2.6, -2.2], scale: 0.34, speed: 1.2 },
      { pos: [3.8, 2.4, -3.5], scale: 0.38, speed: 0.9 },
    ],
    []
  );

  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[4, 3, 4]} intensity={2.2} color="#FF1744" />
      <pointLight position={[-4, -3, 2]} intensity={1.1} color="#D50032" />

      <group position={[2.1, 0.1, -1.5]}>
        <RedOrbitRing radius={2.75} tube={0.012} speed={0.18} tilt={[0.85, 0.35, 0]} />
        <RedOrbitRing radius={3.25} tube={0.009} speed={-0.12} tilt={[-0.65, 0.45, 0.2]} />
      </group>

      {nodes.map((node, idx) => (
        <FloatingCrystal key={idx} position={node.pos} scale={node.scale} speed={node.speed} />
      ))}

      <Sparkles
        count={48}
        scale={[11, 7, 5]}
        size={1.8}
        speed={0.35}
        opacity={0.45}
        color="#FF1744"
      />
    </>
  );
}

export default function FloatingElements({ className = '' }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <WebGLErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 6.5], fov: 48 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <SceneContent />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}

