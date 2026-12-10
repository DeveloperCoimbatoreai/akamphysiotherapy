"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  Info,
  RotateCcw,
  ZoomOut,
} from "lucide-react";

type PainRegionId = "neck" | "shoulder" | "back" | "hip" | "knee" | "ankle";

interface PainRegionConfig {
  id: PainRegionId;
  label: string;
  frontPos: { x: string; y: string };
  backPos: { x: string; y: string };
  title: string;
  explanation: string;
  serviceTitle: string;
}

const PAIN_REGIONS: PainRegionConfig[] = [
  {
    id: "neck",
    label: "Neck",
    frontPos: { x: "61%", y: "21%" },
    backPos: { x: "39%", y: "21%" },
    title: "Neck & Cervical Region",
    explanation:
      "Stiffness, posture strain, or discomfort when turning your head often involves how your cervical spine and upper shoulders share daily load.",
    serviceTitle: "MSK PAIN RELIEF",
  },
  {
    id: "shoulder",
    label: "Shoulder",
    frontPos: { x: "50%", y: "26%" },
    backPos: { x: "50%", y: "26%" },
    title: "Shoulder & Upper Arm",
    explanation:
      "Discomfort while reaching overhead, lifting, or sleeping on one side is evaluated by checking joint mobility and scapular muscle coordination.",
    serviceTitle: "MSK PAIN RELIEF",
  },
  {
    id: "back",
    label: "Upper / Lower Back",
    frontPos: { x: "61%", y: "41%" },
    backPos: { x: "39%", y: "41%" },
    title: "Upper & Lower Back",
    explanation:
      "Back discomfort during sitting, bending, or standing is assessed across spinal movement, hip flexibility, and core support to address its root cause.",
    serviceTitle: "MSK PAIN RELIEF",
  },
  {
    id: "hip",
    label: "Hip",
    frontPos: { x: "55%", y: "51%" },
    backPos: { x: "45%", y: "51%" },
    title: "Hip & Pelvic Stability",
    explanation:
      "Hip tightness or walking discomfort affects how smoothly weight transfers with every step. Personalised mobility and strength care restores steady gait.",
    serviceTitle: "ORTHO REHAB",
  },
  {
    id: "knee",
    label: "Knee",
    frontPos: { x: "56%", y: "72%" },
    backPos: { x: "44%", y: "72%" },
    title: "Knee Joint & Load Support",
    explanation:
      "Pain on stairs, squatting, or walking is evaluated by looking at knee alignment, surrounding muscle balance, and functional movement habits.",
    serviceTitle: "ORTHO REHAB",
  },
  {
    id: "ankle",
    label: "Ankle / Foot",
    frontPos: { x: "56%", y: "90%" },
    backPos: { x: "44%", y: "90%" },
    title: "Ankle & Foot Mobility",
    explanation:
      "Ankle stiffness, sprain recovery, or heel discomfort can alter your entire walking pattern. Guided balance and load retraining rebuilds confident steps.",
    serviceTitle: "ORTHO REHAB",
  },
];

function painLevelLabel(level: number): string {
  if (level <= 3) return "Mild discomfort";
  if (level <= 6) return "Moderate discomfort";
  return "Significant discomfort";
}

