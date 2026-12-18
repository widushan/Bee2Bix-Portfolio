import React from "react";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardX,
  CreditCard,
  FileWarning,
  PackageX,
} from "lucide-react";

const bottlenecks = [
  {
    icon: ClipboardX,
    badge: "ORDERING ERRORS",
    problem: "Messy Phone & WhatsApp Orders",
    description:
      "Voice notes, handwritten lists, and late-night WhatsApp messages cause missed quantities, wrong SKUs, and hours of manual re-typing.",
    solutions: [
      "24/7 browser ordering for every retail shop",
      "1-click Re-order for regular weekly baskets",
      "Instant sound-alert order queue for staff",
    ],
  },
  {
    icon: PackageX,
    badge: "STOCK MISMATCH",
    problem: "Overselling & Manual Stock Counts",
    description:
      "Selling items that are already out of stock frustrates loyal shops and creates costly warehouse reconciliation headaches.",
    solutions: [
      "Auto stock deduction the moment an order is accepted",
      "Real-time stock visibility across all categories",
      "Automatic low-stock alerts before you run dry",
    ],
  },
  {
    icon: CreditCard,
    badge: "CREDIT RISK",
    problem: "Uncontrolled Shop Credit & Bad Debt",
    description:
      "Tracking who owes what in notebooks makes it easy for overdue accounts to keep ordering beyond safe credit limits.",
    solutions: [
      "Custom credit limits set individually per shop",
      "Automatic warning when an order exceeds credit",
      "Bank slip upload & 1-click balance deduction",
    ],
  },
  {
    icon: FileWarning,
    badge: "DELIVERY DISPUTES",
    problem: "Lost Paper Bills & Unverified Drop-Offs",
    description:
      "Disputes over missing cartons or unsigned carbon-copy bills delay collections and erode trust between drivers and shops.",
    solutions: [
      "Auto-generated printable PDF invoices for drivers",
      "Live Out-for-Delivery status for shop owners",
      "SMS OTP, QR, or 1-tap delivery confirmation",
    ],
  },
] as const;

export function PainPointsSection() {
  return (
    <section
      id="why-bee2bix"
      aria-label="Wholesale bottlenecks solved by Bee2Bix"
      className="scroll-mt-16 bg-white py-14 sm:scroll-mt-20 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-light-grey px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy">
            <AlertCircle className="h-3.5 w-3.5 text-honey-dark" />
            Why Distributors Switch
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Designed to Solve the Real{" "}
            <span className="text-honey-dark">Bottlenecks</span> of Wholesale
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy/75 sm:text-base">
            Replace chaotic phone orders, spreadsheet stock errors, and risky
            credit notebooks with one disciplined B2B workflow.
          </p>
        </div>

        {/* 4-Card Responsive Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {bottlenecks.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.problem}
                className="group flex flex-col rounded-2xl border border-navy/10 bg-light-grey/35 p-5 transition duration-300 hover:-translate-y-1 hover:border-honey/60 hover:bg-white hover:shadow-dashboard sm:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-white px-2.5 py-1 font-heading text-[10px] font-bold tracking-wider text-navy/75 shadow-sm">
                    {item.badge}
                  </span>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-honey shadow-sm transition group-hover:bg-honey group-hover:text-navy">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <h3 className="mt-4 font-heading text-lg font-bold leading-snug text-navy">
                  {item.problem}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-navy/75 sm:text-sm">
                  {item.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-navy/10 pt-4">
                  {item.solutions.map((sol) => (
                    <li
                      key={sol}
                      className="flex items-start gap-2 text-xs text-navy/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-honey-dark" />
                      <span>{sol}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
