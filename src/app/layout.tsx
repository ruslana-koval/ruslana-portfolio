import type { Metadata } from "next";
import { AppShell } from "@/components/layout/AppShell";
import { getSearchIndex } from "@/content/search";
import { inter } from "@/fonts/site";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ruslana — Product Designer",
  description: "Portfolio of Ruslana, a product designer.",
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
      </body>
    </html>
  );
}
