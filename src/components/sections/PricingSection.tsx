"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

const plans = [
  {
    name: "Starter",
    badge: "FOR GROWING DISTRIBUTORS",
    monthlyPrice: "9,900",
    annualPrice: "7,900",
    description:
      "Ideal for emerging wholesale businesses transitioning from WhatsApp & notebook orders.",
    featured: false,
    cta: "Start With Starter",
    features: [
      "Up to 60 approved retail shop accounts",
      "Distributor Web Dashboard + Shop Mobile Web",
      "Real-time stock & auto stock deduction",
      "Wholesale pricing & special discounts",
      "Printable PDF invoices for deliveries",
      "1-Click Re-order for shop owners",
    ],
  },
  {
    name: "Growth",
    badge: "MOST POPULAR",
    monthlyPrice: "18,900",
    annualPrice: "14,900",
    description:
      "Complete automation for active B2B distributors managing credit accounts & daily lorry routes.",
    featured: true,
    cta: "Book Growth Demo",
    features: [
      "Up to 300 approved retail shop accounts",
      "Everything in Starter, plus:",
      "Per-shop Credit Limit Guard & auto alerts",
      "Bank slip upload & 1-click payment approval",
      "SMS OTP & QR code delivery confirmation",
      "Outstanding Credit & Sales reports (Excel / PDF)",
      "Priority onboarding & WhatsApp support",
    ],
  },
  {
    name: "Enterprise",
    badge: "MULTI-WAREHOUSE SCALE",
    monthlyPrice: "34,900",
    annualPrice: "27,900",
    description:
      "Built for large regional distributors with multiple warehouses, sales reps, and custom workflows.",
    featured: false,
    cta: "Contact Sales Team",
    features: [
      "Unlimited retail shop accounts & SKUs",
      "Everything in Growth, plus:",
      "Multi-warehouse inventory & branch transfers",
      "Custom branded domain & invoice templates",
      "Dedicated account onboarding & staff training",
      "API access & future mobile app readiness",
    ],
  },
] as const;

export function PricingSection() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const { openDemoModal } = useDemoModal();

  return (
    <section
      id="pricing"
      aria-label="Bee2Bix pricing plans"
      className="scroll-mt-16 bg-white py-14 sm:scroll-mt-20 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-light-grey px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy">
            <Sparkles className="h-3.5 w-3.5 text-honey-dark" />
            Transparent Pricing
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Simple Plans Scaled to Your{" "}
            <span className="text-honey-dark">Retail Network</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy/75 sm:text-base">
            No per-order commissions. Pick a predictable plan that grows with
            your retail shops and warehouse volume.
          </p>

          {/* Billing Toggle */}
          <div className="mt-6 inline-flex items-center rounded-full border border-navy/10 bg-light-grey/70 p-1">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={cn(
                "rounded-full px-4 py-1.5 font-heading text-xs font-bold transition sm:text-sm",
                billing === "monthly"
                  ? "bg-navy text-white shadow-sm"
                  : "text-navy/75 hover:text-navy"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("annual")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-heading text-xs font-bold transition sm:text-sm",
                billing === "annual"
                  ? "bg-navy text-white shadow-sm"
                  : "text-navy/75 hover:text-navy"
              )}
            >
              <span>Annual</span>
              <span className="rounded-full bg-honey px-2 py-0.5 text-[10px] font-extrabold text-navy">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-3 lg:items-stretch">
          {plans.map((plan) => {
            const price =
              billing === "monthly" ? plan.monthlyPrice : plan.annualPrice;
            return (
              <div
                key={plan.name}
                className={cn(
                  "flex flex-col justify-between rounded-3xl p-6 transition duration-300 sm:p-8",
                  plan.featured
                    ? "border-2 border-honey bg-navy text-white shadow-dashboard lg:-translate-y-2"
                    : "border border-navy/10 bg-light-grey/30 text-navy hover:border-honey/60 hover:bg-white hover:shadow-card-float"
                )}
              >
                <div>
                  <span
                    className={cn(
                      "inline-flex rounded-full px-3 py-1 font-heading text-[10px] font-bold tracking-wider",
                      plan.featured
                        ? "bg-honey text-navy"
                        : "bg-white text-navy/75 shadow-sm"
                    )}
                  >
                    {plan.badge}
                  </span>

                  <h3
                    className={cn(
                      "mt-4 font-heading text-2xl font-extrabold",
                      plan.featured ? "text-white" : "text-navy"
                    )}
                  >
                    {plan.name}
                  </h3>

                  <p
                    className={cn(
                      "mt-2 text-xs leading-relaxed sm:text-sm",
                      plan.featured ? "text-light-grey/80" : "text-navy/75"
                    )}
                  >
                    {plan.description}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span
                      className={cn(
                        "text-xs font-semibold",
                        plan.featured ? "text-honey" : "text-navy/65"
                      )}
                    >
                      LKR
                    </span>
                    <span
                      className={cn(
                        "font-heading text-3xl font-extrabold tracking-tight sm:text-4xl",
                        plan.featured ? "text-white" : "text-navy"
                      )}
                    >
                      {price}
                    </span>
                    <span
                      className={cn(
                        "text-xs",
                        plan.featured ? "text-light-grey/75" : "text-navy/65"
                      )}
                    >
                      / month
                    </span>
                  </div>

                  <ul
                    className={cn(
                      "mt-6 space-y-3 border-t pt-6",
                      plan.featured ? "border-white/15" : "border-navy/10"
                    )}
                  >
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className={cn(
                          "flex items-start gap-2.5 text-xs sm:text-sm",
                          plan.featured ? "text-light-grey/90" : "text-navy/85"
                        )}
                      >
                        <CheckCircle2
                          className={cn(
                            "mt-0.5 h-4 w-4 shrink-0",
                            plan.featured ? "text-honey" : "text-honey-dark"
                          )}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openDemoModal(`${plan.name} Plan`)}
                  className={cn(
                    "mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-heading text-sm font-bold transition",
                    plan.featured
                      ? "bg-honey text-navy shadow-md hover:bg-honey-light"
                      : "bg-navy text-white hover:bg-navy-light"
                  )}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
