"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FOUR_STORY_SCENES } from "@/data/akam";
import { AnatomicalScene } from "@/components/three/AnatomicalScene";

export function ScrollStorySection() {
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-stage-index"));
            if (!Number.isNaN(idx)) {
              setActiveScene(idx);
            }
          }
        }
      },
      {
        rootMargin: "-26% 0px -42% 0px",
        threshold: 0.2,
      }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const currentStage = FOUR_STORY_SCENES[activeScene] || FOUR_STORY_SCENES[0];
  const progressValue = activeScene * 0.25 + 0.12;

  function jumpToStage(idx: number) {
    setActiveScene(idx);
    const el = cardRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  return (
    <section
      aria-labelledby="storytelling-heading"
      className="akam-section relative overflow-hidden bg-gradient-to-br from-[#053D42] via-[#0A4145] to-[#023A3E] text-[#FEFFFF]"
    >
      {/* Subtle brand-matched ambient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-[#A47C34]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#2C595C]/25 blur-3xl"
      />

      <div className="akam-container relative z-10">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#D6C296]">
            Recovery Journey
          </span>
          <h2
            id="storytelling-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#FEFFFF] sm:text-4xl lg:text-5xl"
          >
            From Discomfort To Confident Daily Movement.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#E6EFEF]/85">
            Follow the four stages of how AKAM guides your body from unexplained
            pain back to normal, confident living.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Sticky Original 3D Skeletal Model Stage */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <div className="rounded-3xl border border-[#FEFFFF]/15 bg-[#023A3E]/65 p-4 backdrop-blur-md sm:p-6">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#A47C34]/45 bg-[#053D42] px-3.5 py-1 text-xs font-semibold text-[#D6C296]">
                  {currentStage.step} · {currentStage.label}
                </span>
                <span className="font-mono text-xs text-[#E6EFEF]/75">
                  0{activeScene + 1} / 04
                </span>
              </div>

              <AnatomicalScene
                mode="story"
                activeRegion={currentStage.region}
                storyProgress={progressValue}
                storyStage={activeScene}
              />

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {FOUR_STORY_SCENES.map((stage, idx) => (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => jumpToStage(idx)}
                    className={`rounded-full py-2 text-xs font-semibold transition ${
                      activeScene === idx
                        ? "bg-[#A47C34] text-white shadow-sm"
                        : "bg-[#053D42]/80 text-[#E6EFEF]/80 hover:bg-[#0A4145] hover:text-white"
                    }`}
                  >
                    {stage.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Four Clean Stage Cards (zero "Scene" text) */}
          <div className="space-y-6 lg:col-span-6">
            {FOUR_STORY_SCENES.map((stage, idx) => {
              const isActive = idx === activeScene;
              return (
                <article
                  key={stage.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  data-stage-index={idx}
                  onClick={() => setActiveScene(idx)}
                  className={`cursor-pointer overflow-hidden rounded-3xl border transition-all duration-300 ${
                    isActive
                      ? "border-[#A47C34]/75 bg-[#023A3E]/85 shadow-[0_20px_44px_-18px_rgba(0,0,0,0.45)]"
                      : "border-[#FEFFFF]/14 bg-[#053D42]/65 hover:border-[#D6C296]/40"
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12">
                    <div className="relative aspect-[16/10] sm:col-span-5 sm:aspect-auto sm:min-h-[210px]">
                      <Image
                        src={stage.image}
                        alt={stage.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 260px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 sm:col-span-7">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[#A47C34]">
                          {stage.step}
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6C296]">
                          · {stage.label}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-semibold text-[#FEFFFF]">
                        {stage.heading}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#E6EFEF]/85">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
