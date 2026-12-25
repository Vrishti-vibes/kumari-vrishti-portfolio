"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { useNormalizedPointer } from "@/hooks/useNormalizedPointer";
import { useElementInView } from "@/hooks/useElementInView";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

function SculpturalCoreMesh({
  reducedMotion,
  pointerRef,
}: {
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    if (outerRef.current && !reducedMotion) {
      outerRef.current.rotation.y += delta * 0.14;
      outerRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRef.current.rotation.x,
        py * 0.3,
        0.04
      );
    }

    if (innerRef.current && !reducedMotion) {
      innerRef.current.rotation.y -= delta * 0.22;
      innerRef.current.rotation.z += delta * 0.1;
    }

    if (orbitRef.current && !reducedMotion) {
      orbitRef.current.rotation.z += delta * 0.16;
      orbitRef.current.rotation.x = THREE.MathUtils.lerp(
        orbitRef.current.rotation.x,
        0.5 + py * 0.22,
        0.04
      );
      orbitRef.current.rotation.y = THREE.MathUtils.lerp(
        orbitRef.current.rotation.y,
        px * 0.28,
        0.04
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[3, 3, 3]} intensity={1.7} color="#C5A47E" />
      <pointLight position={[-3, -2, 2]} intensity={1.5} color="#762D43" />

      <Sparkles
        count={reducedMotion ? 8 : 20}
        scale={[4.2, 4.2, 4.2]}
        size={1.05}
        speed={reducedMotion ? 0 : 0.14}
        color="#C5A47E"
        opacity={0.3}
      />

      <Float speed={reducedMotion ? 0 : 1.1} floatIntensity={reducedMotion ? 0 : 0.2}>
        <group>
          <mesh ref={outerRef}>
            <octahedronGeometry args={[1.4, 1]} />
            <meshStandardMaterial
              color="#C5A47E"
              emissive="#762D43"
              emissiveIntensity={0.22}
              wireframe
              transparent
              opacity={0.38}
            />
          </mesh>

          <mesh ref={innerRef}>
            <icosahedronGeometry args={[0.78, 0]} />
            <meshStandardMaterial
              color="#762D43"
              emissive="#35131F"
              emissiveIntensity={0.45}
              roughness={0.3}
              metalness={0.85}
            />
          </mesh>

          <group ref={orbitRef}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[1.9, 0.007, 12, 96]} />
              <meshBasicMaterial color="#C5A47E" transparent opacity={0.3} />
            </mesh>
            <mesh rotation={[0.65, 0.8, 0]}>
              <torusGeometry args={[1.65, 0.006, 12, 96]} />
              <meshBasicMaterial color="#A66A74" transparent opacity={0.26} />
            </mesh>
          </group>
        </group>
      </Float>
    </>
  );
}

function AboutCoreFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative h-44 w-44 rounded-full border border-[#C5A47E]/25 bg-[#35131F]/35">
        <div className="absolute inset-6 rounded-full border border-[#762D43]/40" />
      </div>
    </div>
  );
}

export function AboutCoreCanvas() {
  const { webglSupported, reducedMotion } = useWebGLSupport();
  const pointerRef = useNormalizedPointer();
  const { ref: containerRef, inView } = useElementInView<HTMLDivElement>("160px");
  const [contextLost, setContextLost] = useState(false);

  if (!webglSupported || contextLost) {
    return <AboutCoreFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<AboutCoreFallback />}>
      <div ref={containerRef} className="h-full w-full overflow-hidden">
        <Canvas
          style={{ width: "100%", height: "100%", display: "block" }}
          dpr={[1, 1.75]}
          frameloop={inView && !reducedMotion ? "always" : "demand"}
          camera={{ position: [0, 0, 5.2], fov: 44 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <SculpturalCoreMesh reducedMotion={reducedMotion} pointerRef={pointerRef} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
