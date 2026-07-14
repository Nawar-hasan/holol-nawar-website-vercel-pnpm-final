"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function seededPoints(count: number) {
  let seed = 17;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  return Array.from({ length: count }, () => {
    const radius = 2 + rand() * 1.7;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    return new THREE.Vector3(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.sin(phi) * Math.sin(theta),
      radius * Math.cos(phi)
    );
  });
}

function Network() {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const points = useMemo(() => seededPoints(34), []);
  const lines = useMemo(() => {
    const arr: THREE.Vector3[][] = [];
    for (let i = 0; i < points.length; i += 2) {
      arr.push([points[i], points[(i + 7) % points.length]]);
    }
    return arr;
  }, [points]);

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.08;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.24) * 0.08;
    }
    if (core.current) {
      core.current.rotation.x += delta * 0.12;
      core.current.rotation.z -= delta * 0.09;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.45}>
        <mesh ref={core}>
          <torusKnotGeometry args={[1.02, 0.28, 180, 28]} />
          <meshStandardMaterial color="#d9a63c" metalness={0.95} roughness={0.2} emissive="#6e3f05" emissiveIntensity={0.3} />
        </mesh>
        <mesh rotation={[Math.PI / 2.8, 0.2, 0.1]}>
          <torusGeometry args={[1.72, 0.018, 12, 180]} />
          <meshBasicMaterial color="#f3cf75" transparent opacity={0.72} />
        </mesh>
        <mesh rotation={[0.35, Math.PI / 2.4, 0]}>
          <torusGeometry args={[2.05, 0.01, 12, 180]} />
          <meshBasicMaterial color="#b98a34" transparent opacity={0.42} />
        </mesh>
        <mesh rotation={[0.2, 0.6, Math.PI / 2]}>
          <icosahedronGeometry args={[1.52, 2]} />
          <meshBasicMaterial color="#d6b15d" wireframe transparent opacity={0.12} />
        </mesh>
      </Float>

      {points.map((point, index) => (
        <mesh key={index} position={point}>
          <sphereGeometry args={[index % 5 === 0 ? 0.055 : 0.027, 10, 10]} />
          <meshBasicMaterial color={index % 5 === 0 ? "#f7d781" : "#9c762b"} transparent opacity={0.75} />
        </mesh>
      ))}

      {lines.map((pair, index) => (
        <Line key={index} points={pair} color="#b98a34" transparent opacity={0.13} lineWidth={0.45} />
      ))}
      <Sparkles count={85} scale={7.5} size={1.5} speed={0.28} color="#eec968" opacity={0.55} />
    </group>
  );
}

export default function TechScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6.4], fov: 48 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 4]} intensity={28} color="#ffd98b" />
      <pointLight position={[-4, -2, 3]} intensity={13} color="#5d4117" />
      <Network />
    </Canvas>
  );
}
