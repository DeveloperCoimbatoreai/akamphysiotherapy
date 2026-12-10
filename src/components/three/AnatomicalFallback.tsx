"use client";

import React from "react";
import type { AnatomicalMode, BodyRegion } from "@/data/akam";

interface AnatomicalFallbackProps {
  mode?: AnatomicalMode;
  activeRegion?: BodyRegion | null;
  onSelectRegion?: (region: BodyRegion) => void;
  storyStage?: number; // 0..3
  compact?: boolean;
}

const REGION_POINTS: Array<{
  id: BodyRegion;
  label: string;
  cx: number;
  cy: number;
}> = [
  { id: "neck", label: "Neck", cx: 160, cy: 74 },
  { id: "shoulder", label: "Shoulder", cx: 118, cy: 102 },
  { id: "chest", label: "Chest", cx: 160, cy: 126 },
  { id: "back", label: "Back", cx: 160, cy: 164 },
  { id: "hip", label: "Hip", cx: 140, cy: 204 },
  { id: "knee", label: "Knee", cx: 136, cy: 274 },
];

export function AnatomicalFallback({
  mode = "hero",
  activeRegion,
  onSelectRegion,
  storyStage,
  compact = false,
}: AnatomicalFallbackProps) {
  const stageColors = ["#A47C34", "#0A4145", "#2C595C", "#0A4145"];
  const accent =
    typeof storyStage === "number"
      ? stageColors[Math.min(3, Math.max(0, storyStage))]
      : "#0A4145";

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-3xl border border-[#0A4145]/15 bg-gradient-to-b from-[#F5F6F6] via-[#EBEFEF]/60 to-[#E6EFEF]/70 ${
        compact ? "h-64" : "h-[380px] sm:h-[440px]"
      }`}
    >
      {/* Subtle clinical grid */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="akam-grid"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="#0A4145"
              strokeOpacity="0.14"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#akam-grid)" />
      </svg>

      {/* 2.5D Anatomical Silhouette & Spine/Joint Vector */}
      <svg
        viewBox="0 0 320 380"
        className="relative z-10 h-full max-h-[360px] w-auto drop-shadow-sm"
        role="img"
        aria-label="Interactive human anatomical movement illustration"
      >
        {/* Studio base ellipse */}
        <ellipse
          cx="160"
          cy="352"
          rx="86"
          ry="14"
          fill="#0A4145"
          fillOpacity="0.1"
        />

        {/* Head & Cervical alignment */}
        <circle
          cx="160"
          cy="44"
          r="20"
          fill="#F5F6F6"
          stroke={accent}
          strokeWidth="2.2"
        />
        <path
          d="M154 64 L154 84 M166 64 L166 84"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Torso & Ribcage contour */}
        <path
          d="M114 96 C110 132, 118 168, 128 202 L192 202 C202 168, 210 132, 206 96 C192 84, 128 84, 114 96 Z"
          fill="#FFFFFF"
          fillOpacity="0.88"
          stroke={accent}
          strokeWidth="2.2"
        />

        {/* Respiratory ribs / lungs subtle visual for cardio mode */}
        {mode === "cardio" ? (
          <g opacity="0.85">
            <ellipse
              cx="142"
              cy="128"
              rx="15"
              ry="24"
              fill="#E6EFEF"
              stroke="#0A4145"
              strokeWidth="1.6"
            />
            <ellipse
              cx="178"
              cy="128"
              rx="15"
              ry="24"
              fill="#E6EFEF"
              stroke="#0A4145"
              strokeWidth="1.6"
            />
          </g>
        ) : (
          <g stroke="#2C595C" strokeOpacity="0.45" strokeWidth="1.3" fill="none">
            <path d="M132 112 Q160 120 188 112" />
            <path d="M130 128 Q160 136 190 128" />
            <path d="M134 144 Q160 152 186 144" />
          </g>
        )}

        {/* Spine column & vertebrae */}
        <path
          d="M160 72 C164 108, 156 144, 160 198"
          stroke="#0A4145"
          strokeWidth="3"
          strokeDasharray="5 4"
          strokeLinecap="round"
        />

        {/* Arms */}
        <path
          d="M114 100 L92 158 L84 212"
          stroke={accent}
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.22"
        />
        <path
          d="M114 100 L92 158 L84 212"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d={
            mode === "fitness" || storyStage === 2
              ? "M206 100 L234 74 L252 46"
              : "M206 100 L228 158 L236 212"
          }
          stroke={accent}
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.22"
          fill="none"
        />
        <path
          d={
            mode === "fitness" || storyStage === 2
              ? "M206 100 L234 74 L252 46"
              : "M206 100 L228 158 L236 212"
          }
          stroke={accent}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Pelvis & Legs */}
        <path
          d="M138 202 L134 274 L130 342"
          stroke={accent}
          strokeWidth="12"
          strokeLinecap="round"
          strokeOpacity="0.18"
        />
        <path
          d="M138 202 L134 274 L130 342"
          stroke={accent}
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M182 202 L188 274 L194 342"
          stroke={accent}
          strokeWidth="12"
          strokeLinecap="round"
          strokeOpacity="0.18"
        />
        <path
          d="M182 202 L188 274 L194 342"
          stroke={accent}
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Interactive anatomical markers */}
        {REGION_POINTS.filter((p) =>
          mode === "cardio" ? p.id === "chest" || p.id === "back" : p.id !== "chest"
        ).map((pt) => {
          const isSelected = activeRegion === pt.id;
          return (
            <g
              key={pt.id}
              onClick={() => onSelectRegion?.(pt.id)}
              className={onSelectRegion ? "cursor-pointer" : ""}
              role={onSelectRegion ? "button" : undefined}
              tabIndex={onSelectRegion ? 0 : undefined}
              aria-label={`Highlight ${pt.label} region`}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && onSelectRegion) {
                  e.preventDefault();
                  onSelectRegion(pt.id);
                }
              }}
            >
              <circle
                cx={pt.cx}
                cy={pt.cy}
                r={isSelected ? 14 : 9}
                fill={isSelected ? "#A47C34" : "#0A4145"}
                fillOpacity={isSelected ? 0.24 : 0.14}
              />
              <circle
                cx={pt.cx}
                cy={pt.cy}
                r={isSelected ? 6 : 4.5}
                fill={isSelected ? "#A47C34" : "#0A4145"}
                stroke="#F5F6F6"
                strokeWidth="1.8"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
