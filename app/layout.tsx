import type { Metadata } from "next";
import { Geist, Geist_Mono, Oswald } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { MobileNav } from "@/components/MobileNav";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const siteUrl = "https://www.hologrammanufacturer.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DHPL | Durga Holographics Private Limited - Hologram & Security Label Manufacturer",
    template: "%s | DHPL",
  },
  description:
    "Durga Holographics Private Limited (DHPL) manufactures security holograms, tamper-evident labels, cosmetic labels, scratch cards and private-label packaging in New Delhi, India.",
  keywords: [
    "hologram manufacturer",
    "security hologram",
    "tamper evident label",
    "cosmetic labels India",
    "scratch card manufacturer",
    "private label packaging",
  ],
  openGraph: {
    title: "DHPL | Durga Holographics Private Limited",
    description:
      "Security holograms, tamper-evident labels, cosmetic labels and scratch cards manufactured in New Delhi, India.",
    url: siteUrl,
    siteName: "DHPL",
    images: ["/logo.jpg"],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Sidebar />
        <MobileNav />
        <div className="flex min-h-full flex-1 flex-col lg:pl-64">
          <main className="flex-1 pt-16 lg:pt-0">{children}</main>
          <Footer />
        </div>
        <WhatsAppButton />
      </body>
    </html>
  );
}
