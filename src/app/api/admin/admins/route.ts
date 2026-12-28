import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import {
  addAdminUser,
  getAdminSession,
  listAdminUsers,
  removeAdminUser,
} from "@/lib/auth/admin-guard";

const AddAdminSchema = z.object({
  email: z.string().trim().email("Please enter a valid administrator email."),
  role: z.enum(["owner", "admin"]).optional().default("admin"),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const admins = await listAdminUsers();
    return NextResponse.json({
      ok: true,
      admins,
      currentEmail: session.email,
      mode: session.mode,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to list administrators.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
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

  const parsed = AddAdminSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message || "Valid email and role are required.";
    return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
  }

  try {
    const admin = await addAdminUser(parsed.data.email, parsed.data.role);
    const admins = await listAdminUsers();
    return NextResponse.json({ ok: true, admin, admins }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to add administrator.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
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
      { ok: false, error: "Administrator id or email is required." },
      { status: 400 }
    );
  }

  try {
    await removeAdminUser(id);
    const admins = await listAdminUsers();
    return NextResponse.json({ ok: true, admins });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to remove administrator.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}
