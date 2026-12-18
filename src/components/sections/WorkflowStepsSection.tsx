"use client";

import React from "react";
import {
  ArrowRight,
  BarChart3,
  FileText,
  ShoppingCart,
  Truck,
  UserCheck,
  Workflow,
} from "lucide-react";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

const workflowSteps = [
  {
    step: "01",
    icon: UserCheck,
    title: "Setup & Shop Credit Limits",
    actor: "Distributor Portal",
    description:
      "Add your products, wholesale prices, stock counts, and special discounts. Approve retail shop accounts and set safe Credit Limits for each shop.",
  },
  {
    step: "02",
    icon: ShoppingCart,
    title: "Browser Order Placement",
    actor: "Shop Owner Portal",
    description:
      "Shop owners log in via phone or desktop browser, build a cart or tap 1-Click Re-order, and submit via COD or Credit with automatic limit checks.",
  },
  {
    step: "03",
    icon: FileText,
    title: "Accept, Auto Stock & Invoice",
    actor: "Distributor Portal",
    description:
      "Instant sound-alert notifications appear in New Orders. Accepting auto-deducts stock and marking Ready for Delivery generates a printable PDF bill.",
  },
  {
    step: "04",
    icon: Truck,
    title: "Dispatch & OTP Verification",
    actor: "Delivery & Shop Portal",
    description:
      "Update status to Out for Delivery so shops know goods arrive today. Confirm handover securely via SMS OTP, QR code, or Mark as Received.",
  },
  {
    step: "05",
    icon: BarChart3,
    title: "Bank Slips & Smart Reports",
    actor: "Both Portals",
    description:
      "Shops upload bank deposit slips; distributors approve them to auto-adjust credit balances and download daily sales & Outstanding Credit reports.",
  },
] as const;

export function WorkflowStepsSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section
      id="how-it-works"
      aria-label="How Bee2Bix works in 5 steps"
      className="scroll-mt-16 bg-white py-14 sm:scroll-mt-20 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-light-grey px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy">
            <Workflow className="h-3.5 w-3.5 text-honey-dark" />
            End-to-End Automation
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
            How Bee2Bix Powers Your Distribution in{" "}
            <span className="text-honey-dark">5 Steps</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy/75 sm:text-base">
            From shop onboarding to verified delivery and settled credit
            ledgers — every stage stays synced in real time.
          </p>
        </div>

        {/* 5-Step Responsive Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-5">
          {workflowSteps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className={`group relative flex flex-col rounded-2xl border border-navy/10 bg-light-grey/35 p-5 transition duration-300 hover:-translate-y-1 hover:border-honey/70 hover:bg-white hover:shadow-dashboard ${
                  idx === workflowSteps.length - 1
                    ? "sm:col-span-2 lg:col-span-1"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-2xl font-extrabold text-navy/20 transition group-hover:text-honey-dark">
                    {item.step}
                  </span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-honey shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <span className="mt-4 inline-flex w-fit rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-navy/75 shadow-sm">
                  {item.actor}
                </span>

                <h3 className="mt-2.5 font-heading text-base font-bold leading-snug text-navy">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-navy/75">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => openDemoModal("5-Step Workflow Section")}
            className="inline-flex items-center gap-2.5 rounded-xl bg-navy px-6 py-3.5 font-heading text-sm font-bold text-white shadow-dashboard transition hover:bg-navy-light"
          >
            <span>Walk Through All 5 Steps Live</span>
            <ArrowRight className="h-4 w-4 text-honey" />
          </button>
        </div>
      </div>
    </section>
  );
}
