import { NextResponse } from "next/server";

interface AppointmentPayload {
  patientName?: string;
  phone?: string;
  email?: string;
  preferredDate?: string;
  preferredTime?: string;
  serviceRequired?: string;
  concern?: string;
}

function cleanPhone(raw: string): string {
  return raw.replace(/[\s\-()+]/g, "");
}

export async function POST(request: Request) {
  let body: AppointmentPayload;
  try {
    body = (await request.json()) as AppointmentPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const errors: Record<string, string> = {};
  const patientName = (body.patientName || "").trim();
  const phone = (body.phone || "").trim();
  const email = (body.email || "").trim();
  const preferredDate = (body.preferredDate || "").trim();
  const preferredTime = (body.preferredTime || "").trim();
  const serviceRequired = (body.serviceRequired || "").trim();
  const concern = (body.concern || "").trim();

  if (patientName.length < 2) {
    errors.patientName = "Please enter the patient's full name.";
  }

  const digits = cleanPhone(phone);
  if (!/^\d{10,13}$/.test(digits)) {
    errors.phone = "Please enter a valid 10-digit mobile number.";
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!preferredDate) {
    errors.preferredDate = "Please select a preferred appointment date.";
  }

  if (!preferredTime) {
    errors.preferredTime = "Please choose a preferred time window.";
  }

  if (!serviceRequired) {
    errors.serviceRequired = "Please choose the service required.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted appointment fields.",
        fieldErrors: errors,
      },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.APPOINTMENT_WEBHOOK_URL;
  const sanitizedPayload = {
    patientName,
    phone,
    email: email || undefined,
    preferredDate,
    preferredTime,
    serviceRequired,
    concern: concern || undefined,
    clinic: "AKAM Physiotherapy Centre",
    location: "Sundarapuram, Coimbatore",
    receivedAt: new Date().toISOString(),
  };

  if (webhookUrl) {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (process.env.APPOINTMENT_WEBHOOK_SECRET) {
        headers["Authorization"] = `Bearer ${process.env.APPOINTMENT_WEBHOOK_SECRET}`;
      }

      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(sanitizedPayload),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Appointment server could not process the request right now. Please send via WhatsApp or call 9488505059 / 9487720977.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        submitted: true,
        mode: "webhook",
        message:
          "Your appointment request has been submitted to AKAM Physiotherapy Centre. Our team will confirm your slot shortly.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to reach the appointment server right now. You can send these validated details directly via WhatsApp or call 9488505059 / 9487720977.",
        },
        { status: 502 }
      );
    }
  }

  // Honest handoff when no backend webhook is configured
  return NextResponse.json({
    ok: true,
    submitted: false,
    mode: "whatsapp_handoff",
    message:
      "Your details are validated. No online clinic server is currently connected, so please click below to send this request directly on WhatsApp or call 9488505059 / 9487720977.",
  });
}
