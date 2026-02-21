import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Saltom Medical Equipment Trading LLC",
    template: "%s | Saltom Medical",
  },
  description:
    "Leading provider of medical products to hospitals, polyclinics, pharmacies and healthcare establishments in the UAE and Middle East. Over 2,500 products from FDA-registered manufacturers.",
  keywords: [
    "medical equipment",
    "medical supplies",
    "healthcare",
    "UAE",
    "Middle East",
    "hospital supplies",
    "surgical instruments",
    "BROMED",
    "Saltom Medical",
  ],
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: "Saltom Medical Equipment Trading LLC",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen font-sans antialiased">
        <ScrollProgress />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
