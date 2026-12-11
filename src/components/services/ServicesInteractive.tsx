"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CalendarCheck, CheckCircle2, X } from "lucide-react";
import {
  PROCESS_STEPS,
  SERVICES,
  type ServiceItem,
} from "@/data/akam";
import { AnatomicalScene } from "@/components/three/AnatomicalScene";
import { SmartVideo } from "@/components/ui/SmartVideo";

const SERVICE_VIDEO_SOURCES: Record<
  string,
  { localSrc: string; fallbackSrc: string }
> = {
  "msk-pain-relief": {
    localSrc: "/videos/service-01-msk.mp4",
    fallbackSrc:
      "https://videos.pexels.com/video-files/6111090/6111090-hd_1920_1080_25fps.mp4",
  },
  "ortho-rehab": {
    localSrc: "/videos/service-02-ortho.mp4",
    fallbackSrc:
      "https://videos.pexels.com/video-files/6111092/6111092-hd_1920_1080_25fps.mp4",
  },
  "neuro-rehab": {
    localSrc: "/videos/service-03-neuro.mp4",
    fallbackSrc:
      "https://videos.pexels.com/video-files/7579831/7579831-hd_1920_1080_25fps.mp4",
  },
  "cardio-pulmonary-rehab": {
    localSrc: "/videos/service-04-cardio.mp4",
    fallbackSrc:
      "https://videos.pexels.com/video-files/6111085/6111085-hd_1920_1080_25fps.mp4",
  },
  "pediatric-care": {
    localSrc: "/videos/service-05-geriatric.mp4",
    fallbackSrc:
      "https://videos.pexels.com/video-files/7579835/7579835-hd_1920_1080_25fps.mp4",
  },
  "sports-fitness-specialist": {
    localSrc: "/videos/service-06-fitness.mp4",
    fallbackSrc:
      "https://videos.pexels.com/video-files/4536088/4536088-hd_1920_1080_25fps.mp4",
  },
  "geriatric-care": {
    localSrc: "/videos/service-07-geriatric.mp4",
    fallbackSrc:
      "https://videos.pexels.com/video-files/7579835/7579835-hd_1920_1080_25fps.mp4",
  },
};

gsap.registerPlugin(ScrollTrigger);

