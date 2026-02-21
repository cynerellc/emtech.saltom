import type { Metadata } from "next";
import { Poppins, Raleway } from "next/font/google";
import "@/styles/globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const raleway = Raleway({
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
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
    <html lang="en" className={`${poppins.variable} ${raleway.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <ScrollProgress />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
