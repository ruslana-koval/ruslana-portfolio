import type { Metadata } from "next";
import { inter } from "@/fonts/site";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ruslana — Product Designer",
  description: "Portfolio of Ruslana, a product designer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