export function PainIdentificationSection() {
  const prefersReducedMotion = useReducedMotion();
  const [bodyView, setBodyView] = useState<"front" | "back">("front");
  const [selectedId, setSelectedId] = useState<PainRegionId>("shoulder");
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [painLevel, setPainLevel] = useState<number>(4);

  const selected =
    PAIN_REGIONS.find((r) => r.id === selectedId) || PAIN_REGIONS[1];

  const activePos =
    bodyView === "front" ? selected.frontPos : selected.backPos;

  // Numeric percentages for smooth spring camera pan + zoom (never jumps)
  const targetX = parseFloat(activePos.x);
  const targetY = parseFloat(activePos.y);
  const zoomScale = isZoomed && !prefersReducedMotion ? 1.6 : 1;
  const panX = isZoomed && !prefersReducedMotion ? `${(50 - targetX) * 1.15}%` : "0%";
  const panY = isZoomed && !prefersReducedMotion ? `${(50 - targetY) * 1.15}%` : "0%";

  function handleSelectRegion(region: PainRegionConfig) {
    setSelectedId(region.id);
    setIsZoomed(true);
    if (region.id === "back") {
      setBodyView("back");
    } else if (region.id === "knee" || region.id === "shoulder") {
      setBodyView("front");
    }
  }

  const anatomyImage =
    bodyView === "front"
      ? "/images/anatomy-front.png"
      : "/images/anatomy-back.png";

  return (
    <section
      id="pain-identification"
      aria-labelledby="pain-id-heading"
      className="akam-section bg-[#F5F6F6]"
    >
      <div className="akam-container">
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#A47C34]">
            Interactive Human Anatomy
          </span>
          <h2
            id="pain-id-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#072B2E] sm:text-4xl lg:text-5xl"
          >
            Every Pain Has A Story. Let&apos;s Find Yours.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3F5B5D]">
            Select the area where you feel discomfort to zoom in closely and
            optionally note your current comfort level.
          </p>
        </div>

        {/* Single Unified Card combining Front/Back 3D Anatomy & Select Body Area */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#0A4145]/16 bg-[#FEFFFF] shadow-[0_24px_56px_-22px_rgba(2,58,62,0.18)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Half — Primary-Colour 3D Human Anatomy Viewer with Zoom */}
            <div
              style={{ perspective: 1200 }}
              className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#053D42] via-[#0A4145] to-[#023A3E] p-5 sm:p-7 lg:col-span-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 44%, rgba(254, 255, 255, 0.14) 0%, rgba(164, 124, 52, 0.08) 44%, rgba(2, 58, 62, 0.55) 100%)",
                }}
              />

              {/* Top Controls Bar */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-[#A47C34]/40 bg-[#023A3E]/80 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D6C296]">
                  {bodyView === "front"
                    ? "Anterior (Front) View"
                    : "Posterior (Back) View"}
                </span>

                <div className="flex items-center gap-2">
                  {isZoomed && (
                    <button
                      type="button"
                      onClick={() => setIsZoomed(false)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#FEFFFF]/20 bg-[#023A3E]/80 px-3 py-1 text-xs font-semibold text-[#D6C296] transition hover:bg-[#0A4145]"
                    >
                      <ZoomOut className="h-3.5 w-3.5" />
                      <span>Reset Zoom</span>
                    </button>
                  )}

                  <div className="inline-flex rounded-full border border-[#FEFFFF]/15 bg-[#023A3E]/80 p-1">
                    <button
                      type="button"
                      onClick={() => setBodyView("front")}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                        bodyView === "front"
                          ? "bg-[#A47C34] text-white"
                          : "text-[#E6EFEF]/80 hover:text-white"
                      }`}
                    >
                      Front
                    </button>
                    <button
                      type="button"
                      onClick={() => setBodyView("back")}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                        bodyView === "back"
                          ? "bg-[#A47C34] text-white"
                          : "text-[#E6EFEF]/80 hover:text-white"
                      }`}
                    >
                      Back
                    </button>
                  </div>
                </div>
              </div>

              {/* Aspect-Locked Figure with Smooth Camera Pan & Close-Up Zoom */}
              <div className="relative z-10 mt-4 flex h-[430px] items-center justify-center overflow-hidden sm:h-[500px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={bodyView}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, rotateY: -20, x: panX, y: panY, scale: zoomScale }
                    }
                    animate={{
                      opacity: 1,
                      rotateY: 0,
                      x: panX,
                      y: panY,
                      scale: zoomScale,
                    }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, rotateY: 20 }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 115,
                      damping: 22,
                      mass: 0.9,
                    }}
                    className="relative aspect-[512/721] h-full max-w-full"
                  >
                    <Image
                      src={anatomyImage}
                      alt={`3D translucent human anatomy ${bodyView} view`}
                      fill
                      sizes="(max-width: 768px) 340px, 380px"
                      className="object-contain drop-shadow-[0_14px_26px_rgba(2,58,62,0.45)]"
                      priority
                    />

                    {/* Accurately Aligned Pointers */}
                    {PAIN_REGIONS.map((region) => {
                      const pos =
                        bodyView === "front" ? region.frontPos : region.backPos;
                      const isActive = region.id === selectedId;
                      return (
                        <button
                          key={region.id}
                          type="button"
                          onClick={() => handleSelectRegion(region)}
                          style={{ left: pos.x, top: pos.y }}
                          aria-label={`Select ${region.label}`}
                          className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 focus-visible:outline-none"
                        >
                          <span
                            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ${
                              isActive
                                ? "h-10 w-10 bg-[#A47C34]/38 ring-2 ring-[#E6B65C]"
                                : "h-6 w-6 bg-[#FEFFFF]/15 ring-1 ring-[#FEFFFF]/60 group-hover:h-8 group-hover:w-8 group-hover:bg-[#A47C34]/25"
                            }`}
                          />
                          <span
                            className={`relative block rounded-full border-2 border-[#053D42] shadow-sm transition-all duration-300 ${
                              isActive
                                ? "h-3 w-3 bg-[#E6B65C]"
                                : "h-2 w-2 bg-[#FEFFFF] group-hover:bg-[#E6B65C]"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Half — Select Body Area Controls & Details */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#A47C34]">
                  Select Body Area
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setBodyView((v) => (v === "front" ? "back" : "front"))
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A4145] hover:text-[#A47C34]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>
                    Switch to {bodyView === "front" ? "Back" : "Front"} View
                  </span>
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {PAIN_REGIONS.map((region) => {
                  const active = region.id === selectedId;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      onClick={() => handleSelectRegion(region)}
                      className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? "text-[#FEFFFF]"
                          : "bg-[#F5F6F6] text-[#072B2E] hover:bg-[#E6EFEF] hover:text-[#0A4145]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="akam-body-chip-pill"
                          transition={{
                            type: "spring",
                            stiffness: 340,
                            damping: 28,
                          }}
                          className="absolute inset-0 rounded-full bg-[#0A4145] shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{region.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-[#0A4145]/12 bg-[#F5F6F6] p-5">
                <h3 className="font-display text-2xl font-semibold text-[#072B2E]">
                  {selected.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3F5B5D]">
                  {selected.explanation}
                </p>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between text-sm">
                  <label
                    htmlFor="pain-level-slider"
                    className="font-semibold text-[#072B2E]"
                  >
                    Optional Comfort / Pain Level (1–10)
                  </label>
                  <span className="rounded-full bg-[#F7F1E3] px-3 py-1 font-mono text-xs font-semibold text-[#8B6728]">
                    {painLevel} / 10 · {painLevelLabel(painLevel)}
                  </span>
                </div>

                <input
                  id="pain-level-slider"
                  type="range"
                  min={1}
                  max={10}
                  value={painLevel}
                  onChange={(e) => setPainLevel(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#E6EFEF] accent-[#A47C34]"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[#3F5B5D]">
                  <span>1 (Mild)</span>
                  <span>5 (Moderate)</span>
                  <span>10 (Severe)</span>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#0A4145]/10 bg-[#F5F6F6]/70 p-3.5 text-xs leading-relaxed text-[#3F5B5D]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0A4145]" />
                <span>
                  This interactive guide is for informational purposes only and
                  does not provide a medical diagnosis. Your physiotherapist will
                  evaluate your movement in person.
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact?service=${encodeURIComponent(
                    selected.serviceTitle
                  )}#appointment-form`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#A47C34] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#8B6728]"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Book An Evaluation</span>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A4145] hover:text-[#A47C34]"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
