"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Stars } from "@react-three/drei";
import * as THREE from "three";

type Props = {
  mouse: { nx: number; ny: number };
};

function GlassCore({ mouse }: Props) {
  const mesh = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (mesh.current) {
      mesh.current.rotation.x = THREE.MathUtils.lerp(
        mesh.current.rotation.x,
        mouse.ny * 0.5 + Math.sin(t * 0.3) * 0.1,
        0.06
      );
      mesh.current.rotation.y = THREE.MathUtils.lerp(
        mesh.current.rotation.y,
        mouse.nx * 0.6 + t * 0.15,
        0.06
      );
      mesh.current.position.x = THREE.MathUtils.lerp(
        mesh.current.position.x,
        mouse.nx * 0.35,
        0.05
      );
      mesh.current.position.y = THREE.MathUtils.lerp(
        mesh.current.position.y,
        mouse.ny * 0.3,
        0.05
      );
    }
    if (wire.current) {
      wire.current.rotation.x = (mesh.current?.rotation.x ?? 0) * -1.3;
      wire.current.rotation.y = (mesh.current?.rotation.y ?? 0) * 1.5 + t * 0.1;
    }
    if (ring1.current) {
      ring1.current.rotation.z = t * 0.4;
      ring1.current.rotation.x = Math.PI / 2.5 + mouse.ny * 0.15;
    }
    if (ring2.current) {
      ring2.current.rotation.z = -t * 0.25;
      ring2.current.rotation.y = mouse.nx * 0.3;
    }
  });

  return (
    <>
      <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.45}>
        <mesh ref={mesh} scale={1.4}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#3eb46d"
            emissive="#4a0020"
            emissiveIntensity={0.5}
            metalness={0.98}
            roughness={0.04}
            clearcoat={1}
            clearcoatRoughness={0.02}
            distort={0.35}
            speed={2.2}
          />
        </mesh>
        <mesh ref={wire} scale={1.55}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial
            color="#2d8f54"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>
      </Float>
      <mesh ref={ring1}>
        <torusGeometry args={[1.6, 0.015, 16, 100]} />
        <meshBasicMaterial color="#5fd68c" transparent opacity={0.4} />
      </mesh>
      <mesh ref={ring2} scale={1.3}>
        <torusGeometry args={[1.6, 0.008, 8, 80]} />
        <meshBasicMaterial color="#3eb46d" transparent opacity={0.25} />
      </mesh>
      <Sparkles
        count={80}
        scale={5}
        size={3}
        speed={0.6}
        opacity={0.5}
        color="#5fd68c"
      />
    </>
  );
}

function Scene({ mouse }: Props) {
  return (
    <>
      <color attach="background" args={["#000000"]} />
      <fog attach="fog" args={["#000000", 3, 12]} />
      <Stars radius={60} depth={30} count={500} factor={1.5} saturation={0} fade speed={0.2} />
      <ambientLight intensity={0.12} />
      <directionalLight position={[4, 6, 5]} intensity={1} color="#ffe8f0" />
      <pointLight position={[-4, -2, 3]} intensity={3} color="#3eb46d" />
      <pointLight position={[4, 1, -2]} intensity={2.2} color="#2d8f54" />
      <pointLight position={[0, -4, 2]} intensity={1.5} color="#5fd68c" />
      <spotLight
        position={[0, 6, 2]}
        angle={0.35}
        penumbra={1}
        intensity={2.5}
        color="#ffffff"
      />
      <GlassCore mouse={mouse} />
    </>
  );
}

export function HeroCoreScene({ mouse }: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 46 }}
      dpr={[1, 1.75]}
      gl={{
        alpha: false,
        antialias: true,
        powerPreference: "high-performance",
      }}
      style={{ background: "#000000" }}
    >
      <Suspense fallback={null}>
        <Scene mouse={mouse} />
      </Suspense>
    </Canvas>
  );
}
