import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { changeLocalPassword, getAdminSession } from "@/lib/auth/admin-guard";

const PasswordSchema = z.object({
  newPassword: z
    .string()
    .trim()
    .min(8, "New password must be at least 8 characters long.")
    .max(128, "New password cannot exceed 128 characters."),
});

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

  const parsed = PasswordSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message || "Password must be at least 8 characters.";
    return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
  }

  try {
    await changeLocalPassword(parsed.data.newPassword);
    return NextResponse.json({
      ok: true,
      message: "Administrator password updated successfully.",
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update password.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}
