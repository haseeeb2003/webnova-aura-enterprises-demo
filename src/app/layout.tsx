/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from "next";
import "./globals.css";
import { getSiteContent } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { AmbientColorCanvas } from "@/components/ui/AmbientColorCanvas";

const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=Geist:wght@400..600&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..600&display=swap";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getSiteContent();
  return buildPageMetadata(bundle, "home", "/");
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const bundle = await getSiteContent();
  const accent = bundle.brand.accentColor || "#FF5A36";
  const accentStrong = bundle.brand.secondaryAccent || "#FF4D1A";
  const faviconHref = bundle.brand.faviconUrl || "/favicon.svg";

  return (
    <html
      lang="en"
      style={
        {
          "--brand-accent": accent,
          "--brand-accent-strong": accentStrong,
        } as React.CSSProperties
      }
    >
      <head>
        <link rel="icon" href={faviconHref} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_HREF} />
        <JsonLdScript bundle={bundle} />
      </head>
      <body className="relative font-sans bg-cream text-ink antialiased selection:bg-[#FFE27A] selection:text-[#141414]">
        <AmbientColorCanvas variant="fixed" />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#141414] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
