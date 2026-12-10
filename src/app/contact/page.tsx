import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND } from "@/data/akam";
import { AppointmentForm } from "@/components/contact/AppointmentForm";

export const metadata: Metadata = {
  title: "Contact & Appointment",
  description:
    "Book an appointment at AKAM Physiotherapy Centre in Sundarapuram, Coimbatore. Call 9488505059 or 9487720977, or send your appointment request via WhatsApp.",
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-[#0A4145]/10 bg-gradient-to-b from-[#F5F6F6] to-[#EBEFEF]/55 py-16 sm:py-22">
        <div className="akam-container">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
              Contact &amp; Appointment
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-[#072B2E] sm:text-5xl">
              Fix Appointment.{" "}
              <span className="text-[#0A4145]">Begin Functional Recovery.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#3F5B5D] sm:text-lg">
              Reach out to {BRAND.name} in {BRAND.city}. Speak directly with our
              team or request a preferred evaluation slot online.
            </p>
          </div>
        </div>
      </section>

      <section className="akam-section bg-[#F5F6F6]">
        <div className="akam-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Direct Contact & Location Column */}
            <div className="space-y-6 lg:col-span-5">
              <div className="akam-card p-6 sm:p-8">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#A47C34]">
                  Clinic Details
                </span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#072B2E]">
                  {BRAND.name}
                </h2>

                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6EFEF] text-[#0A4145]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#072B2E]">Location</p>
                      <p className="mt-0.5 text-[#3F5B5D]">{BRAND.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7F1E3] text-[#A47C34]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#072B2E]">
                        Phone Appointment Desk
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                        <a
                          href={BRAND.phoneHref}
                          className="inline-block text-base font-semibold text-[#0A4145] underline-offset-4 hover:underline"
                        >
                          {BRAND.phoneDisplay}
                        </a>
                        <a
                          href={BRAND.secondaryPhoneHref}
                          className="inline-block text-base font-semibold text-[#0A4145] underline-offset-4 hover:underline"
                        >
                          {BRAND.secondaryPhoneDisplay}
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6EFEF] text-[#0A4145]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#072B2E]">
                        Appointment Timings
                      </p>
                      <p className="mt-0.5 text-[#3F5B5D]">
                        Morning: 7:00 AM – 1:00 PM
                      </p>
                      <p className="text-[#3F5B5D]">
                        Evening: 3:00 PM – 7:00 PM
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3 border-t border-[#0A4145]/10 pt-6">
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0A4145] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#053D42]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call {BRAND.phoneDisplay}</span>
                  </a>

                  <a
                    href={`https://wa.me/${BRAND.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0A4145]/25 bg-white px-5 py-2.5 text-xs font-semibold text-[#0A4145] transition hover:bg-[#E6EFEF]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#A47C34]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Verified Location Card (no fabricated street address or coordinates) */}
              <div className="akam-card p-6 sm:p-8">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0A4145]">
                  Area &amp; Directions
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#072B2E]">
                  Sundarapuram, Coimbatore
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3F5B5D]">
                  AKAM Physiotherapy Centre serves patients across Sundarapuram
                  and surrounding areas of Coimbatore. Call{" "}
                  <a
                    href={BRAND.phoneHref}
                    className="font-semibold text-[#0A4145] underline"
                  >
                    {BRAND.phoneDisplay}
                  </a>{" "}
                  for exact landmark directions before your visit.
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sundarapuram%2C+Coimbatore%2C+Tamil+Nadu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A47C34] hover:underline"
                >
                  <span>View Sundarapuram, Coimbatore on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Appointment Form Column */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="akam-card p-8 text-sm text-[#3F5B5D]">
                    Loading appointment form...
                  </div>
                }
              >
                <AppointmentForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
