"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { AnatomicalMode, BodyRegion } from "@/data/akam";

interface AnatomicalSilhouetteStageProps {
  mode?: AnatomicalMode;
  activeRegion?: BodyRegion | null;
  onSelectRegion?: (region: BodyRegion) => void;
  storyStage?: number;
  compact?: boolean;
  className?: string;
}

const MODE_IMAGE_MAP: Record<AnatomicalMode, { src: string; alt: string }> = {
  hero: {
    src: "/images/anatomy-front.png",
    alt: "3D translucent human anatomy model highlighting key musculoskeletal areas",
  },
  story: {
    src: "/images/anatomy-front.png",
    alt: "3D translucent human anatomy model",
  },
  "services-hero": {
    src: "/images/anatomy-front.png",
    alt: "3D translucent human anatomy model for root-cause evaluation",
  },
  msk: {
    src: "/images/anatomy-front.png",
    alt: "3D musculoskeletal anatomy highlighting neck, shoulder, back, and knee",
  },
  ortho: {
    src: "/images/anatomy-ortho.png",
    alt: "3D orthopaedic joint model highlighting hip, knee, and ankle mobility",
  },
  neuro: {
    src: "/images/anatomy-back.png",
    alt: "3D neurological spine and nervous system anatomical model",
  },
  cardio: {
    src: "/images/anatomy-cardio.png",
    alt: "3D cardio pulmonary chest and lung anatomical model",
  },
  geriatric: {
    src: "/images/anatomy-geriatric.png",
    alt: "3D geriatric walking and joint support anatomical model",
  },
  fitness: {
    src: "/images/anatomy-fitness.png",
    alt: "3D functional strength and muscle group anatomical model",
  },
};

export function AnatomicalSilhouetteStage({
  mode = "services-hero",
  activeRegion,
  compact = false,
  className = "",
}: AnatomicalSilhouetteStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const media =
    activeRegion === "back" && mode === "services-hero"
      ? MODE_IMAGE_MAP.neuro
      : activeRegion === "knee" && mode === "services-hero"
      ? MODE_IMAGE_MAP.ortho
      : MODE_IMAGE_MAP[mode] || MODE_IMAGE_MAP["services-hero"];

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -ny * 5, rotateY: nx * 6 });
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
      style={{ perspective: 1200 }}
      className={`relative w-full ${
        compact ? "h-64" : "h-[380px] sm:h-[440px]"
      } ${className}`}
    >
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { rotateX: tilt.rotateX, rotateY: tilt.rotateY }
        }
        transition={{ type: "spring", stiffness: 150, damping: 24 }}
        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-[#A47C34]/25 bg-gradient-to-b from-[#053D42] via-[#0A4145] to-[#023A3E] p-4 shadow-sm"
      >
        <div className="akam-breathing relative h-full w-full">
          <Image
            key={media.src}
            src={media.src}
            alt={media.alt}
            fill
            sizes="(max-width: 768px) 100vw, 440px"
            className="object-contain"
          />
        </div>
      </motion.div>
    </div>
  );
}
