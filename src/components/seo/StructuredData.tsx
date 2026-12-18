import React from "react";
import { SEO_CONFIG, SITE_URL } from "@/lib/seo";

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SEO_CONFIG.siteName,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/bee2bix-logo.png`,
      },
      email: SEO_CONFIG.contactEmail,
      telephone: SEO_CONFIG.contactPhone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Colombo",
        addressCountry: "LK",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SEO_CONFIG.siteName,
      description: SEO_CONFIG.description,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "en",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "Bee2Bix",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web Browser (Chrome, Safari, Mobile & Desktop)",
      description: SEO_CONFIG.description,
      url: SITE_URL,
      brand: {
        "@id": `${SITE_URL}/#organization`,
      },
      featureList: [
        "Distributor Web Dashboard & Mobile-Responsive Shop Owner Portal",
        "Automatic Stock Deduction & Low Stock Alerts",
        "Per-Shop Credit Limit Guard & Bank Slip Approval",
        "1-Click Re-ordering for Retail Shops",
        "Auto-Generated Printable PDF Invoices",
        "SMS OTP & QR Code Delivery Verification",
        "Excel & PDF Sales and Outstanding Credit Reports",
      ],
      offers: [
        {
          "@type": "Offer",
          name: "Starter Plan",
          price: "9900",
          priceCurrency: "LKR",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Growth Plan",
          price: "18900",
          priceCurrency: "LKR",
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Enterprise Plan",
          price: "34900",
          priceCurrency: "LKR",
          availability: "https://schema.org/InStock",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Do our retail shop owners need to download a mobile app?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Bee2Bix is built as a fast, mobile-responsive web platform. Shop owners simply open their portal in Chrome or Safari on any smartphone or computer, with zero storage issues or app-store friction.",
          },
        },
        {
          "@type": "Question",
          name: "How does the Credit Limit Guard protect against bad debt?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "In your Distributor Portal, you approve each shop and assign their exact maximum Credit Limit. Whenever a shop owner selects Credit at checkout, Bee2Bix checks their live unpaid balance and immediately warns or blocks orders exceeding their limit.",
          },
        },
        {
          "@type": "Question",
          name: "Does warehouse stock automatically update when orders arrive?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. As soon as your warehouse manager clicks Accept on a new order, Bee2Bix automatically deducts those item quantities from live warehouse stock and triggers Low Stock Alerts below your minimum threshold.",
          },
        },
        {
          "@type": "Question",
          name: "Can we print bills for our delivery lorry drivers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. When your team marks an order as Ready for Delivery, Bee2Bix automatically generates a clean, printable PDF invoice to hand directly to your delivery driver.",
          },
        },
        {
          "@type": "Question",
          name: "How do shop owners settle credit and update their balance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Shop owners can pay cash on delivery or upload a photo of their Bank Deposit Slip through their portal. Once the distributor approves the payment, their Credit Balance reduces automatically.",
          },
        },
        {
          "@type": "Question",
          name: "Does Bee2Bix work for Grocery, Pharmacy, and Hardware wholesale?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Bee2Bix is a multi-purpose B2B wholesale ordering and inventory system built for FMCG/groceries, pharmacies, hardware stores, beverages, cosmetics, spare parts, and multi-category distributors.",
          },
        },
      ],
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataGraph) }}
    />
  );
}
