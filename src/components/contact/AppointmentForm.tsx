"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BRAND, SERVICES } from "@/data/akam";

interface FormState {
  patientName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  serviceRequired: string;
  concern: string;
}

interface SubmissionResult {
  submitted: boolean;
  mode: "webhook" | "whatsapp_handoff";
  message: string;
}

const TIME_SLOTS = [
  "Morning (9:00 AM – 12:00 PM)",
  "Afternoon (12:00 PM – 4:00 PM)",
  "Evening (4:00 PM – 8:00 PM)",
];

export function AppointmentForm() {
  const searchParams = useSearchParams();

  const [form, setForm] = useState<FormState>({
    patientName: "",
    phone: "",
    email: "",
    preferredDate: "",
    preferredTime: TIME_SLOTS[0],
    serviceRequired: SERVICES[0].title,
    concern: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
    const preselectedService = searchParams.get("service");
    if (preselectedService) {
      const match = SERVICES.find(
        (s) =>
          s.title.toLowerCase() === preselectedService.toLowerCase() ||
          s.slug.toLowerCase() === preselectedService.toLowerCase()
      );
      if (match) {
        setForm((prev) => ({ ...prev, serviceRequired: match.title }));
      }
    }
  }, [searchParams]);

  function validate(): Record<string, string> {
    const next: Record<string, string> = {};
    if (form.patientName.trim().length < 2) {
      next.patientName = "Please enter the patient's full name.";
    }
    const digits = form.phone.replace(/[\s\-()+]/g, "");
    if (!/^\d{10,13}$/.test(digits)) {
      next.phone = "Please enter a valid 10-digit phone number.";
    }
    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.preferredDate) {
      next.preferredDate = "Please select a preferred appointment date.";
    }
    if (!form.preferredTime) {
      next.preferredTime = "Please choose a preferred time window.";
    }
    if (!form.serviceRequired) {
      next.serviceRequired = "Please select a service.";
    }
    return next;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    setResult(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setServerError(
          data.error ||
            "Please review the form details or call 9488505059 / 9487720977 directly."
        );
        return;
      }

      setResult({
        submitted: Boolean(data.submitted),
        mode: data.mode,
        message: data.message,
      });
    } catch {
      setServerError(
        "Unable to submit right now. Please call 9488505059 / 9487720977 or send via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function buildWhatsAppHref(): string {
    const lines = [
      "Hello AKAM Physiotherapy Centre, I would like to request an appointment:",
      `Patient Name: ${form.patientName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Preferred Date: ${form.preferredDate}`,
      `Preferred Time: ${form.preferredTime}`,
      `Service Required: ${form.serviceRequired}`,
      form.concern.trim() ? `Concern: ${form.concern.trim()}` : null,
    ].filter(Boolean);

    return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }

  return (
    <div id="appointment-form" className="akam-card scroll-mt-24 p-6 sm:p-8">
      <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#A47C34]">
        Book An Appointment
      </span>
      <h2 className="mt-2 font-display text-2xl font-semibold text-[#072B2E] sm:text-3xl">
        Request Your Evaluation Slot
      </h2>
      <p className="mt-2 text-sm text-[#3F5B5D]">
        Fill in your details below. We will validate your request and prepare a
        direct booking handoff.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="patientName"
              className="block text-sm font-semibold text-[#072B2E]"
            >
              Patient Name <span className="text-[#A47C34]">*</span>
            </label>
            <input
              id="patientName"
              name="patientName"
              type="text"
              required
              value={form.patientName}
              onChange={(e) =>
                setForm({ ...form, patientName: e.target.value })
              }
              placeholder="Enter full name"
              className="mt-1.5 w-full rounded-xl border border-[#0A4145]/20 bg-[#F5F6F6] px-4 py-3 text-sm text-[#072B2E] transition focus:border-[#0A4145] focus:bg-white focus:outline-none"
            />
            {errors.patientName && (
              <p className="mt-1.5 text-xs font-medium text-[#A47C34]">
                {errors.patientName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-semibold text-[#072B2E]"
            >
              Phone Number <span className="text-[#A47C34]">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="10-digit mobile number"
              className="mt-1.5 w-full rounded-xl border border-[#0A4145]/20 bg-[#F5F6F6] px-4 py-3 text-sm text-[#072B2E] transition focus:border-[#0A4145] focus:bg-white focus:outline-none"
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs font-medium text-[#A47C34]">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-[#072B2E]"
            >
              Email <span className="text-xs font-normal text-[#3F5B5D]">(optional)</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="name@example.com"
              className="mt-1.5 w-full rounded-xl border border-[#0A4145]/20 bg-[#F5F6F6] px-4 py-3 text-sm text-[#072B2E] transition focus:border-[#0A4145] focus:bg-white focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs font-medium text-[#A47C34]">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="serviceRequired"
              className="block text-sm font-semibold text-[#072B2E]"
            >
              Service Required <span className="text-[#A47C34]">*</span>
            </label>
            <select
              id="serviceRequired"
              name="serviceRequired"
              required
              value={form.serviceRequired}
              onChange={(e) =>
                setForm({ ...form, serviceRequired: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-[#0A4145]/20 bg-[#F5F6F6] px-4 py-3 text-sm text-[#072B2E] transition focus:border-[#0A4145] focus:bg-white focus:outline-none"
            >
              {SERVICES.map((service) => (
                <option key={service.slug} value={service.title}>
                  {service.number}. {service.title}
                </option>
              ))}
            </select>
            {errors.serviceRequired && (
              <p className="mt-1.5 text-xs font-medium text-[#A47C34]">
                {errors.serviceRequired}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="preferredDate"
              className="block text-sm font-semibold text-[#072B2E]"
            >
              Preferred Appointment Date <span className="text-[#A47C34]">*</span>
            </label>
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              min={minDate}
              required
              value={form.preferredDate}
              onChange={(e) =>
                setForm({ ...form, preferredDate: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-[#0A4145]/20 bg-[#F5F6F6] px-4 py-3 text-sm text-[#072B2E] transition focus:border-[#0A4145] focus:bg-white focus:outline-none"
            />
            {errors.preferredDate && (
              <p className="mt-1.5 text-xs font-medium text-[#A47C34]">
                {errors.preferredDate}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="preferredTime"
              className="block text-sm font-semibold text-[#072B2E]"
            >
              Preferred Time <span className="text-[#A47C34]">*</span>
            </label>
            <select
              id="preferredTime"
              name="preferredTime"
              required
              value={form.preferredTime}
              onChange={(e) =>
                setForm({ ...form, preferredTime: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-[#0A4145]/20 bg-[#F5F6F6] px-4 py-3 text-sm text-[#072B2E] transition focus:border-[#0A4145] focus:bg-white focus:outline-none"
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            {errors.preferredTime && (
              <p className="mt-1.5 text-xs font-medium text-[#A47C34]">
                {errors.preferredTime}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="concern"
            className="block text-sm font-semibold text-[#072B2E]"
          >
            Brief Description of Concern{" "}
            <span className="text-xs font-normal text-[#3F5B5D]">(optional)</span>
          </label>
          <textarea
            id="concern"
            name="concern"
            rows={3}
            value={form.concern}
            onChange={(e) => setForm({ ...form, concern: e.target.value })}
            placeholder="Share where you feel discomfort or what movement feels difficult..."
            className="mt-1.5 w-full rounded-xl border border-[#0A4145]/20 bg-[#F5F6F6] px-4 py-3 text-sm text-[#072B2E] transition focus:border-[#0A4145] focus:bg-white focus:outline-none"
          />
        </div>

        {serverError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-[#A47C34]/35 bg-[#F7F1E3] p-4 text-sm text-[#8B6728]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#A47C34] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#8B6728] disabled:opacity-65 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Validating Request...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Validate &amp; Continue</span>
            </>
          )}
        </button>
      </form>

      {/* Honest Submission / WhatsApp Handoff Outcome */}
      {result && (
        <div
          role="status"
          className={`mt-6 rounded-2xl border p-5 ${
            result.submitted
              ? "border-[#0A4145]/30 bg-[#E6EFEF]/70"
              : "border-[#0A4145]/25 bg-[#F5F6F6]"
          }`}
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0A4145]" />
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#072B2E]">
                {result.submitted
                  ? "Appointment Request Submitted"
                  : "Details Validated — Complete Via WhatsApp Or Phone"}
              </p>
              <p className="text-sm leading-relaxed text-[#3F5B5D]">
                {result.message}
              </p>
              {!result.submitted && (
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0A4145] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#053D42]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Appointment via WhatsApp</span>
                  </a>
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-[#0A4145]/25 bg-white px-5 py-2.5 text-xs font-semibold text-[#0A4145] transition hover:bg-[#E6EFEF]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {BRAND.phoneDisplay}</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
