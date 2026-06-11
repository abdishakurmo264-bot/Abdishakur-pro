import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial, Environment } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function Particles({ count = 800 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 8 + Math.random() * 6;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(p) * Math.cos(t);
      arr[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      arr[i * 3 + 2] = r * Math.cos(p);
    }
    return arr;
  }, [count]);

  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.05;
      ref.current.rotation.x += dt * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#FF6B35"
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Orb({
  position,
  color,
  scale = 1,
  distort = 0.4,
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
  distort?: number;
}) {
  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <Sphere args={[1, 64, 64]} position={position} scale={scale}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={distort}
          speed={2}
          roughness={0.1}
          metalness={0.8}
          emissive={color}
          emissiveIntensity={0.4}
        />
      </Sphere>
    </Float>
  );
}

function FloatingCube({ position, color }: { position: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.x += dt * 0.3;
      ref.current.rotation.y += dt * 0.4;
    }
  });
  return (
    <Float speed={2} floatIntensity={1.5}>
      <mesh ref={ref} position={position}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 55 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#000000"]} />
        <fog attach="fog" args={["#000000", 6, 14]} />
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#FF6B35" />
        <pointLight position={[-10, -5, -10]} intensity={1} color="#3B82F6" />
        <pointLight position={[0, 10, 5]} intensity={0.8} color="#8B5CF6" />

        <Particles count={600} />

        {/* Main orb */}
        <Orb position={[0, 0, 0]} color="#FF6B35" scale={1.4} distort={0.5} />

        {/* Accent orbs */}
        <Orb position={[-3.5, 1.2, -2]} color="#3B82F6" scale={0.6} distort={0.3} />
        <Orb position={[3.2, -1, -1.5]} color="#8B5CF6" scale={0.7} distort={0.35} />

        {/* Floating cubes */}
        <FloatingCube position={[-2.5, -1.5, 1]} color="#FF6B35" />
        <FloatingCube position={[2.8, 1.8, 0.5]} color="#3B82F6" />
        <FloatingCube position={[1.5, -2.2, -0.5]} color="#8B5CF6" />

        <Environment preset="night" />
      </Canvas>
    </div>
  );
}
