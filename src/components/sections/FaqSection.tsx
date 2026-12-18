"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Do our retail shop owners need to download a mobile app?",
    answer:
      "No! Bee2Bix is built as a fast, mobile-responsive web platform. Shop owners simply open their portal in Chrome or Safari on any smartphone or computer — zero storage issues or app-store friction. And because it runs on a unified API, native mobile apps can be added anytime later.",
  },
  {
    question: "How does the Credit Limit Guard protect against bad debt?",
    answer:
      "In your Distributor Portal, you approve each shop and assign their exact maximum Credit Limit. Whenever a shop owner selects Credit at checkout, Bee2Bix checks their live unpaid balance and immediately warns or blocks orders that would exceed their limit.",
  },
  {
    question: "Does warehouse stock automatically update when orders arrive?",
    answer:
      "Yes. As soon as your warehouse manager reviews and clicks Accept on a new order, Bee2Bix automatically deducts those item quantities from your live stock and triggers Low Stock Alerts when SKUs drop below your minimum threshold.",
  },
  {
    question: "Can we print bills for our delivery lorry drivers?",
    answer:
      "Absolutely. When your team finishes packing and marks an order as 'Ready for Delivery', Bee2Bix automatically generates a clean, printable PDF invoice that you can print and hand directly to your driver.",
  },
  {
    question: "How do shop owners settle credit & update their balance?",
    answer:
      "Shop owners can pay cash on delivery or deposit to your bank account and upload a photo of the Bank Slip straight through their portal. Once you review and click 'Approve Payment', their Credit Balance reduces automatically.",
  },
  {
    question: "Does Bee2Bix work for Grocery, Pharmacy, and Hardware wholesale?",
    answer:
      "Yes! Bee2Bix is designed as a multi-purpose B2B wholesale ordering & inventory system suitable for FMCG/groceries, pharmacies, hardware stores, beverages, cosmetics, spare parts, and multi-category distributors.",
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-label="Frequently asked questions"
      className="scroll-mt-16 bg-light-grey/45 py-14 sm:scroll-mt-20 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy shadow-sm">
            <HelpCircle className="h-3.5 w-3.5 text-honey-dark" />
            Common Questions
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Frequently Asked <span className="text-honey-dark">Questions</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy/75 sm:text-base">
            Quick answers about onboarding, credit control, invoicing, and
            delivery confirmation on Bee2Bix.
          </p>
        </div>

        {/* Accordion List */}
        <div className="mt-8 space-y-3 sm:mt-10">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-white transition",
                  isOpen
                    ? "border-honey/80 shadow-card-float"
                    : "border-navy/10 hover:border-navy/25"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-heading text-sm font-bold text-navy sm:text-base">
                    {faq.question}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition",
                      isOpen
                        ? "bg-navy text-honey"
                        : "bg-light-grey text-navy"
                    )}
                  >
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-300",
                        isOpen && "rotate-180"
                      )}
                    />
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-light-grey px-5 pb-5 pt-3.5 text-xs leading-relaxed text-navy/80 sm:px-6 sm:text-sm">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
