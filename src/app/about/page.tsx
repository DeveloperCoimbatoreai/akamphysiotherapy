import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { BRAND, DOCTORS, EDITORIAL_ARTICLES } from "@/data/akam";
import { DoctorCard } from "@/components/ui/DoctorCard";
import { EditorialGrid } from "@/components/ui/EditorialGrid";
import { RevealSection } from "@/components/ui/RevealSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Healing Starts At Home. Healing Starts At AKAM. Learn how AKAM Physiotherapy Centre in Sundarapuram, Coimbatore listens first, finds the root cause, and restores functional movement.",
};

const APPROACH_SECTIONS = [
  {
    number: "01",
    title: "We Listen First.",
    description:
      "Every person arrives with a unique story. We take unhurried time to hear how your pain started, what daily tasks it interrupts, and what getting back to normal looks like for you.",
    image: "/images/clinic-consultation.jpg",
    imageAlt: "Physiotherapist listening attentively during consultation",
  },
  {
    number: "02",
    title: "We Find The Root Cause.",
    description:
      "Pain rarely tells the full story on its own. We examine joint mobility, movement habits, and muscular balance together so we address what is truly causing the strain.",
    image: "/images/story-pain.jpg",
    imageAlt: "Understanding everyday movement pain and mechanical root causes",
  },
  {
    number: "03",
    title: "We Explain Clearly.",
    description:
      "Complex medical jargon only creates worry. We explain what we observe in simple, honest words so you feel informed and confident at every step.",
    image: "/images/rehab-exercise.jpg",
    imageAlt: "Clear guided physiotherapy explanation during one-on-one care",
  },
  {
    number: "04",
    title: "We Make You Fit For Life.",
    description:
      "Temporary pain relief is never enough. Through Functional Rehabilitation and customised home-friendly exercises, we help you walk, sit, work, and live your normal life again.",
    image: "/images/story-better-life.svg",
    imageAlt: "Confident movement and functional strength for everyday life",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero & Story */}
      <section className="border-b border-[#0A4145]/10 bg-gradient-to-b from-[#F5F6F6] to-[#EBEFEF]/50 py-16 sm:py-24">
        <div className="akam-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
                About AKAM Physiotherapy Centre
              </span>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.12] text-[#072B2E] sm:text-5xl">
                {BRAND.tagline}
              </h1>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#3F5B5D] sm:text-lg">
                <p>
                  At AKAM Physiotherapy, Sundarapuram, Coimbatore, we believe
                  treatment starts with listening.
                </p>
                <p>
                  We listen to your full story, find the real root cause of your
                  pain, and explain it to you in simple words.
                </p>
                <p className="font-medium text-[#072B2E]">
                  We don&apos;t just give pain relief. We help you walk, sit,
                  work and live your normal life again through Functional
                  Rehabilitation.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3.6] overflow-hidden rounded-3xl border border-[#0A4145]/15 shadow-md">
                <Image
                  src="/images/clinic-consultation.jpg"
                  alt="Consultation inside AKAM Physiotherapy Centre in Sundarapuram, Coimbatore"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-[#0A4145] py-14 text-[#F5F6F6]">
        <div className="akam-container text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#D6C296]">
            Our Treatment Philosophy
          </span>
          <p className="mt-4 font-display text-2xl font-semibold tracking-wide text-[#F5F6F6] sm:text-4xl">
            {BRAND.philosophyUpper}
          </p>
        </div>
      </section>

      {/* Four Editorial Approach Sections */}
      <section className="akam-section bg-[#F5F6F6]">
        <div className="akam-container">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
              Our Approach
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#072B2E] sm:text-4xl">
              {BRAND.storyChain}
            </h2>
          </div>

          <div className="mt-12 space-y-10">
            {APPROACH_SECTIONS.map((item, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <RevealSection key={item.number}>
                  <article className="akam-card overflow-hidden p-6 sm:p-8">
                    <div
                      className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-12 ${
                        reverse ? "lg:[&>*:first-child]:order-2" : ""
                      }`}
                    >
                      <div className="lg:col-span-5">
                        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#EBEFEF]">
                          <Image
                            src={item.image}
                            alt={item.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 440px"
                            className="object-cover"
                          />
                        </div>
                      </div>

                      <div className="lg:col-span-7">
                        <span className="font-mono text-xs font-semibold text-[#A47C34]">
                          APPROACH {item.number}
                        </span>
                        <h3 className="mt-2 font-display text-2xl font-semibold text-[#072B2E] sm:text-3xl">
                          {item.title}
                        </h3>
                        <p className="mt-4 text-base leading-relaxed text-[#3F5B5D]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet the Founders / Doctors */}
      <section className="akam-section bg-[#EBEFEF]/55">
        <div className="akam-container">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
              Meet The Founders &amp; Doctors
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#072B2E] sm:text-4xl">
              Clinical Care Rooted In Listening And Clarity
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {DOCTORS.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} detailed />
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-[#0A4145]/18 bg-white p-6 text-center sm:p-8">
            <p className="font-display text-xl font-semibold text-[#0A4145] sm:text-2xl">
              {BRAND.combinedDoctorsStatement}
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Movement Cards */}
      <section className="akam-section bg-white">
        <div className="akam-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
                Patient Education
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#072B2E] sm:text-4xl">
                Understanding Recovery At Home
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A4145] hover:text-[#A47C34]"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10">
            <EditorialGrid articles={EDITORIAL_ARTICLES.slice(0, 3)} />
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact#appointment-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#A47C34] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#8B6728]"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Book Your Evaluation</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
