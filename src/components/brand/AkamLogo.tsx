import React from "react";
import Image from "next/image";

interface AkamLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

export function AkamLogo({
  variant = "dark",
  compact = false,
  className = "",
}: AkamLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span
        className={`relative flex h-12 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-[#0A4145] shadow-xs transition-transform duration-300 group-hover:scale-[1.03] ${
          isLight ? "border-[#A47C34]/50" : "border-[#0A4145]/20"
        }`}
      >
        <Image
          src="/brand/akam-logo-official.jpg"
          alt="AKAM Physiotherapy Centre Logo"
          fill
          sizes="56px"
          className="object-contain p-0.5"
          priority
        />
      </span>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-xl font-semibold tracking-[0.14em] ${
              isLight ? "text-[#FEFFFF]" : "text-[#0A4145]"
            }`}
          >
            AKAM
          </span>
          <span
            className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${
              isLight ? "text-[#A47C34]" : "text-[#A47C34]"
            }`}
          >
            Physiotherapy Centre
          </span>
        </span>
      )}
    </span>
  );
}
