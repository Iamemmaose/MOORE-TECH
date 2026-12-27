"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Core() {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.16;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12;
    }
    if (inner.current) {
      inner.current.rotation.x += delta * 0.22;
      inner.current.rotation.z -= delta * 0.14;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.25} rotationIntensity={0.18} floatIntensity={0.35}>
        <mesh ref={inner}>
          <icosahedronGeometry args={[1.05, 2]} />
          <meshPhysicalMaterial
            color="#c9f36b"
            roughness={0.16}
            metalness={0.55}
            transmission={0.18}
            thickness={0.8}
            clearcoat={1}
            clearcoatRoughness={0.12}
          />
        </mesh>
        <mesh scale={1.42} rotation={[0.4, 0.2, 0.7]}>
          <torusGeometry args={[1.1, 0.012, 12, 160]} />
          <meshBasicMaterial color="#d8f99a" transparent opacity={0.8} />
        </mesh>
        <mesh scale={1.72} rotation={[1.1, 0.6, 0.2]}>
          <torusGeometry args={[1.1, 0.008, 12, 160]} />
          <meshBasicMaterial color="#7c8c63" transparent opacity={0.7} />
        </mesh>
        <mesh scale={2.02} rotation={[0.2, 1.2, 1.1]}>
          <torusGeometry args={[1.1, 0.006, 12, 160]} />
          <meshBasicMaterial color="#c9f36b" transparent opacity={0.38} />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="hero-canvas" aria-label="Abstract animated 3D form">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 5.8], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.1} />
        <pointLight position={[4, 3, 4]} intensity={32} color="#d9ff9c" />
        <pointLight position={[-4, -2, 2]} intensity={18} color="#7792a0" />
        <Suspense fallback={null}>
          <Core />
          <Sparkles count={55} scale={5.4} size={2} speed={0.25} color="#d6f59b" />
        </Suspense>
      </Canvas>
    </div>
  );
}