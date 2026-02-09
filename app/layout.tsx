import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { baseMetadata } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = baseMetadata;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de-CH" suppressHydrationWarning>
      <body className="font-[var(--font-body)] antialiased" suppressHydrationWarning>
        <a className="sr-only focus:not-sr-only focus-ring absolute left-4 top-4 z-50 rounded bg-white px-3 py-2" href="#content">
          Zum Inhalt springen
        </a>
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
