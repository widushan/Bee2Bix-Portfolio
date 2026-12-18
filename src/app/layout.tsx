import type { Metadata, Viewport } from "next";
import { Lexend, Saira } from "next/font/google";
import { SEO_CONFIG, SITE_URL } from "@/lib/seo";
import { StructuredData } from "@/components/seo/StructuredData";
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: SEO_CONFIG.themeColor,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO_CONFIG.title,
    template: `%s | ${SEO_CONFIG.siteName}`,
  },
  description: SEO_CONFIG.description,
  applicationName: SEO_CONFIG.siteName,
  keywords: [...SEO_CONFIG.keywords],
  category: "Business Software",
  authors: [{ name: SEO_CONFIG.developerName, url: SEO_CONFIG.developerUrl }],
  creator: SEO_CONFIG.developerName,
  publisher: SEO_CONFIG.siteName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: SEO_CONFIG.locale,
    url: SITE_URL,
    siteName: SEO_CONFIG.siteName,
    title: SEO_CONFIG.title,
    description: SEO_CONFIG.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: SEO_CONFIG.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_CONFIG.title,
    description: SEO_CONFIG.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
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
    capable: true,
    title: SEO_CONFIG.siteName,
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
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
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
