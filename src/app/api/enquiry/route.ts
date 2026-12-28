import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { createEnquiry } from "@/lib/cms/repository";

const EnquiryPayloadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be between 2 and 140 characters.")
    .max(140, "Full name must be between 2 and 140 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number cannot exceed 40 characters.")
    .optional()
    .default(""),
  serviceInterest: z
    .string()
    .trim()
    .min(2, "Please select a service of interest.")
    .max(140, "Service interest cannot exceed 140 characters."),
  timeline: z
    .string()
    .trim()
    .max(100, "Timeline cannot exceed 100 characters.")
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(10, "Project message must be at least 10 characters.")
    .max(4000, "Project message cannot exceed 4000 characters."),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message: "You must accept the demonstration privacy notice to submit an enquiry.",
    }),
  }),
  websiteHoneypot: z.string().optional().default(""),
});

export async function GET() {
  return NextResponse.json(
    {
      ok: false,
      error:
        "Forbidden: Enquiry submissions are strictly private and accessible only to authenticated site owners.",
    },
    { status: 403 }
  );
}

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== "object") {
    return NextResponse.json(
      { ok: false, error: "Request body must be a JSON object." },
      { status: 400 }
    );
  }

  const honeypotValue = (rawBody as Record<string, unknown>).websiteHoneypot;
  if (typeof honeypotValue === "string" && honeypotValue.trim().length > 0) {
    // Honeypot triggered: silently discard automated bot spam without writing to storage
    return NextResponse.json(
      {
        ok: true,
        spamFiltered: true,
        emailNotificationSent: false,
        notice:
          "Enquiry saved securely to the Owner Dashboard database. Outbound email alerts are not configured in zero-budget demo mode.",
      },
      { status: 200 }
    );
  }

  const parsed = EnquiryPayloadSchema.safeParse(rawBody);
  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    const firstIssue = parsed.error.issues[0]?.message || "Please check all form fields.";
    return NextResponse.json(
      {
        ok: false,
        error: firstIssue,
        fieldErrors: flattened.fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const enquiry = await createEnquiry({
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      serviceInterest: parsed.data.serviceInterest,
      timeline: parsed.data.timeline,
      message: parsed.data.message,
      consentAccepted: parsed.data.consentAccepted,
    });

    return NextResponse.json(
      {
        ok: true,
        enquiry,
        emailNotificationSent: false,
        notice:
          "Enquiry saved securely to the Owner Dashboard database. Outbound email alerts are not configured in zero-budget demo mode.",
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to save enquiry. Please try again.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
