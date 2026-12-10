import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Compass,
  Ear,
  HeartHandshake,
  MessageSquareText,
  Phone,
  Sparkles,
} from "lucide-react";
import {
  BRAND,
  DOCTORS,
  EDITORIAL_ARTICLES,
  SERVICES,
} from "@/data/akam";
import { HeroInteractive } from "@/components/home/HeroInteractive";
import { PainIdentificationSection } from "@/components/home/PainIdentificationSection";
import { DoctorCard } from "@/components/ui/DoctorCard";
import { EditorialGrid } from "@/components/ui/EditorialGrid";
import { RevealSection } from "@/components/ui/RevealSection";

export const metadata: Metadata = {
  title: `${BRAND.name} | Sundarapuram, Coimbatore`,
  description: BRAND.heroSupporting,
};

const WHY_CHOOSE_PILLARS = [
  {
    icon: Ear,
    title: "We Listen First",
    description:
      "You are never rushed. We hear your full story—how pain started, what worsens it, and what daily movements matter most to you.",
  },
  {
    icon: Compass,
    title: "Root Cause Focus",
    description:
      "Instead of masking symptoms temporarily, we evaluate joint mechanics, posture, and muscle balance to uncover why pain keeps returning.",
  },
  {
    icon: MessageSquareText,
    title: "Simple, Clear Words",
    description:
      "We explain your condition in plain, reassuring language—giving you clarity, not confusion.",
  },
  {
    icon: HeartHandshake,
    title: "Personalised Functional Rehab",
    description:
      "One-on-one care and customised exercises designed exclusively for your body, so you walk, work, and live comfortably again.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero — Recovery, Up Close */}
      <HeroInteractive />

      {/* 2. Introduction to AKAM */}
      <section className="akam-section bg-[#F5F6F6]">
        <div className="akam-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <RevealSection className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#0A4145]/15 shadow-sm">
                <Image
                  src="/images/clinic-consultation.jpg"
                  alt="Consultation inside AKAM Physiotherapy Centre in Sundarapuram, Coimbatore"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
            </RevealSection>

            <RevealSection delay={0.08} className="lg:col-span-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
                Introduction to AKAM
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#072B2E] sm:text-4xl">
                Treatment Starts With Listening.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3F5B5D]">
                At AKAM Physiotherapy, Sundarapuram, Coimbatore, we believe
                meaningful recovery begins with genuine conversation. Before any
                exercise or manual therapy begins, we take time to understand your
                story, your home routine, and the movements you want back.
              </p>
              <p className="mt-4 rounded-2xl border border-[#0A4145]/15 bg-[#E6EFEF]/55 px-5 py-4 text-sm font-semibold text-[#0A4145]">
                {BRAND.storyChain}
              </p>
              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A4145] transition hover:text-[#A47C34]"
                >
                  <span>Read Our Philosophy</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* 3. Interactive Human Body — Pain Identification */}
      <PainIdentificationSection />

      {/* 4. Why Choose AKAM? */}
      <section className="akam-section bg-white">
        <div className="akam-container">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
              Why Choose AKAM?
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#072B2E] sm:text-4xl">
              Personalised Care Built Around Clarity And Real Recovery.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <RevealSection key={pillar.title} delay={idx * 0.06}>
                  <div className="flex h-full flex-col rounded-3xl border border-[#0A4145]/12 bg-[#F5F6F6] p-4 transition hover:border-[#0A4145]/30 sm:p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0A4145] text-[#F5F6F6] sm:h-11 sm:w-11">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-[#072B2E] sm:mt-5 sm:text-xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#3F5B5D] sm:mt-2.5 sm:text-sm">
                      {pillar.description}
                    </p>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Featured Services */}
      <section className="akam-section bg-[#F5F6F6]">
        <div className="akam-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
                Clinical Care
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#072B2E] sm:text-4xl">
                Six Specialised Rehabilitation Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-[#0A4145]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#0A4145] transition hover:bg-[#E6EFEF]"
            >
              <span>All Services &amp; 3D Views</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <RevealSection key={service.slug} delay={idx * 0.04}>
                <article className="akam-card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#0A4145]/30">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EBEFEF]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-semibold text-[#072B2E]">
                      {service.title}
                    </h3>
                    {service.tagline && (
                      <p className="mt-1 text-xs font-semibold text-[#A47C34]">
                        &ldquo;{service.tagline}&rdquo;
                      </p>
                    )}
                    <p className="mt-2.5 text-sm leading-relaxed text-[#3F5B5D]">
                      {service.shortDescription}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {service.conditions.slice(0, 4).map((c) => (
                        <span
                          key={c}
                          className="rounded-full bg-[#E6EFEF]/80 px-2.5 py-1 text-[11px] font-medium text-[#0A4145]"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#0A4145]/10">
                      <Link
                        href={`/services#${service.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A4145] transition group-hover:text-[#A47C34]"
                      >
                        <span>Explore Service</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Patient Education Cards */}
      <section className="akam-section bg-white">
        <div className="akam-container">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
              Movement Journal
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#072B2E] sm:text-4xl">
              Clear Guides On Pain &amp; Functional Recovery
            </h2>
          </div>

          <div className="mt-10">
            <EditorialGrid articles={EDITORIAL_ARTICLES.slice(0, 3)} />
          </div>
        </div>
      </section>

      {/* 7. Meet Our Doctors */}
      <section className="akam-section bg-[#EBEFEF]/55">
        <div className="akam-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
                Meet Our Doctors
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#072B2E] sm:text-4xl">
                {BRAND.combinedDoctorsStatement}
              </h2>
            </div>
            <Link
              href="/doctors"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A4145] hover:text-[#A47C34]"
            >
              <span>Full Doctor Profiles</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {DOCTORS.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Our Promise + Appointment CTA */}
      <section className="akam-section bg-[#0A4145] text-[#F5F6F6]">
        <div className="akam-container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D6C296]/35 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D6C296]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Our Promise</span>
            </span>

            <p className="mt-6 font-mono text-sm font-semibold uppercase tracking-[0.16em] text-[#D6C296] sm:text-base">
              {BRAND.philosophyUpper}
            </p>

            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-[#F5F6F6] sm:text-5xl">
              {BRAND.tagline}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#E6EFEF]/90">
              Take your first step in Sundarapuram, Coimbatore. We will listen
              carefully, uncover the root cause, and guide you back to confident
              everyday movement.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact#appointment-form"
                className="inline-flex items-center gap-2 rounded-full bg-[#A47C34] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#8B6728]"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Book Appointment</span>
              </Link>
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#F5F6F6]/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-[#F5F6F6] transition hover:bg-white/20"
              >
                <Phone className="h-4 w-4" />
                <span>Call {BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
