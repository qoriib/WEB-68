import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";

import "@/styles/globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteNavbar } from "@/components/site-navbar";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Portfolio Mahasiswa",
    template: "%s | Portfolio Mahasiswa"
  },
  description: "Website portfolio pribadi untuk mahasiswa: profil, skill, project, dan kontak.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Portfolio Mahasiswa",
    description: "Portfolio pribadi modern dan profesional.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <div className="min-h-dvh bg-background text-foreground">
            <SiteNavbar />
            <main className="pt-16">{children}</main>
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
