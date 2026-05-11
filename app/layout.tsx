import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteShell } from "@/components/providers/SiteShell";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mvplogistics.example"),
  title: {
    default: "M. V. P. Trans-Logistics",
    template: "%s | M. V. P. Trans-Logistics",
  },
  description:
    "Premium international freight transportation, cargo handling, customs clearance and logistics control.",
  openGraph: {
    title: "M. V. P. Trans-Logistics",
    description:
      "Reliable European logistics for international freight, warehousing and business delivery.",
    images: ["/assets/hero-poster.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
