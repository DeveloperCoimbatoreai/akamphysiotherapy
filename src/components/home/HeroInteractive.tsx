"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/data/akam";

export function HeroInteractive() {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] w-full flex-col justify-between overflow-hidden bg-[#053D42] text-[#FEFFFF] sm:justify-center">
      {/* Full-Bleed Local Physiotherapy Video Background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {!videoFailed ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/rehab-exercise.jpg"
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover object-center"
          >
            <source src="/videos/hero-physio-clinical.mp4" type="video/mp4" />
          </video>
        ) : (
          <Image
            src="/images/rehab-exercise.jpg"
            alt="Physiotherapy functional rehabilitation session at AKAM Physiotherapy Centre"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        )}

        {/* Premium AKAM Deep-Teal Editorial Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#023A3E]/90 via-[#053D42]/72 to-[#0A4145]/38"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#023A3E]/80 via-transparent to-[#023A3E]/30"
        />
      </div>

      {/* Main Hero Content — Refined Luxury Editorial Typography */}
      <div className="akam-container relative z-10 py-16 sm:py-28">
        <div className="max-w-3xl">
          <h1 className="font-display text-5xl font-light leading-[1.03] tracking-[-0.025em] text-[#FEFFFF] sm:text-7xl lg:text-[5.25rem]">
            Recovery,{" "}
            <span className="italic font-normal text-[#D6C296]">Up Close.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base font-light leading-[1.75] tracking-[0.01em] text-[#E6EFEF]/92 sm:text-xl">
            We listen to your pain, understand its root cause and guide you
            through personalised rehabilitation — helping you move, work and
            live better.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#D6C296]/55 bg-[#053D42]/65 px-8 py-4 text-sm font-medium tracking-[0.06em] uppercase text-[#FEFFFF] backdrop-blur-md transition hover:border-[#D6C296] hover:bg-[#A47C34]"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile-Only Bottom Editorial Strip */}
      <div className="relative z-10 border-t border-[#FEFFFF]/15 bg-[#023A3E]/75 px-5 py-4 backdrop-blur-md sm:hidden">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D6C296]">
          {BRAND.city}, Tamil Nadu
        </p>
        <p className="mt-1 text-xs font-medium text-[#E6EFEF]/90">
          {BRAND.philosophy}
        </p>
      </div>
    </section>
  );
}
