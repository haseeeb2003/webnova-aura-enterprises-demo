import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import {
  getAdminSession,
  SESSION_COOKIE_NAME,
  verifyLocalLogin,
} from "@/lib/auth/admin-guard";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";

const LoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

function isHttpsRequest(request: NextRequest): boolean {
  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (forwardedProto) {
    return forwardedProto.split(",")[0]?.trim().toLowerCase() === "https";
  }
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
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

  const parsed = LoginSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message || "Valid email and password are required.";
    return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
  }

  const { email, password } = parsed.data;

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createSupabaseServerClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error || !data.user) {
        return NextResponse.json(
          { ok: false, error: error?.message || "Invalid email or password." },
          { status: 401 }
        );
      }

      const session = await getAdminSession();
      if (!session.authenticated) {
        await supabase.auth.signOut();
        return NextResponse.json(
          {
            ok: false,
            error:
              "Signed-in account is not registered in public.admin_users for Webnova Aura Enterprises.",
          },
          { status: 403 }
        );
      }

      return NextResponse.json({
        ok: true,
        email: session.email,
        mode: "supabase",
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Authentication failed.";
      return NextResponse.json({ ok: false, error: message }, { status: 500 });
    }
  }

  const localResult = await verifyLocalLogin(email, password);
  if (!localResult.ok || !localResult.token) {
    return NextResponse.json(
      { ok: false, error: localResult.error || "Invalid email or password." },
      { status: 401 }
    );
  }

  const response = NextResponse.json({
    ok: true,
    email: email.trim().toLowerCase(),
    mode: "local-sandbox",
  });

  response.cookies.set(SESSION_COOKIE_NAME, localResult.token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: isHttpsRequest(request),
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}
