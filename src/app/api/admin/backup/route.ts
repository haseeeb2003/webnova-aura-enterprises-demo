import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { getAdminSession } from "@/lib/auth/admin-guard";
import {
  exportFullBackup,
  listEnquiries,
  restoreFullBackup,
} from "@/lib/cms/repository";
import type { EnquiryItem, FullSiteBackup } from "@/types/cms";

function revalidateAllPublicPages() {
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/services");
  revalidatePath("/portfolio");
  revalidatePath("/process");
  revalidatePath("/contact");
  revalidatePath("/privacy");
  revalidatePath("/sitemap.xml");
  revalidatePath("/robots.txt");
}

function escapeCsvCell(value: unknown): string {
  const str = String(value ?? "");
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function buildEnquiriesCsv(enquiries: EnquiryItem[]): string {
  const headers = [
    "id",
    "createdAt",
    "status",
    "fullName",
    "email",
    "phone",
    "serviceInterest",
    "timeline",
    "consentAccepted",
    "message",
  ];
  const rows = enquiries.map((item) =>
    [
      item.id,
      item.createdAt,
      item.status,
      item.fullName,
      item.email,
      item.phone,
      item.serviceInterest,
      item.timeline,
      item.consentAccepted ? "true" : "false",
      item.message,
    ]
      .map(escapeCsvCell)
      .join(",")
  );
  return [headers.join(","), ...rows].join("\r\n");
}

function isValidBackupObject(candidate: unknown): candidate is FullSiteBackup {
  if (!candidate || typeof candidate !== "object") return false;
  const obj = candidate as Record<string, unknown>;
  return (
    typeof obj.brand === "object" &&
    obj.brand !== null &&
    typeof obj.pages === "object" &&
    obj.pages !== null &&
    Array.isArray(obj.services) &&
    Array.isArray(obj.portfolio) &&
    Array.isArray(obj.processSteps) &&
    Array.isArray(obj.faqs) &&
    typeof obj.contact === "object" &&
    obj.contact !== null &&
    typeof obj.seo === "object" &&
    obj.seo !== null
  );
}

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const format = (
    new URL(request.url).searchParams.get("format") || "json"
  ).toLowerCase();
  const dateStamp = new Date().toISOString().slice(0, 10);

  try {
    if (format === "csv") {
      const enquiries = await listEnquiries();
      const csv = buildEnquiriesCsv(enquiries);
      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="webnova-enquiries-${dateStamp}.csv"`,
          "Cache-Control": "no-store",
        },
      });
    }

    const backup = await exportFullBackup();
    return new NextResponse(JSON.stringify(backup, null, 2), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": `attachment; filename="webnova-full-backup-${dateStamp}.json"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to generate backup export.";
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
      { ok: false, error: "Invalid JSON backup file." },
      { status: 400 }
    );
  }

  const candidate =
    rawBody &&
    typeof rawBody === "object" &&
    "backup" in (rawBody as Record<string, unknown>)
      ? (rawBody as { backup: unknown }).backup
      : rawBody;

  if (!isValidBackupObject(candidate)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Invalid backup structure. Expected a Webnova JSON backup containing brand, pages, services, portfolio, processSteps, faqs, contact, and seo.",
      },
      { status: 400 }
    );
  }

  try {
    const content = await restoreFullBackup(candidate);
    revalidateAllPublicPages();
    return NextResponse.json({ ok: true, content });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to restore backup.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
