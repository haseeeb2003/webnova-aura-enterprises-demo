import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth/admin-guard";
import {
  deleteEnquiry,
  listEnquiries,
  updateEnquiryStatus,
} from "@/lib/cms/repository";

const PatchEnquirySchema = z.object({
  id: z.string().trim().min(1, "Enquiry id is required."),
  status: z.enum(["new", "in_progress", "closed"]),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const enquiries = await listEnquiries();
    return NextResponse.json({ ok: true, enquiries });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to retrieve enquiries.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = PatchEnquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message || "Valid enquiry id and status are required.";
    return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
  }

  try {
    await updateEnquiryStatus(parsed.data.id, parsed.data.status);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update enquiry status.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let id = new URL(request.url).searchParams.get("id")?.trim() || "";
  if (!id) {
    try {
      const body = (await request.json()) as { id?: string };
      id = body.id?.trim() || "";
    } catch {
      // No JSON body provided
    }
  }

  if (!id) {
    return NextResponse.json(
      { ok: false, error: "Enquiry id is required." },
      { status: 400 }
    );
  }

  try {
    await deleteEnquiry(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to delete enquiry.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
