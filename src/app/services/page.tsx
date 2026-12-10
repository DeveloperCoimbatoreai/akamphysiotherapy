import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { BRAND, DOCTORS, EDITORIAL_ARTICLES } from "@/data/akam";
import {
  FourStepProcessInteractive,
  ServicesHeroInteractive,
  SixServicesInteractive,
} from "@/components/services/ServicesInteractive";
import { DoctorCard } from "@/components/ui/DoctorCard";
import { EditorialGrid } from "@/components/ui/EditorialGrid";

export const metadata: Metadata = {
  title: "Services & Treatment Process",
  description:
    "Explore AKAM Physiotherapy Centre's four-step root-cause treatment process and six specialised services: MSK Pain Relief, Ortho Rehab, Neuro Rehab, Cardio Pulmonary Rehab, Geriatric Care, and Fitness.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Section A — Hero with Scroll-Linked 3D Model */}
      <ServicesHeroInteractive />

      {/* Section B — Our Four-Step Process */}
      <FourStepProcessInteractive />

      {/* Section C — Our Six Services */}
      <SixServicesInteractive />

      {/* Blog-Style Editorial Cards */}
      <section className="akam-section bg-white">
        <div className="akam-container">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
              Movement Insights
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#072B2E] sm:text-4xl">
              Learn Why Personalised Care Works
            </h2>
          </div>

          <div className="mt-10">
            <EditorialGrid articles={EDITORIAL_ARTICLES.slice(0, 3)} />
          </div>
        </div>
      </section>

      {/* Section D — Our Doctors */}
      <section className="akam-section bg-[#F5F6F6]">
        <div className="akam-container">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
              Our Doctors
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#072B2E] sm:text-4xl">
              Specialists Who Listen First
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {DOCTORS.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>

      {/* Section E — Our Promise */}
      <section className="akam-section bg-[#0A4145] text-[#F5F6F6]">
        <div className="akam-container text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D6C296]">
            Our Promise
          </span>
          <p className="mt-4 font-mono text-sm font-semibold uppercase tracking-[0.15em] text-[#E6EFEF] sm:text-base">
            {BRAND.philosophy}
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-[#F5F6F6] sm:text-5xl">
            {BRAND.tagline}
          </h2>
          <div className="mt-8">
            <Link
              href="/contact#appointment-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#A47C34] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#8B6728]"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Book Your Appointment</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
