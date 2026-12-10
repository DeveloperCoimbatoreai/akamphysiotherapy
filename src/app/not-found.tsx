import React from "react";
import Link from "next/link";
import { ArrowLeft, CalendarCheck } from "lucide-react";

export default function NotFound() {
  return (
    <section className="akam-section">
      <div className="akam-container">
        <div className="akam-card mx-auto max-w-2xl p-8 text-center sm:p-12">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#A47C34]">
            404 — Page Not Found
          </span>
          <h1 className="mt-4 font-display text-3xl font-semibold text-[#072B2E] sm:text-4xl">
            Let us guide you back to the right path.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#3F5B5D] sm:text-base">
            The page you are looking for is not available. You can return to our
            homepage, explore our six physiotherapy services, or book an
            appointment directly.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#0A4145]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0A4145] transition hover:bg-[#E6EFEF]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return Home</span>
            </Link>
            <Link
              href="/contact#appointment-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#A47C34] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#8B6728]"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Book Appointment</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
