import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, Geist, Newsreader } from "next/font/google";
import "./globals.css";
import { getSiteContent } from "@/lib/cms/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { AmbientColorCanvas } from "@/components/ui/AmbientColorCanvas";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  variable: "--font-newsreader",
  display: "swap",
});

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
      className={`${bricolage.variable} ${dmSans.variable} ${geist.variable} ${newsreader.variable}`}
      style={
        {
          "--brand-accent": accent,
          "--brand-accent-strong": accentStrong,
        } as React.CSSProperties
      }
    >
      <head>
        <link rel="icon" href={faviconHref} />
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
