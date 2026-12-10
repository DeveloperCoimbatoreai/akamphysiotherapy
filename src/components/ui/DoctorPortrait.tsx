import React from "react";
import Image from "next/image";

interface DoctorPortraitProps {
  name: string;
  initials: string;
  photoSrc?: string;
}

export function DoctorPortrait({
  name,
  initials,
  photoSrc,
}: DoctorPortraitProps) {
  if (photoSrc) {
    return (
      <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl bg-[#E6EFEF]">
        <Image
          src={photoSrc}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover object-top"
        />
      </div>
    );
  }

  // Dignified monogram clinical emblem (never renders a fabricated portrait)
  return (
    <div
      className="relative flex aspect-[4/3.6] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#0A4145]/15 bg-gradient-to-br from-[#0A4145] via-[#053D42] to-[#134649] p-6 text-[#F5F6F6]"
      aria-label={`${name} clinical profile monogram`}
    >
      {/* Subtle sanctuary arch lines */}
      <svg
        viewBox="0 0 260 220"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        aria-hidden="true"
      >
        <path
          d="M40 220V95C40 48 82 18 130 18C178 18 220 48 220 95V220"
          stroke="#D6C296"
          strokeWidth="1.5"
          fill="none"
        />
        <circle
          cx="130"
          cy="108"
          r="66"
          stroke="#E6EFEF"
          strokeWidth="1"
          strokeDasharray="4 6"
          fill="none"
        />
      </svg>

      <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-[#D6C296]/45 bg-[#F5F6F6]/10 backdrop-blur-sm">
        <span className="font-display text-3xl font-semibold tracking-wider text-[#F5F6F6]">
          {initials}
        </span>
      </div>
      <span className="relative z-10 mt-4 rounded-full border border-[#D6C296]/35 bg-[#053D42]/60 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#D6C296]">
        AKAM Clinical Specialist
      </span>
    </div>
  );
}
