import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  title: "Octopus One Day Cruise — Sail Aboard ALMYRA | Athens Riviera",
  description:
    "Experience the Athenian Riviera on ALMYRA, a traditional wooden Kaiki. Morning Bliss & Golden Hour Sunset sailings from Kallithea Marina. Greek meze, local wine, and unforgettable waters.",
  keywords: [
    "Athens sailing cruise",
    "Athenian Riviera boat tour",
    "traditional Kaiki Athens",
    "Kallithea Marina cruise",
    "day cruise Athens",
    "sunset cruise Athens",
    "Greek sailing experience",
  ],
  openGraph: {
    title: "Octopus One Day Cruise — Sail Aboard ALMYRA",
    description:
      "Traditional wooden boat cruises from Kallithea Marina. Greek meze, local wine, hidden coves.",
    type: "website",
    locale: "en_US",
    siteName: "Octopus One Day Cruise",
  },
};

export const viewport = {
  themeColor: "#2c3366",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollToTop />
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
