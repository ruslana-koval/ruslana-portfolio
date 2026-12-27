import type { Metadata } from "next";
import { AppShell } from "@/components/layout/AppShell";
import { SeasonalSnow } from "@/components/snow/SeasonalSnow";
import { getSearchIndex } from "@/content/search";
// Only the small list of case fonts; a file loads when a case uses it. Links to
// the cases preload this list, and the browser warns if the page ignores it.
import "@/fonts/cases";
import { inter } from "@/fonts/site";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: "/brand/favicon.ico", sizes: "any" },
      { url: "/brand/icon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: { url: "/brand/apple-icon.png", sizes: "180x180" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The attribute tells Next.js to jump, not scroll, when the page changes.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} antialiased`}
    >
      <body>
        <AppShell searchIndex={getSearchIndex()}>{children}</AppShell>
        <SeasonalSnow />
      </body>
    </html>
  );
}
