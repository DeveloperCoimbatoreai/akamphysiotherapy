"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import type { AnatomicalMode, BodyRegion } from "@/data/akam";
import { HumanAnatomicalModel } from "./HumanAnatomicalModel";

interface AnatomicalCanvasInnerProps {
  mode: AnatomicalMode;
  activeRegion?: BodyRegion | null;
  onSelectRegion?: (region: BodyRegion) => void;
  storyProgress?: number;
  inView: boolean;
}

export default function AnatomicalCanvasInner({
  mode,
  activeRegion,
  onSelectRegion,
  storyProgress,
  inView,
}: AnatomicalCanvasInnerProps) {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div ref={containerRef} className="h-full w-full">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        frameloop={inView ? "always" : "demand"}
        camera={{ position: [0, 0.25, 3.35], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.85} color="#F5F6F6" />
        <directionalLight
          position={[3, 5, 4]}
          intensity={1.35}
          color="#FFFFFF"
          castShadow
        />
        <directionalLight
          position={[-3, 2, -2]}
          intensity={0.55}
          color="#D6C296"
        />
        <pointLight position={[0, 1.8, 2]} intensity={0.45} color="#E6EFEF" />

        <HumanAnatomicalModel
          mode={mode}
          activeRegion={activeRegion}
          onSelectRegion={onSelectRegion}
          storyProgress={storyProgress}
        />

        <ContactShadows
          position={[0, -1.49, 0]}
          opacity={0.28}
          scale={3.4}
          blur={2.4}
          far={2.6}
          color="#0A4145"
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2.6}
          maxPolarAngle={Math.PI / 1.85}
          rotateSpeed={0.65}
        />
      </Canvas>
    </div>
  );
}
