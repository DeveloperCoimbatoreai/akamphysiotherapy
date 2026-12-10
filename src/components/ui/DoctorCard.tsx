import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { DoctorProfile } from "@/data/akam";
import { DoctorPortrait } from "./DoctorPortrait";

interface DoctorCardProps {
  doctor: DoctorProfile;
  detailed?: boolean;
}

export function DoctorCard({ doctor, detailed = false }: DoctorCardProps) {
  return (
    <article className="akam-card group flex h-full flex-col overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:border-[#0A4145]/30 hover:shadow-[0_20px_44px_-22px_rgba(19,78,74,0.22)] sm:p-7">
      <DoctorPortrait
        name={doctor.name}
        initials={doctor.initials}
        photoSrc={doctor.photoSrc}
      />

      <div className="mt-6 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[#E6EFEF] px-3 py-1 text-xs font-semibold text-[#0A4145]">
            {doctor.experience}
          </span>
          <span className="text-xs font-medium text-[#A47C34]">
            AKAM Physiotherapy
          </span>
        </div>

        <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#072B2E]">
          {doctor.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-[#3F5B5D]">{doctor.title}</p>

        <blockquote className="mt-4 rounded-2xl border-l-2 border-[#A47C34] bg-[#F5F6F6] px-4 py-3 text-sm italic leading-relaxed text-[#072B2E]">
          &ldquo;{doctor.quote}&rdquo;
        </blockquote>

        {detailed && (
          <p className="mt-4 text-sm leading-relaxed text-[#3F5B5D]">
            {doctor.summary}
          </p>
        )}

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3F5B5D]">
            Areas of Expertise
          </p>
          <ul className="mt-3 space-y-2">
            {doctor.expertise.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-sm font-medium text-[#072B2E]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0A4145]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-4 border-t border-[#0A4145]/10">
          <Link
            href="/contact#appointment-form"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A4145] transition group-hover:text-[#A47C34]"
          >
            <span>Book Consultation</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
