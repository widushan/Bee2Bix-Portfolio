import type { Metadata } from "next";
import { Lexend, Saira } from "next/font/google";
import "./globals.css";

const saira = Saira({
  subsets: ["latin"],
  variable: "--font-saira",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Bee2Bix | B2B Wholesale & Inventory Ordering Platform",
  description:
    "Connect Wholesale Distributors and Retail Shop Owners in one web-based B2B ordering, auto stock deduction, credit limit control, and OTP delivery platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${saira.variable} ${lexend.variable}`}>
      <body className="min-h-screen bg-white font-sans text-navy antialiased selection:bg-honey/40 selection:text-navy">
        {children}
      </body>
    </html>
  );
}
