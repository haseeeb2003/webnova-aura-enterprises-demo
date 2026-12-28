import type { Metadata } from "next";
import Link from "next/link";
import { getSiteContent } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { KringleNavbar } from "@/components/layout/KringleNavbar";
import { SpeechBadge } from "@/components/ui/SpeechBadge";
import { BuzzyFooter } from "@/components/layout/BuzzyFooter";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getSiteContent();
  return buildPageMetadata(bundle, "privacy", "/privacy");
}

export default async function PrivacyNoticePage() {
  const bundle = await getSiteContent();

  return (
    <>
      <KringleNavbar brand={bundle.brand} currentPath="/privacy" />
      <main id="main-content" className="pt-32 pb-20 px-5 sm:px-10">
        <div className="max-w-[860px] mx-auto bg-white rounded-[32px] p-8 sm:p-14 border border-[#141414]/10 shadow-card space-y-6">
          <SpeechBadge label="Privacy & Demo Data Notice" bg="#FFE27A" />
          <h1 className="font-display font-bold text-[34px] sm:text-[48px] leading-[1.05] tracking-[-0.035em] text-[#141414]">
            {bundle.pages.privacyNoticeTitle}
          </h1>
          <p className="text-[16.5px] leading-[1.7] text-[#4A4640]">
            {bundle.pages.privacyNoticeBody}
          </p>

          <div className="rounded-[22px] bg-[#FAF8F4] p-6 border border-[#141414]/10 space-y-3 text-[15px] text-[#4A4640]">
            <h2 className="font-display font-bold text-[20px] text-[#141414]">
              Summary of Data Collected in Demo Mode
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Fields collected on enquiry submission:</strong> Full name, email address, optional phone number, selected service category, optional timeline, and enquiry message.
              </li>
              <li>
                <strong>Purpose of collection:</strong> Strictly to demonstrate real form validation, database persistence, Row Level Security protection, and enquiry workflow management inside the Owner Control Panel for{" "}
                <strong>{bundle.brand.officialName}</strong>.
              </li>
              <li>
                <strong>Access control:</strong> Public visitors cannot view, list, alter, or export saved enquiries. Only authenticated owner/admin users can view or delete submissions.
              </li>
              <li>
                <strong>Outbound email status:</strong> {bundle.contact.emailStatusExplanation}
              </li>
            </ul>
          </div>

          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-accent,#FF5A36)] transition-colors"
            >
              ← Return to Demo Contact Form
            </Link>
          </div>
        </div>
      </main>
      <BuzzyFooter
        brand={bundle.brand}
        pages={bundle.pages}
        contact={bundle.contact}
      />
    </>
  );
}
