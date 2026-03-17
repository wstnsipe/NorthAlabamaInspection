import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "North Alabama Inspection Services, LLC | Licensed Home Inspections",
  description:
    "Professional home inspections across DeKalb, Jackson, Marshall, Cherokee, and Madison counties. Licensed inspector Billy McKee — AL License #HI-4284. Digital reports within 24 hours.",
  keywords: [
    "home inspection",
    "North Alabama",
    "DeKalb County",
    "Jackson County",
    "Marshall County",
    "home inspector",
    "Billy McKee",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">
          <Nav />
          {children}
          <Footer />
        </body>
    </html>
  );
}
