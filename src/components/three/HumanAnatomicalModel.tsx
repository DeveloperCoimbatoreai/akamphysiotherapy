"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { AnatomicalMode, BodyRegion } from "@/data/akam";

interface HumanAnatomicalModelProps {
  mode: AnatomicalMode;
  activeRegion?: BodyRegion | null;
  onSelectRegion?: (region: BodyRegion) => void;
  storyProgress?: number; // 0..1
}

const VERTEBRAE_COUNT = 16;

interface RegionMarkerConfig {
  id: BodyRegion;
  position: [number, number, number];
}

const REGION_MARKERS: RegionMarkerConfig[] = [
  { id: "neck", position: [0, 1.18, 0.08] },
  { id: "shoulder", position: [-0.4, 0.9, 0.04] },
  { id: "chest", position: [0, 0.62, 0.19] },
  { id: "back", position: [0, 0.28, -0.14] },
  { id: "hip", position: [-0.21, -0.08, 0.06] },
  { id: "knee", position: [-0.2, -0.78, 0.1] },
];

export function HumanAnatomicalModel({
  mode,
  activeRegion,
  onSelectRegion,
  storyProgress = 0.35,
}: HumanAnatomicalModelProps) {
  const rootRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightShinRef = useRef<THREE.Group>(null);
  const leftShinRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const lungLeftRef = useRef<THREE.Mesh>(null);
  const lungRightRef = useRef<THREE.Mesh>(null);
  const diagnosticRingRef = useRef<THREE.Mesh>(null);

  const vertebrae = useMemo(() => {
    return Array.from({ length: VERTEBRAE_COUNT }).map((_, i) => {
      const t = i / (VERTEBRAE_COUNT - 1);
      const y = -0.04 + t * 1.24;
      // Subtle anatomical S-curve (lumbar lordosis + thoracic kyphosis)
      const z =
        Math.sin(t * Math.PI * 2.1) * 0.045 - (t > 0.78 ? (t - 0.78) * 0.1 : 0);
      const scale = 1 - Math.abs(t - 0.35) * 0.35;
      return { y, z, scale, t };
    });
  }, []);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();

    if (rootRef.current) {
      // Gentle showcase rotation, responsive to mode
      const baseSpeed = mode === "story" ? 0.15 : 0.26;
      const targetRotY =
        mode === "msk" && activeRegion === "back"
          ? Math.PI * 0.82
          : Math.sin(elapsed * baseSpeed) * 0.42 +
            (mode === "story" ? storyProgress * Math.PI * 0.55 : 0);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 3.5)
      );
    }

    // Story & service kinematics
    let torsoPitch = 0;
    let headPitch = 0;
    let rightArmZ = -0.14;
    let rightArmX = 0.05;
    let leftArmZ = 0.14;
    let leftArmX = 0.05;
    let leftLegX = 0;
    let rightLegX = 0;
    let leftKneeX = 0.04;
    let rightKneeX = 0.04;

    if (mode === "story") {
      if (storyProgress < 0.25) {
        // Scene 1: Guarded posture with subtle discomfort lean
        torsoPitch = 0.14;
        headPitch = 0.12;
        rightArmZ = -0.35;
        rightArmX = -0.45;
      } else if (storyProgress < 0.5) {
        // Scene 2: Upright diagnostic alignment
        torsoPitch = 0.02;
        headPitch = 0;
      } else if (storyProgress < 0.75) {
        // Scene 3: Controlled shoulder/arm rehabilitation raise
        const wave = (Math.sin(elapsed * 1.9) + 1) * 0.5;
        rightArmZ = -0.35 - wave * 1.15;
        leftArmZ = 0.35 + wave * 1.15;
        rightArmX = -0.2;
        leftArmX = -0.2;
      } else {
        // Scene 4: Smooth confident walking gait
        const stride = Math.sin(elapsed * 2.5);
        leftLegX = stride * 0.28;
        rightLegX = -stride * 0.28;
        leftKneeX = Math.max(0, -stride * 0.35);
        rightKneeX = Math.max(0, stride * 0.35);
        rightArmX = stride * 0.24;
        leftArmX = -stride * 0.24;
      }
    } else if (mode === "ortho") {
      const flex = (Math.sin(elapsed * 1.7) + 1) * 0.5;
      rightLegX = -flex * 0.38;
      rightKneeX = flex * 0.68;
      leftArmZ = 0.22;
      rightArmZ = -0.22;
    } else if (mode === "neuro") {
      const sway = Math.sin(elapsed * 1.5) * 0.16;
      leftArmZ = 0.45 + sway;
      rightArmZ = -0.45 - sway;
      leftLegX = Math.sin(elapsed * 1.5) * 0.18;
      rightLegX = -Math.sin(elapsed * 1.5) * 0.18;
    } else if (mode === "cardio") {
      const breath = (Math.sin(elapsed * 1.6) + 1) * 0.5;
      torsoPitch = -breath * 0.04;
      leftArmZ = 0.2 + breath * 0.12;
      rightArmZ = -0.2 - breath * 0.12;
      if (lungLeftRef.current && lungRightRef.current) {
        const s = 0.94 + breath * 0.14;
        lungLeftRef.current.scale.set(s, s * 1.03, s);
        lungRightRef.current.scale.set(s, s * 1.03, s);
      }
    } else if (mode === "geriatric") {
      const gentleStep = Math.sin(elapsed * 1.65);
      leftLegX = gentleStep * 0.2;
      rightLegX = -gentleStep * 0.2;
      leftKneeX = Math.max(0.05, -gentleStep * 0.22);
      rightKneeX = Math.max(0.05, gentleStep * 0.22);
      rightArmX = gentleStep * 0.16;
      leftArmX = -gentleStep * 0.16;
    } else if (mode === "fitness") {
      const reach = (Math.sin(elapsed * 2.0) + 1) * 0.5;
      rightArmZ = -0.35 - reach * 1.3;
      leftArmZ = 0.35 + reach * 1.3;
      torsoPitch = Math.sin(elapsed * 2.0) * 0.05;
    } else {
      // Hero / Services Hero subtle alive posture breathing
      const idle = Math.sin(elapsed * 1.4);
      rightArmZ = -0.14 - idle * 0.04;
      leftArmZ = 0.14 + idle * 0.04;
      headPitch = idle * 0.03;
    }

    if (torsoRef.current) {
      torsoRef.current.rotation.x = THREE.MathUtils.lerp(
        torsoRef.current.rotation.x,
        torsoPitch,
        delta * 4
      );
    }
    if (headRef.current) {
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        headPitch,
        delta * 4
      );
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.z,
        rightArmZ,
        delta * 4.5
      );
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.x,
        rightArmX,
        delta * 4.5
      );
    }
    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(
        leftArmRef.current.rotation.z,
        leftArmZ,
        delta * 4.5
      );
      leftArmRef.current.rotation.x = THREE.MathUtils.lerp(
        leftArmRef.current.rotation.x,
        leftArmX,
        delta * 4.5
      );
    }
    if (leftLegRef.current) {
      leftLegRef.current.rotation.x = THREE.MathUtils.lerp(
        leftLegRef.current.rotation.x,
        leftLegX,
        delta * 4.5
      );
    }
    if (rightLegRef.current) {
      rightLegRef.current.rotation.x = THREE.MathUtils.lerp(
        rightLegRef.current.rotation.x,
        rightLegX,
        delta * 4.5
      );
    }
    if (leftShinRef.current) {
      leftShinRef.current.rotation.x = THREE.MathUtils.lerp(
        leftShinRef.current.rotation.x,
        leftKneeX,
        delta * 4.5
      );
    }
    if (rightShinRef.current) {
      rightShinRef.current.rotation.x = THREE.MathUtils.lerp(
        rightShinRef.current.rotation.x,
        rightKneeX,
        delta * 4.5
      );
    }
    if (diagnosticRingRef.current) {
      diagnosticRingRef.current.rotation.z = elapsed * 0.55;
      const showRing =
        mode === "story" && storyProgress >= 0.25 && storyProgress < 0.75;
      diagnosticRingRef.current.visible = showRing || mode === "services-hero";
    }
  });

  const isTranslucentBody =
    mode === "msk" ||
    mode === "cardio" ||
    (mode === "story" && storyProgress >= 0.25 && storyProgress < 0.75);

  const visibleMarkers = REGION_MARKERS.filter((m) =>
    mode === "cardio" ? m.id === "chest" || m.id === "back" : m.id !== "chest"
  );

  return (
    <group ref={rootRef} position={[0, -0.05, 0]}>
      {/* Studio Ground Disc */}
      <mesh position={[0, -1.48, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.15, 48]} />
        <meshStandardMaterial
          color="#E6EFEF"
          roughness={0.9}
          metalness={0.05}
          transparent
          opacity={0.75}
        />
      </mesh>
      <mesh position={[0, -1.47, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.92, 0.96, 48]} />
        <meshBasicMaterial color="#0A4145" transparent opacity={0.22} />
      </mesh>

      {/* Diagnostic Assessment Ring */}
      <mesh
        ref={diagnosticRingRef}
        position={[0, 0.45, 0]}
        rotation={[Math.PI / 2.2, 0, 0]}
        visible={false}
      >
        <torusGeometry args={[0.72, 0.012, 16, 64]} />
        <meshStandardMaterial
          color="#0A4145"
          emissive="#2C595C"
          emissiveIntensity={0.45}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Pelvis Core */}
      <mesh position={[0, -0.06, 0]} castShadow>
        <cylinderGeometry args={[0.25, 0.21, 0.22, 24]} />
        <meshStandardMaterial
          color="#F5F6F6"
          roughness={0.35}
          metalness={0.08}
          transparent={isTranslucentBody}
          opacity={isTranslucentBody ? 0.65 : 0.95}
        />
      </mesh>

      {/* Torso + Spine Assembly */}
      <group ref={torsoRef} position={[0, 0.05, 0]}>
        {/* Sculpted Torso Shell */}
        <mesh position={[0, 0.48, 0]} scale={[1.18, 1.0, 0.68]} castShadow>
          <capsuleGeometry args={[0.27, 0.56, 16, 32]} />
          <meshPhysicalMaterial
            color="#F5F6F6"
            roughness={0.25}
            metalness={0.04}
            transmission={isTranslucentBody ? 0.48 : 0.12}
            transparent
            opacity={isTranslucentBody ? 0.42 : 0.9}
          />
        </mesh>

        {/* Vertebral Column */}
        {vertebrae.map((v, idx) => {
          const isNeck = v.t > 0.75;
          const isBack = v.t >= 0.15 && v.t <= 0.65;
          const highlight =
            (activeRegion === "neck" && isNeck) ||
            (activeRegion === "back" && isBack);
          return (
            <group key={idx} position={[0, v.y, v.z - 0.05]}>
              <mesh castShadow>
                <cylinderGeometry
                  args={[0.058 * v.scale, 0.064 * v.scale, 0.042, 16]}
                />
                <meshStandardMaterial
                  color={highlight ? "#A47C34" : "#0A4145"}
                  emissive={highlight ? "#A47C34" : "#053D42"}
                  emissiveIntensity={highlight ? 0.55 : 0.12}
                  roughness={0.4}
                />
              </mesh>
            </group>
          );
        })}

        {/* Ribcage / Lungs for Cardio Pulmonary focus */}
        {mode === "cardio" ? (
          <group position={[0, 0.56, 0.02]}>
            <mesh ref={lungLeftRef} position={[-0.12, 0, 0]}>
              <capsuleGeometry args={[0.095, 0.18, 12, 20]} />
              <meshStandardMaterial
                color="#2C595C"
                emissive="#0A4145"
                emissiveIntensity={0.3}
                roughness={0.35}
                transparent
                opacity={0.85}
              />
            </mesh>
            <mesh ref={lungRightRef} position={[0.12, 0, 0]}>
              <capsuleGeometry args={[0.095, 0.18, 12, 20]} />
              <meshStandardMaterial
                color="#2C595C"
                emissive="#0A4145"
                emissiveIntensity={0.3}
                roughness={0.35}
                transparent
                opacity={0.85}
              />
            </mesh>
          </group>
        ) : (
          [0.44, 0.56, 0.68].map((yPos, i) => (
            <mesh
              key={i}
              position={[0, yPos, 0.02]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[1.25 - i * 0.05, 0.72, 1]}
            >
              <torusGeometry args={[0.21, 0.011, 10, 28]} />
              <meshStandardMaterial
                color="#2C595C"
                transparent
                opacity={isTranslucentBody ? 0.65 : 0.25}
              />
            </mesh>
          ))
        )}

        {/* Head & Cervical Joint */}
        <group ref={headRef} position={[0, 1.06, 0]}>
          <mesh position={[0, 0.16, 0.01]} castShadow>
            <sphereGeometry args={[0.185, 28, 28]} />
            <meshStandardMaterial
              color="#EBEFEF"
              roughness={0.38}
              metalness={0.05}
            />
          </mesh>
        </group>

        {/* Left Shoulder + Arm */}
        <group ref={leftArmRef} position={[0.38, 0.84, 0]}>
          <mesh>
            <sphereGeometry args={[0.085, 18, 18]} />
            <meshStandardMaterial
              color={activeRegion === "shoulder" ? "#A47C34" : "#0A4145"}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0.04, -0.25, 0]} castShadow>
            <capsuleGeometry args={[0.068, 0.34, 12, 20]} />
            <meshStandardMaterial color="#F5F6F6" roughness={0.35} />
          </mesh>
          <mesh position={[0.06, -0.64, 0.02]} castShadow>
            <capsuleGeometry args={[0.055, 0.32, 12, 20]} />
            <meshStandardMaterial color="#EBEFEF" roughness={0.38} />
          </mesh>
        </group>

        {/* Right Shoulder + Arm */}
        <group ref={rightArmRef} position={[-0.38, 0.84, 0]}>
          <mesh>
            <sphereGeometry args={[0.085, 18, 18]} />
            <meshStandardMaterial
              color={activeRegion === "shoulder" ? "#A47C34" : "#0A4145"}
              emissive={activeRegion === "shoulder" ? "#A47C34" : "#000000"}
              emissiveIntensity={activeRegion === "shoulder" ? 0.45 : 0}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[-0.04, -0.25, 0]} castShadow>
            <capsuleGeometry args={[0.068, 0.34, 12, 20]} />
            <meshStandardMaterial color="#F5F6F6" roughness={0.35} />
          </mesh>
          <mesh position={[-0.06, -0.64, 0.02]} castShadow>
            <capsuleGeometry args={[0.055, 0.32, 12, 20]} />
            <meshStandardMaterial color="#EBEFEF" roughness={0.38} />
          </mesh>
        </group>
      </group>

      {/* Left Hip + Leg */}
      <group ref={leftLegRef} position={[0.18, -0.14, 0]}>
        <mesh>
          <sphereGeometry args={[0.09, 18, 18]} />
          <meshStandardMaterial
            color={activeRegion === "hip" ? "#A47C34" : "#0A4145"}
            roughness={0.35}
          />
        </mesh>
        <mesh position={[0.01, -0.32, 0]} castShadow>
          <capsuleGeometry args={[0.09, 0.46, 12, 22]} />
          <meshStandardMaterial color="#F5F6F6" roughness={0.35} />
        </mesh>
        <group ref={leftShinRef} position={[0.01, -0.64, 0]}>
          <mesh>
            <sphereGeometry args={[0.075, 18, 18]} />
            <meshStandardMaterial
              color={activeRegion === "knee" ? "#A47C34" : "#0A4145"}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, -0.32, 0]} castShadow>
            <capsuleGeometry args={[0.07, 0.46, 12, 22]} />
            <meshStandardMaterial color="#EBEFEF" roughness={0.38} />
          </mesh>
        </group>
      </group>

      {/* Right Hip + Leg */}
      <group ref={rightLegRef} position={[-0.18, -0.14, 0]}>
        <mesh>
          <sphereGeometry args={[0.09, 18, 18]} />
          <meshStandardMaterial
            color={activeRegion === "hip" ? "#A47C34" : "#0A4145"}
            emissive={activeRegion === "hip" ? "#A47C34" : "#000000"}
            emissiveIntensity={activeRegion === "hip" ? 0.45 : 0}
            roughness={0.35}
          />
        </mesh>
        <mesh position={[-0.01, -0.32, 0]} castShadow>
          <capsuleGeometry args={[0.09, 0.46, 12, 22]} />
          <meshStandardMaterial color="#F5F6F6" roughness={0.35} />
        </mesh>
        <group ref={rightShinRef} position={[-0.01, -0.64, 0]}>
          <mesh>
            <sphereGeometry args={[0.075, 18, 18]} />
            <meshStandardMaterial
              color={activeRegion === "knee" ? "#A47C34" : "#0A4145"}
              emissive={activeRegion === "knee" ? "#A47C34" : "#000000"}
              emissiveIntensity={activeRegion === "knee" ? 0.45 : 0}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, -0.32, 0]} castShadow>
            <capsuleGeometry args={[0.07, 0.46, 12, 22]} />
            <meshStandardMaterial color="#EBEFEF" roughness={0.38} />
          </mesh>
        </group>
      </group>

      {/* Subtle Anatomical Beacons */}
      {visibleMarkers.map((marker) => {
        const isActive = activeRegion === marker.id;
        return (
          <group
            key={marker.id}
            position={marker.position}
            onClick={(e) => {
              e.stopPropagation();
              onSelectRegion?.(marker.id);
            }}
          >
            <mesh>
              <sphereGeometry args={[isActive ? 0.068 : 0.045, 16, 16]} />
              <meshStandardMaterial
                color={isActive ? "#A47C34" : "#0A4145"}
                emissive={isActive ? "#A47C34" : "#2C595C"}
                emissiveIntensity={isActive ? 0.75 : 0.3}
              />
            </mesh>
            <mesh>
              <sphereGeometry args={[isActive ? 0.115 : 0.075, 16, 16]} />
              <meshBasicMaterial
                color={isActive ? "#A47C34" : "#0A4145"}
                transparent
                opacity={isActive ? 0.25 : 0.14}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
