import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth/admin-guard";
import {
  getSiteContent,
  getStorageMode,
  saveSiteSection,
} from "@/lib/cms/repository";
import type { SiteContentBundle } from "@/types/cms";

const EDITABLE_SECTIONS = [
  "brand",
  "pages",
  "services",
  "portfolio",
  "blogPosts",
  "testimonials",
  "processSteps",
  "faqs",
  "contact",
  "seo",
] as const;

const UpdateSectionSchema = z.object({
  section: z.enum(EDITABLE_SECTIONS),
  data: z.unknown(),
});

function revalidateAllPublicPages() {
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/services");
  revalidatePath("/services/[slug]", "page");
  revalidatePath("/portfolio");
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/process");
  revalidatePath("/contact");
  revalidatePath("/privacy");
  revalidatePath("/sitemap.xml");
  revalidatePath("/robots.txt");
}

export async function GET() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const content = await getSiteContent(true);
    return NextResponse.json({
      ok: true,
      content,
      mode: getStorageMode(),
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to load CMS content.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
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

  const parsed = UpdateSectionSchema.safeParse(rawBody);
  if (!parsed.success || parsed.data.data === undefined || parsed.data.data === null) {
    return NextResponse.json(
      { ok: false, error: "Valid CMS section name and data payload are required." },
      { status: 400 }
    );
  }

  const { section, data } = parsed.data;
  const expectsArray =
    section === "services" ||
    section === "portfolio" ||
    section === "blogPosts" ||
    section === "testimonials" ||
    section === "processSteps" ||
    section === "faqs";

  if (expectsArray && !Array.isArray(data)) {
    return NextResponse.json(
      { ok: false, error: `Section '${section}' requires an array payload.` },
      { status: 400 }
    );
  }

  if (!expectsArray && (typeof data !== "object" || Array.isArray(data))) {
    return NextResponse.json(
      { ok: false, error: `Section '${section}' requires an object payload.` },
      { status: 400 }
    );
  }

  try {
    const content = await saveSiteSection(
      section,
      data as SiteContentBundle[typeof section]
    );
    revalidateAllPublicPages();

    return NextResponse.json({
      ok: true,
      content,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to save CMS section.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
