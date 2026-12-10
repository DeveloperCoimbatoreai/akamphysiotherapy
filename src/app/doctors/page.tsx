import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { BRAND, DOCTORS } from "@/data/akam";
import { DoctorCard } from "@/components/ui/DoctorCard";

export const metadata: Metadata = {
  title: "Our Doctors",
  description:
    "Meet Dr. V.C. Agathian PT and Dr. Karthika Moorthy PT at AKAM Physiotherapy Centre, Sundarapuram, Coimbatore — 5+ Years Experience in Listening, Treating & Making People Fit For Life.",
};

export default function DoctorsPage() {
  return (
    <>
      <section className="border-b border-[#0A4145]/10 bg-gradient-to-b from-[#F5F6F6] to-[#EBEFEF]/55 py-16 sm:py-22">
        <div className="akam-container">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
              Our Doctors
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-[#072B2E] sm:text-5xl">
              Clinical Expertise Guided By Genuine Listening.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#3F5B5D] sm:text-lg">
              {BRAND.combinedDoctorsStatement}
            </p>
          </div>
        </div>
      </section>

      <section className="akam-section bg-[#F5F6F6]">
        <div className="akam-container">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {DOCTORS.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} detailed />
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-[#0A4145]/15 bg-[#0A4145] p-8 text-center text-[#F5F6F6] sm:p-12">
            <p className="font-display text-2xl font-semibold leading-snug sm:text-3xl">
              &ldquo;{BRAND.combinedDoctorsStatement}&rdquo;
            </p>
            <p className="mt-3 text-sm text-[#D6C296]">{BRAND.tagline}</p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact#appointment-form"
                className="inline-flex items-center gap-2 rounded-full bg-[#A47C34] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#8B6728]"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Book Appointment</span>
              </Link>
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#F5F6F6]/30 bg-white/10 px-6 py-3 text-sm font-semibold text-[#F5F6F6] transition hover:bg-white/20"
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