export function ServicesHeroInteractive() {
  return (
    <section className="border-b border-[#0A4145]/10 bg-gradient-to-b from-[#F5F6F6] to-[#EBEFEF]/55 py-16 sm:py-24">
      <div className="akam-container">
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
            AKAM Clinical Services
          </span>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.12] text-[#072B2E] sm:text-5xl lg:text-6xl">
            We Don&apos;t Just Treat Pain.{" "}
            <span className="text-[#0A4145]">We Fix The Root Cause.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#3F5B5D] sm:text-lg">
            With 5+ Years Experience, We Listen, We Find, We Explain &amp; We
            Make You Fit For Life.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              href="/contact#appointment-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#A47C34] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#8B6728]"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Book Appointment</span>
            </Link>
            <a
              href="#six-services"
              className="inline-flex items-center gap-2 rounded-full border border-[#0A4145]/25 bg-white px-6 py-3.5 text-sm font-semibold text-[#0A4145] transition hover:bg-[#E6EFEF]/60"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FourStepProcessInteractive() {
  const processRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const container = processRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: "top 65%",
        end: "bottom 55%",
        scrub: 0.35,
        onUpdate: (self) => {
          line.style.transform = `scaleX(${Math.max(0.15, self.progress)})`;
          const stepIdx = Math.min(3, Math.floor(self.progress * 4));
          setActiveStep(stepIdx);
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const currentStep = PROCESS_STEPS[activeStep] || PROCESS_STEPS[0];

  return (
    <section
      id="process"
      ref={processRef}
      className="akam-section bg-white"
      aria-labelledby="process-heading"
    >
      <div className="akam-container">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
            How We Work
          </span>
          <h2
            id="process-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#072B2E] sm:text-4xl"
          >
            Trust The Process.
          </h2>
          <p className="mt-3 text-base text-[#3F5B5D]">
            Four deliberate clinical stages that take you from listening and
            root-cause clarity to lasting functional movement.
          </p>
        </div>

        {/* Desktop Horizontal Animated Connector */}
        <div className="relative mt-12 hidden lg:block">
          <div className="absolute left-8 right-8 top-6 h-0.5 bg-[#E6EFEF]">
            <div
              ref={lineRef}
              style={{ transformOrigin: "left center" }}
              className="h-full w-full bg-[#A47C34] transition-transform duration-150"
            />
          </div>

          <div className="relative z-10 grid grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className="group text-left focus-visible:outline-none"
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition ${
                      isActive
                        ? "border-[#A47C34] bg-[#A47C34] shadow-md"
                        : idx < activeStep
                        ? "border-[#0A4145] bg-[#0A4145]"
                        : "border-[#0A4145]/25 bg-[#F5F6F6] group-hover:border-[#0A4145]"
                    }`}
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        isActive || idx < activeStep
                          ? "bg-[#FEFFFF]"
                          : "bg-[#0A4145]/45"
                      }`}
                    />
                  </div>
                  <div
                    className={`mt-5 rounded-3xl border p-5 transition ${
                      isActive
                        ? "border-[#0A4145]/35 bg-[#F5F6F6] shadow-md"
                        : "border-[#0A4145]/12 bg-white hover:border-[#0A4145]/25"
                    }`}
                  >
                    <h3 className="font-display text-lg font-semibold text-[#072B2E]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs font-medium italic leading-relaxed text-[#0A4145]">
                      &ldquo;{step.quote}&rdquo;
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="mt-10 space-y-6 border-l-2 border-[#0A4145]/20 pl-6 lg:hidden">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeStep;
            return (
              <div
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className={`relative rounded-2xl border p-5 transition ${
                  isActive
                    ? "border-[#0A4145]/35 bg-[#F5F6F6] shadow-sm"
                    : "border-[#0A4145]/12 bg-white"
                }`}
              >
                <span
                  className={`absolute -left-[33px] top-6 flex h-5 w-5 items-center justify-center rounded-full ${
                    isActive ? "bg-[#A47C34]" : "bg-[#0A4145]"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-[#FEFFFF]" />
                </span>
                <h3 className="font-display text-xl font-semibold text-[#072B2E]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm font-medium italic text-[#0A4145]">
                  &ldquo;{step.quote}&rdquo;
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#3F5B5D]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Active Step Spotlight Panel */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#0A4145]/15 bg-[#F5F6F6] p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#EBEFEF] lg:col-span-5">
              <Image
                src={currentStep.image}
                alt={currentStep.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#A47C34]">
                Active Stage
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#072B2E] sm:text-3xl">
                {currentStep.title}
              </h3>
              <p className="mt-3 text-base font-medium italic text-[#0A4145]">
                &ldquo;{currentStep.quote}&rdquo;
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#3F5B5D] sm:text-base">
                {currentStep.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SixServicesInteractive() {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!activeService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveService(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeService]);

  return (
    <section
      id="six-services"
      className="akam-section bg-[#EBEFEF]/55"
      aria-labelledby="six-services-heading"
    >
      <div className="akam-container">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
            Specialised Services
          </span>
          <h2
            id="six-services-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#072B2E] sm:text-4xl"
          >
            Targeted Care For Every Stage Of Recovery &amp; Movement
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="akam-card group scroll-mt-24 flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-[#A47C34]/45 hover:shadow-[0_22px_45px_-20px_rgba(19,78,74,0.22)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#053D42]">
                <SmartVideo
                  localSrc={SERVICE_VIDEO_SOURCES[service.slug]?.localSrc}
                  fallbackSrc={
                    SERVICE_VIDEO_SOURCES[service.slug]?.fallbackSrc ||
                    "https://videos.pexels.com/video-files/6111090/6111090-hd_1920_1080_25fps.mp4"
                  }
                  poster={service.image}
                  alt={service.imageAlt}
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-[#072B2E]">
                  {service.title}
                </h3>

                {service.tagline && (
                  <p className="mt-1.5 text-xs font-semibold text-[#A47C34]">
                    &ldquo;{service.tagline}&rdquo;
                  </p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-[#3F5B5D]">
                  {service.shortDescription}
                </p>

                <div className="mt-5 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3F5B5D]">
                    Conditions &amp; Support Covered
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {service.conditions.map((condition) => (
                      <li
                        key={condition}
                        className="rounded-full bg-[#E6EFEF] px-2.5 py-1 text-xs font-medium text-[#0A4145]"
                      >
                        {condition}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#0A4145]/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A4145] transition group-hover:text-[#A47C34]"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      service.title
                    )}#appointment-form`}
                    className="text-xs font-semibold text-[#3F5B5D] hover:text-[#0A4145]"
                  >
                    Book →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Dedicated Service Detail Modal with 3D Anatomical Preview */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#053D42]/65 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#0A4145]/15 bg-[#F5F6F6] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#072B2E] shadow-md transition hover:bg-[#E6EFEF]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <AnatomicalScene
                    mode={activeService.modelMode}
                    activeRegion={activeService.highlightRegion}
                    compact
                  />
                  <p className="mt-2.5 text-center text-xs text-[#3F5B5D]">
                    {activeService.visualDirection}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#A47C34]">
                    Service {activeService.number}
                  </span>
                  <h3
                    id="service-modal-title"
                    className="mt-1.5 font-display text-2xl font-semibold text-[#072B2E] sm:text-3xl"
                  >
                    {activeService.title}
                  </h3>
                  {activeService.tagline && (
                    <p className="mt-1.5 text-sm font-semibold text-[#0A4145]">
                      &ldquo;{activeService.tagline}&rdquo;
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-[#3F5B5D]">
                    {activeService.shortDescription}
                  </p>

                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0A4145]">
                      Conditions Covered
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {activeService.conditions.map((c) => (
                        <span
                          key={c}
                          className="rounded-full bg-[#E6EFEF] px-3 py-1 text-xs font-medium text-[#0A4145]"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl border border-[#0A4145]/12 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0A4145]">
                      What To Expect At AKAM
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {activeService.whatToExpect.map((step) => (
                        <li
                          key={step}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#072B2E] sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A47C34]" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/contact?service=${encodeURIComponent(
                        activeService.title
                      )}#appointment-form`}
                      onClick={() => setActiveService(null)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#A47C34] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#8B6728]"
                    >
                      <CalendarCheck className="h-4 w-4" />
                      <span>Book This Service</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setActiveService(null)}
                      className="rounded-full border border-[#0A4145]/20 px-4 py-2 text-sm font-medium text-[#0A4145]"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
