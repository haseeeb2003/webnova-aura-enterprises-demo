import fs from "node:fs";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import { getAdminSession } from "@/lib/auth/admin-guard";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";

const MAX_UPLOAD_BYTES = 2 * 1024 * 1024; // 2 MB
const INLINE_DATA_URL_MAX_BYTES = 512 * 1024; // 512 KB

const ALLOWED_MIME_TO_EXT: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/svg+xml": ".svg",
  "image/x-icon": ".ico",
  "image/vnd.microsoft.icon": ".ico",
};

const EXT_TO_MIME: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function sanitizeBaseName(originalName: string): string {
  const base = path.basename(originalName, path.extname(originalName));
  const cleaned = base
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return cleaned || "asset";
}

function isSvgSafe(buffer: Buffer): boolean {
  const text = buffer.toString("utf8");
  if (/<script[\s>]/i.test(text)) return false;
  if (/\son[a-z]+\s*=/i.test(text)) return false;
  if (/javascript\s*:/i.test(text)) return false;
  return true;
}

export async function POST(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Expected multipart/form-data upload request." },
      { status: 400 }
    );
  }

  const fileEntry = formData.get("file");
  if (!fileEntry || typeof fileEntry === "string") {
    return NextResponse.json(
      { ok: false, error: "No image file provided under form field 'file'." },
      { status: 400 }
    );
  }

  if (fileEntry.size <= 0) {
    return NextResponse.json(
      { ok: false, error: "Uploaded file is empty." },
      { status: 400 }
    );
  }

  if (fileEntry.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { ok: false, error: "File exceeds maximum allowed size of 2MB." },
      { status: 400 }
    );
  }

  const rawExt = path.extname(fileEntry.name || "").toLowerCase();
  const normalizedMime =
    ALLOWED_MIME_TO_EXT[fileEntry.type.toLowerCase()]
      ? fileEntry.type.toLowerCase() === "image/jpg"
        ? "image/jpeg"
        : fileEntry.type.toLowerCase()
      : EXT_TO_MIME[rawExt] || "";

  const ext = ALLOWED_MIME_TO_EXT[normalizedMime];
  if (!normalizedMime || !ext) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unsupported file format. Allowed formats: PNG, JPG, WEBP, GIF, SVG, and ICO (max 2MB).",
      },
      { status: 400 }
    );
  }

  const buffer = Buffer.from(await fileEntry.arrayBuffer());

  if (normalizedMime === "image/svg+xml" && !isSvgSafe(buffer)) {
    return NextResponse.json(
      {
        ok: false,
        error: "SVG file contains disallowed executable script or inline event attributes.",
      },
      { status: 400 }
    );
  }

  const safeName = `${Date.now()}-${sanitizeBaseName(fileEntry.name || "image")}${ext}`;

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createSupabaseServerClient();
      const storagePath = `uploads/${safeName}`;
      const { error: uploadErr } = await supabase.storage
        .from("webnova-media")
        .upload(storagePath, buffer, {
          contentType: normalizedMime,
          upsert: true,
        });

      if (!uploadErr) {
        const { data: pubData } = supabase.storage
          .from("webnova-media")
          .getPublicUrl(storagePath);
        return NextResponse.json({
          ok: true,
          url: pubData.publicUrl,
          storage: "supabase",
        });
      }
    } catch {
      // Fall through to data URL / local fallback if bucket is not provisioned yet
    }
  }

  if (buffer.byteLength <= INLINE_DATA_URL_MAX_BYTES) {
    const dataUrl = `data:${normalizedMime};base64,${buffer.toString("base64")}`;
    return NextResponse.json({
      ok: true,
      url: dataUrl,
      storage: "data-url",
    });
  }

  try {
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    fs.mkdirSync(uploadDir, { recursive: true });
    fs.writeFileSync(path.join(uploadDir, safeName), buffer);
    return NextResponse.json({
      ok: true,
      url: `/uploads/${safeName}`,
      storage: "local-public",
    });
  } catch {
    // Read-only serverless fallback
    const dataUrl = `data:${normalizedMime};base64,${buffer.toString("base64")}`;
    return NextResponse.json({
      ok: true,
      url: dataUrl,
      storage: "data-url",
    });
  }
}
