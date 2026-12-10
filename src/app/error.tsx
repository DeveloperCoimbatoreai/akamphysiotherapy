"use client";

import React from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { BRAND } from "@/data/akam";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="akam-section">
      <div className="akam-container">
        <div className="akam-card mx-auto max-w-xl p-8 text-center sm:p-10">
          <h1 className="font-display text-2xl font-semibold text-[#072B2E] sm:text-3xl">
            Something went wrong while loading this view.
          </h1>
          <p className="mt-3 text-sm text-[#3F5B5D]">
            Please try refreshing this section, or reach AKAM Physiotherapy Centre
            directly on{" "}
            <a
              href={BRAND.phoneHref}
              className="font-semibold text-[#0A4145] underline"
            >
              {BRAND.phoneDisplay}
            </a>
            .
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-full bg-[#0A4145] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#053D42]"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Try Again</span>
            </button>
            <Link
              href="/"
              className="rounded-full border border-[#0A4145]/20 px-5 py-2.5 text-sm font-semibold text-[#0A4145]"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
