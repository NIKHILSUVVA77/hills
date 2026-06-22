"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Stars } from "@react-three/drei";
import * as THREE from "three";

type Props = {
  scrollProgress: number;
  mouse: { nx: number; ny: number };
};

function Core({ scrollProgress, mouse }: Props) {
  const mesh = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    const phase = scrollProgress;
    const scale = 0.22 + phase * 0.5;

    mesh.current.scale.lerp(
      new THREE.Vector3(scale, scale, scale),
      0.06
    );
    mesh.current.rotation.x = mouse.ny * 0.4 + Math.sin(t * 0.25) * 0.12;
    mesh.current.rotation.y = mouse.nx * 0.5 + t * 0.12;
    mesh.current.position.x = THREE.MathUtils.lerp(
      mesh.current.position.x,
      mouse.nx * 0.5,
      0.05
    );
    mesh.current.position.y = THREE.MathUtils.lerp(
      mesh.current.position.y,
      mouse.ny * 0.35 + 0.15,
      0.05
    );

    if (wire.current) {
      wire.current.rotation.x = mesh.current.rotation.x * 1.2;
      wire.current.rotation.y = mesh.current.rotation.y * 1.4 + t * 0.08;
      wire.current.scale.setScalar(scale * 1.15);
    }
    if (ring.current) {
      ring.current.rotation.z = t * 0.3;
      ring.current.rotation.x = Math.PI / 2 + mouse.ny * 0.2;
      ring.current.scale.setScalar(scale * 1.8);
    }

    const mat = mesh.current.material as THREE.MeshPhysicalMaterial & {
      color: THREE.Color;
    };
    if (mat?.color) {
      const hue = 0.88 + phase * 0.25;
      mat.color.lerp(
        new THREE.Color().setHSL(hue, 0.95, 0.52),
        0.04
      );
    }
  });

  const geometry = useMemo(() => {
    if (scrollProgress > 0.65) return "octahedron";
    if (scrollProgress > 0.35) return "icosahedron";
    return "sphere";
  }, [Math.floor(scrollProgress * 10)]);

  return (
    <>
      <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.35}>
        <mesh ref={mesh} scale={0.3}>
          {geometry === "sphere" && <sphereGeometry args={[1, 64, 64]} />}
          {geometry === "icosahedron" && (
            <icosahedronGeometry args={[1, 2]} />
          )}
          {geometry === "octahedron" && <octahedronGeometry args={[1, 0]} />}
          <MeshDistortMaterial
            color="#3eb46d"
            envMapIntensity={1.5}
            clearcoat={1}
            clearcoatRoughness={0.05}
            metalness={0.95}
            roughness={0.08}
            distort={0.42}
            speed={2.5}
            transparent
            opacity={0.65}
          />
        </mesh>
        <mesh ref={wire}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial
            color="#2d8f54"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>
      </Float>
      <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1, 0.012, 16, 128]} />
        <meshBasicMaterial color="#5fd68c" transparent opacity={0.35} />
      </mesh>
      <Sparkles
        count={scrollProgress > 0.5 ? 120 : 60}
        scale={4}
        size={2.5}
        speed={0.5}
        opacity={0.45}
        color="#3eb46d"
      />
    </>
  );
}

export function GravityScene({ scrollProgress, mouse }: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
    >
      <Stars
        radius={80}
        depth={40}
        count={800}
        factor={2}
        saturation={0}
        fade
        speed={0.3}
      />
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#fff" />
      <pointLight position={[-3, -2, 2]} intensity={2.5} color="#3eb46d" />
      <pointLight position={[3, 2, -2]} intensity={2} color="#2d8f54" />
      <pointLight position={[0, -3, 1]} intensity={1.2} color="#5fd68c" />
      <Core scrollProgress={scrollProgress} mouse={mouse} />
    </Canvas>
  );
}
