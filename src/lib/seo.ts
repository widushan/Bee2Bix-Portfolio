export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://bee2bix.vercel.app";

export const SEO_CONFIG = {
  siteName: "Bee2Bix",
  title: "Bee2Bix | B2B Wholesale & Inventory Ordering Platform",
  shortTitle: "Bee2Bix — B2B Wholesale Ordering Platform",
  description:
    "All-in-one B2B Wholesale & Inventory Ordering Platform for Distributors and Retail Shop Owners. Automate stock deduction, credit limits, printable PDF invoices, and OTP delivery confirmation.",
  keywords: [
    "Bee2Bix",
    "B2B wholesale ordering platform",
    "wholesale inventory management software",
    "distributor ordering system",
    "B2B e-commerce platform Sri Lanka",
    "retail shop ordering web app",
    "auto stock deduction software",
    "wholesale credit limit management",
    "printable PDF wholesale invoices",
    "OTP delivery confirmation system",
    "grocery wholesale software",
    "pharmacy distributor ordering platform",
    "hardware wholesale inventory system",
  ],
  locale: "en_US",
  themeColor: "#142B3B",
  accentColor: "#F5B942",
  contactEmail: "hello@bee2bix.com",
  contactPhone: "+94 77 000 0000",
  location: "Colombo, Sri Lanka",
  developerName: "PASINDU K.W",
  developerUrl: "https://pasindu-widushan.vercel.app/",
} as const;
