import type { Metadata } from "next";
import { Bebas_Neue, Inter, Cairo } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "GemGuards — Elite Security Solutions",
  description: "Premium personal and corporate security services. Protection beyond presence.",
  keywords: ["security", "guards", "protection", "CCTV", "surveillance", "VIP"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bebas.variable} ${inter.variable} ${cairo.variable}`}>
      <body style={{ fontFamily: "var(--font-inter, sans-serif)" }} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
