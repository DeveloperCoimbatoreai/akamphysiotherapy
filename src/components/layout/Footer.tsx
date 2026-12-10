import React from "react";
import Link from "next/link";
import { MapPin, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { AkamLogo } from "@/components/brand/AkamLogo";
import { BRAND, SERVICES } from "@/data/akam";

export function Footer() {
  return (
    <footer className="bg-[#053D42] text-[#F5F6F6]">
      <div className="akam-container py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="space-y-5 lg:col-span-4">
            <Link href="/" className="group inline-block">
              <AkamLogo variant="light" />
            </Link>
            <p className="font-display text-xl font-medium leading-snug text-[#F5F6F6]">
              {BRAND.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#D6C296]/90">
              {BRAND.storyChain}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2C595C]/35 bg-[#0A4145]/45 px-4 py-1.5 text-xs font-medium tracking-wide text-[#E6EFEF]">
              {BRAND.philosophy}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6C296]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[#F5F6F6]/85 transition hover:text-[#D6C296]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[#F5F6F6]/85 transition hover:text-[#D6C296]"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-[#F5F6F6]/85 transition hover:text-[#D6C296]"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/doctors"
                  className="text-[#F5F6F6]/85 transition hover:text-[#D6C296]"
                >
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#F5F6F6]/85 transition hover:text-[#D6C296]"
                >
                  Contact &amp; Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6C296]">
              Rehabilitation Care
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-[#F5F6F6]/85 transition hover:text-[#D6C296]"
                  >
                    <span className="font-mono text-xs text-[#2C595C]">
                      {service.number}
                    </span>
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6C296]">
              Visit &amp; Connect
            </h2>
            <div className="mt-4 space-y-4 text-sm text-[#F5F6F6]/90">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A47C34]" />
                <span>{BRAND.location}</span>
              </div>

              <div className="space-y-2">
                <a
                  href={BRAND.phoneHref}
                  className="flex items-center gap-3 font-semibold text-[#F5F6F6] transition hover:text-[#D6C296]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#A47C34]" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
                <a
                  href={BRAND.secondaryPhoneHref}
                  className="flex items-center gap-3 font-semibold text-[#F5F6F6] transition hover:text-[#D6C296]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#A47C34]" />
                  <span>{BRAND.secondaryPhoneDisplay}</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <Link
                  href="/contact#appointment-form"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#A47C34] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#8B6728]"
                >
                  <span>Book Appointment</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#2C595C]/45 px-4 py-2 text-xs font-semibold text-[#E6EFEF] transition hover:bg-[#0A4145]/50"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#D6C296]/75 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p>Sundarapuram, Coimbatore · Functional Rehabilitation &amp; Pain Relief</p>
        </div>
      </div>
    </footer>
  );
}
