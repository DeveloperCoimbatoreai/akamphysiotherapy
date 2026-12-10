"use client";

import React from "react";
import type { AnatomicalMode, BodyRegion } from "@/data/akam";
import { AnatomicalSilhouetteStage } from "./AnatomicalSilhouetteStage";

interface AnatomicalSceneProps {
  mode?: AnatomicalMode;
  activeRegion?: BodyRegion | null;
  onSelectRegion?: (region: BodyRegion) => void;
  storyProgress?: number;
  storyStage?: number;
  compact?: boolean;
  className?: string;
}

export function AnatomicalScene({
  mode = "story",
  activeRegion,
  onSelectRegion,
  storyStage,
  compact = false,
  className = "",
}: AnatomicalSceneProps) {
  return (
    <AnatomicalSilhouetteStage
      mode={mode}
      activeRegion={activeRegion}
      onSelectRegion={onSelectRegion}
      storyStage={storyStage}
      compact={compact}
      className={className}
    />
  );
}
