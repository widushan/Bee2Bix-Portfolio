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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    title: "Bee2Bix",
  },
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
