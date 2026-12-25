"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { useNormalizedPointer } from "@/hooks/useNormalizedPointer";
import { useElementInView } from "@/hooks/useElementInView";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

const CLUSTER_POSITIONS: [number, number, number][] = [
  [0, 0.2, 0.3],
  [-2.2, -0.45, -0.3],
  [2.1, -0.35, -0.25],
  [-1.55, 1.3, -0.65],
  [1.55, 1.25, -0.6],
  [-0.95, -1.25, -0.5],
  [1.1, -1.2, -0.5],
];

function ConstellationScene({
  activeCategoryId,
  reducedMotion,
  pointerRef,
}: {
  activeCategoryId: string;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const rootRef = useRef<THREE.Group>(null);

  const clusters = useMemo(() => {
    return PORTFOLIO_DATA.techCategories.map((cat, cIdx) => {
      const center = new THREE.Vector3(
        ...(CLUSTER_POSITIONS[cIdx % CLUSTER_POSITIONS.length] ?? [0, 0, 0])
      );
      const satellites = cat.items.map((_, idx) => {
        const angle = (idx / Math.max(1, cat.items.length)) * Math.PI * 2;
        const radius = cIdx === 0 ? 0.72 : 0.56;
        return new THREE.Vector3(
          center.x + Math.cos(angle) * radius,
          center.y + Math.sin(angle * 1.4) * (radius * 0.65),
          center.z + Math.sin(angle) * (radius * 0.45)
        );
      });
      return {
        ...cat,
        center,
        satellites,
      };
    });
  }, []);

  useFrame((_, delta) => {
    if (!rootRef.current) return;
    if (!reducedMotion) {
      rootRef.current.rotation.y += delta * 0.08;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        pointerRef.current.y * 0.16,
        0.04
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        -pointerRef.current.x * 0.1,
        0.04
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[3, 4, 4]} intensity={1.6} color="#C5A47E" />
      <pointLight position={[-4, -2, 3]} intensity={1.4} color="#762D43" />

      <Sparkles
        count={reducedMotion ? 10 : 26}
        scale={[9, 5, 5]}
        size={1.0}
        speed={reducedMotion ? 0 : 0.14}
        opacity={0.26}
        color="#C5A47E"
      />

      <group ref={rootRef}>
        {clusters.slice(1).map((cluster) => (
          <Line
            key={`hub-${cluster.id}`}
            points={[clusters[0].center, cluster.center]}
            color={activeCategoryId === cluster.id ? "#C5A47E" : "#3b2c2e"}
            lineWidth={activeCategoryId === cluster.id ? 1.4 : 0.65}
            transparent
            opacity={activeCategoryId === cluster.id ? 0.75 : 0.25}
          />
        ))}

        {clusters.map((cluster) => {
          const isActive =
            activeCategoryId === "all" || activeCategoryId === cluster.id;
          const nodeColor = cluster.color;

          return (
            <group key={cluster.id}>
              <Float
                speed={reducedMotion ? 0 : 1.1}
                floatIntensity={reducedMotion ? 0 : 0.1}
              >
                <mesh position={cluster.center}>
                  <icosahedronGeometry args={[0.2, 1]} />
                  <meshStandardMaterial
                    color={nodeColor}
                    emissive={nodeColor}
                    emissiveIntensity={isActive ? 0.65 : 0.18}
                    roughness={0.28}
                    metalness={0.8}
                  />
                </mesh>

                <mesh position={cluster.center} rotation={[Math.PI / 2.4, 0.2, 0]}>
                  <torusGeometry args={[0.34, 0.006, 10, 48]} />
                  <meshBasicMaterial
                    color={nodeColor}
                    transparent
                    opacity={isActive ? 0.42 : 0.12}
                  />
                </mesh>
              </Float>

              {cluster.satellites.map((satPos, sIdx) => (
                <group key={`${cluster.id}-sat-${sIdx}`}>
                  <Line
                    points={[cluster.center, satPos]}
                    color={nodeColor}
                    lineWidth={isActive ? 0.9 : 0.45}
                    transparent
                    opacity={isActive ? 0.38 : 0.1}
                  />
                  <mesh position={satPos}>
                    <sphereGeometry args={[isActive ? 0.048 : 0.035, 12, 12]} />
                    <meshBasicMaterial
                      color={nodeColor}
                      transparent
                      opacity={isActive ? 0.85 : 0.25}
                    />
                  </mesh>
                </group>
              ))}
            </group>
          );
        })}
      </group>
    </>
  );
}

function ConstellationFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-40 w-40 rounded-full bg-[#35131F]/40 blur-xl" />
    </div>
  );
}

export function ConstellationCanvas({
  activeCategoryId,
}: {
  activeCategoryId: string;
}) {
  const { webglSupported, reducedMotion } = useWebGLSupport();
  const pointerRef = useNormalizedPointer();
  const { ref: containerRef, inView } = useElementInView<HTMLDivElement>("160px");
  const [contextLost, setContextLost] = useState(false);

  if (!webglSupported || contextLost) {
    return <ConstellationFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<ConstellationFallback />}>
      <div ref={containerRef} className="h-full w-full overflow-hidden">
        <Canvas
          style={{ width: "100%", height: "100%", display: "block" }}
          dpr={[1, 1.75]}
          frameloop={inView && !reducedMotion ? "always" : "demand"}
          camera={{ position: [0, 0.1, 5.6], fov: 44 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <ConstellationScene
            activeCategoryId={activeCategoryId}
            reducedMotion={reducedMotion}
            pointerRef={pointerRef}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
