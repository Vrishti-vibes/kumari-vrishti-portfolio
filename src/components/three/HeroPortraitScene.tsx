"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { useNormalizedPointer } from "@/hooks/useNormalizedPointer";
import { useElementInView } from "@/hooks/useElementInView";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

interface HeroPortraitSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

function EditorialAtmosphere({
  reducedMotion,
  pointerRef,
  scrollProgressRef,
}: {
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const stageRef = useRef<THREE.Group>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const mouseLightRef = useRef<THREE.PointLight>(null);

  const { viewport, camera } = useThree();
  const isCompact = viewport.width < 7.2;

  useFrame((_, delta) => {
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const scroll = scrollProgressRef.current;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, px * 0.2, 0.04);
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      py * 0.14 - scroll * 0.4,
      0.04
    );
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      6.7 + scroll * 0.8,
      0.04
    );
    camera.lookAt(isCompact ? 0 : 0.75, -scroll * 0.14, 0);

    if (mouseLightRef.current) {
      mouseLightRef.current.position.x = THREE.MathUtils.lerp(
        mouseLightRef.current.position.x,
        (isCompact ? 0 : 1.95) + px * 2.0,
        0.06
      );
      mouseLightRef.current.position.y = THREE.MathUtils.lerp(
        mouseLightRef.current.position.y,
        py * 1.6,
        0.06
      );
    }

    if (stageRef.current) {
      const targetX = isCompact ? 0 : 1.95;
      const targetY = isCompact ? 0.08 : 0.04 - scroll * 0.32;
      stageRef.current.position.x = THREE.MathUtils.lerp(
        stageRef.current.position.x,
        targetX,
        0.05
      );
      stageRef.current.position.y = THREE.MathUtils.lerp(
        stageRef.current.position.y,
        targetY,
        0.05
      );
      stageRef.current.rotation.y = THREE.MathUtils.lerp(
        stageRef.current.rotation.y,
        px * 0.14 + scroll * 0.22,
        0.04
      );
      stageRef.current.rotation.x = THREE.MathUtils.lerp(
        stageRef.current.rotation.x,
        -py * 0.09 - scroll * 0.1,
        0.04
      );
    }

    if (!reducedMotion) {
      if (ringOuterRef.current) ringOuterRef.current.rotation.z += delta * 0.06;
      if (ringInnerRef.current) ringInnerRef.current.rotation.z -= delta * 0.05;
    }
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[-3, 2, 3]} intensity={1.3} color="#762D43" />
      <pointLight
        ref={mouseLightRef}
        position={[1.95, 0, 3.2]}
        intensity={1.4}
        color="#C5A47E"
        distance={8}
      />

      {/* Restrained champagne & rose dust particles */}
      <Sparkles
        count={reducedMotion ? 10 : 28}
        scale={[10.5, 6.2, 5]}
        size={0.95}
        speed={reducedMotion ? 0 : 0.1}
        opacity={0.28}
        color="#C5A47E"
      />
      <Sparkles
        count={reducedMotion ? 8 : 16}
        scale={[8.5, 5.2, 4]}
        size={1.05}
        speed={reducedMotion ? 0 : 0.09}
        opacity={0.22}
        color="#A66A74"
      />

      {/* Delicate orbital lines behind portrait */}
      <group
        ref={stageRef}
        position={[isCompact ? 0 : 1.95, isCompact ? 0.08 : 0.04, -0.7]}
        scale={isCompact ? 0.72 : 1.0}
      >
        <Float
          speed={reducedMotion ? 0 : 1.0}
          rotationIntensity={reducedMotion ? 0 : 0.03}
          floatIntensity={reducedMotion ? 0 : 0.12}
        >
          <mesh ref={ringOuterRef} rotation={[Math.PI / 2.55, 0.28, 0]}>
            <torusGeometry args={[2.26, 0.005, 12, 140]} />
            <meshBasicMaterial color="#C5A47E" transparent opacity={0.26} />
          </mesh>

          <mesh ref={ringInnerRef} rotation={[-Math.PI / 2.9, -0.35, 0.15]}>
            <torusGeometry args={[1.92, 0.004, 12, 140]} />
            <meshBasicMaterial color="#A66A74" transparent opacity={0.22} />
          </mesh>
        </Float>
      </group>
    </>
  );
}

function HeroSceneFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute right-[10%] top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full border border-[#C5A47E]/15 bg-[#35131F]/25 blur-2xl" />
    </div>
  );
}

export function HeroPortraitScene({
  scrollProgressRef,
}: HeroPortraitSceneProps) {
  const { webglSupported, reducedMotion } = useWebGLSupport();
  const pointerRef = useNormalizedPointer();
  const { ref: containerRef, inView } = useElementInView<HTMLDivElement>("200px");
  const [contextLost, setContextLost] = useState(false);

  if (!webglSupported || contextLost) {
    return <HeroSceneFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<HeroSceneFallback />}>
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-hidden"
      >
        <Canvas
          style={{ width: "100%", height: "100%", display: "block" }}
          dpr={[1, 1.75]}
          frameloop={inView && !reducedMotion ? "always" : "demand"}
          camera={{ position: [0, 0, 6.7], fov: 44 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <EditorialAtmosphere
            reducedMotion={reducedMotion}
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
