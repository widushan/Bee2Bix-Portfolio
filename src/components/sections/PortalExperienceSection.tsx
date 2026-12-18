"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Bell,
  Building2,
  CheckCircle2,
  CreditCard,
  Repeat,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Store,
  Truck,
  Upload,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

type PortalKey = "distributor" | "shop-owner";

export function PortalExperienceSection() {
  const [activePortal, setActivePortal] = useState<PortalKey>("distributor");
  const { openDemoModal } = useDemoModal();

  return (
    <section
      id="portals"
      aria-label="Tailored portals for Distributors and Shop Owners"
      className="scroll-mt-16 bg-light-grey/45 py-14 sm:scroll-mt-20 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-honey-dark" />
            Role-Based Web Portals
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Tailored Experiences for{" "}
            <span className="text-honey-dark">Distributors &amp; Shop Owners</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy/75 sm:text-base">
            One unified web platform — each user logs into a purpose-built
            workspace designed specifically for their daily wholesale tasks.
          </p>
        </div>

        {/* 2-Tab Switcher (Distributor + Shop Owner ONLY) */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Portal preview tabs"
            className="inline-flex w-full max-w-md flex-col gap-2 rounded-2xl border border-navy/10 bg-white p-1.5 shadow-sm sm:w-auto sm:max-w-none sm:flex-row"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activePortal === "distributor"}
              onClick={() => setActivePortal("distributor")}
              className={cn(
                "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-heading text-sm font-bold transition",
                activePortal === "distributor"
                  ? "bg-navy text-honey shadow-sm"
                  : "text-navy/75 hover:bg-light-grey hover:text-navy"
              )}
            >
              <Building2 className="h-4 w-4" />
              <span>Distributor Portal</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activePortal === "shop-owner"}
              onClick={() => setActivePortal("shop-owner")}
              className={cn(
                "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-heading text-sm font-bold transition",
                activePortal === "shop-owner"
                  ? "bg-navy text-honey shadow-sm"
                  : "text-navy/75 hover:bg-light-grey hover:text-navy"
              )}
            >
              <Store className="h-4 w-4" />
              <span>Shop Owner Portal</span>
            </button>
          </div>
        </div>

        {/* Portal Content Card */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-dashboard">
          {activePortal === "distributor" ? (
            <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
              {/* Left Copy */}
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-light-grey px-3 py-1 text-xs font-bold text-navy">
                  Web Dashboard • Warehouse &amp; Sales Team
                </span>
                <h3 className="mt-3 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
                  Distributor Portal
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-navy/75 sm:text-base">
                  Take full command of your product catalog, wholesale pricing,
                  incoming orders, delivery dispatches, and shop credit balances
                  from one fast desktop dashboard.
                </p>

                <ul className="mt-6 space-y-3">
                  {[
                    "Manage products, photos, live stock quantities, wholesale prices & special discounts",
                    "Approve retail shops and configure individual Credit Limits per shop",
                    "Receive instant New Order notifications with optional sound alerts",
                    "Accept orders to trigger Auto Stock Deduction and generate printable PDF invoices",
                    "Verify uploaded bank slips with 1 click to auto-update shop credit balances",
                    "Export daily sales, top-selling items & Outstanding Credit reports (Excel / PDF)",
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs text-navy/85 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-honey-dark" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => openDemoModal("Distributor Portal Tab")}
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 font-heading text-sm font-bold text-white shadow-sm transition hover:bg-navy-light"
                >
                  <span>See Distributor Portal Live</span>
                  <ArrowRight className="h-4 w-4 text-honey" />
                </button>
              </div>

              {/* Right Interactive-Style Distributor Mockup */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-navy/10 bg-light-grey/45 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/10 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-honey">
                        <Bell className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-heading text-xs font-bold text-navy sm:text-sm">
                          Incoming Wholesale Queue
                        </p>
                        <p className="text-[11px] text-navy/65">
                          3 orders awaiting warehouse action
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-honey/30 px-2.5 py-1 font-heading text-[10px] font-bold text-navy">
                      Sound Alert ON
                    </span>
                  </div>

                  {/* Mock Order Cards */}
                  <div className="mt-4 space-y-3">
                    {[
                      {
                        shop: "Lanka Fresh Grocers",
                        id: "#B2B-5021",
                        total: "Rs. 148,500",
                        payment: "Credit (Within Limit)",
                        action: "Accept & Deduct Stock",
                        highlight: true,
                      },
                      {
                        shop: "MedCare Pharmacy",
                        id: "#B2B-5020",
                        total: "Rs. 92,000",
                        payment: "Cash on Delivery",
                        action: "Print PDF Invoice",
                        highlight: false,
                      },
                      {
                        shop: "Apex Hardware Mart",
                        id: "#B2B-5019",
                        total: "Rs. 215,400",
                        payment: "Bank Slip Uploaded",
                        action: "Approve Payment",
                        highlight: false,
                      },
                    ].map((ord) => (
                      <div
                        key={ord.id}
                        className="flex flex-col justify-between gap-3 rounded-xl border border-navy/10 bg-white p-3.5 shadow-sm sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-heading text-xs font-bold text-navy">
                              {ord.id}
                            </span>
                            <span className="truncate text-xs font-semibold text-navy/85">
                              {ord.shop}
                            </span>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-navy/65">
                            <span className="font-heading font-bold text-navy">
                              {ord.total}
                            </span>
                            <span>•</span>
                            <span>{ord.payment}</span>
                          </div>
                        </div>
                        <span
                          className={cn(
                            "inline-flex shrink-0 items-center justify-center rounded-lg px-3 py-1.5 font-heading text-[11px] font-bold",
                            ord.highlight
                              ? "bg-navy text-honey"
                              : "bg-light-grey text-navy"
                          )}
                        >
                          {ord.action}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Mini KPI Footer */}
                  <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                    <div className="rounded-xl bg-white p-2.5 shadow-sm">
                      <p className="text-[10px] text-navy/60">Auto Stock</p>
                      <p className="font-heading text-xs font-extrabold text-navy sm:text-sm">
                        Synced
                      </p>
                    </div>
                    <div className="rounded-xl bg-white p-2.5 shadow-sm">
                      <p className="text-[10px] text-navy/60">PDF Bills</p>
                      <p className="font-heading text-xs font-extrabold text-navy sm:text-sm">
                        1-Click
                      </p>
                    </div>
                    <div className="rounded-xl bg-white p-2.5 shadow-sm">
                      <p className="text-[10px] text-navy/60">Credit Reports</p>
                      <p className="font-heading text-xs font-extrabold text-navy sm:text-sm">
                        Excel / PDF
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
              {/* Left Copy */}
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-honey/25 px-3 py-1 text-xs font-bold text-navy">
                  <Smartphone className="h-3.5 w-3.5" />
                  Mobile-Responsive Web • No App Download Required
                </span>
                <h3 className="mt-3 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
                  Shop Owner Portal
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-navy/75 sm:text-base">
                  Built for busy retail shop owners to browse wholesale stock,
                  place repeat orders in seconds, track incoming deliveries, and
                  upload bank slips directly from Chrome or Safari.
                </p>

                <ul className="mt-6 space-y-3">
                  {[
                    "Works smoothly on any smartphone browser or PC — zero app install friction",
                    "Browse live distributor catalogs with transparent wholesale prices & discounts",
                    "1-Click Re-order to repeat previous weekly orders in seconds",
                    "Select Cash on Delivery or Credit with instant visibility of remaining Credit Limit",
                    "Track live 'Out for Delivery' updates and confirm receipt via OTP or 1 tap",
                    "Snap and upload Bank Deposit Slips straight from the phone to settle credit",
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs text-navy/85 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-honey-dark" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => openDemoModal("Shop Owner Portal Tab")}
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-honey px-5 py-3 font-heading text-sm font-bold text-navy shadow-sm transition hover:bg-honey-dark"
                >
                  <span>Preview Shop Owner Experience</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Right Phone-Browser Shop Owner Mockup */}
              <div className="flex justify-center lg:col-span-6">
                <div className="w-full max-w-sm rounded-[2rem] border-[6px] border-navy bg-light-grey/50 p-4 shadow-dashboard">
                  {/* Phone Browser Top Bar */}
                  <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-[11px] text-navy/70 shadow-sm">
                    <span className="font-heading font-bold text-navy">
                      app.bee2bix.com
                    </span>
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                      Shop Portal
                    </span>
                  </div>

                  {/* Credit Limit Card */}
                  <div className="mt-3 rounded-2xl bg-navy p-4 text-white">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-light-grey/80">
                        Available Credit Limit
                      </span>
                      <CreditCard className="h-4 w-4 text-honey" />
                    </div>
                    <p className="mt-1 font-heading text-xl font-extrabold text-honey">
                      Rs. 185,000
                    </p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                      <div className="h-full w-[62%] rounded-full bg-honey" />
                    </div>
                    <p className="mt-1.5 text-[10px] text-light-grey/75">
                      Used Rs. 115,000 of Rs. 300,000 limit
                    </p>
                  </div>

                  {/* Quick Actions */}
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl bg-white p-3 shadow-sm">
                      <Repeat className="h-4 w-4 text-honey-dark" />
                      <p className="mt-1.5 font-heading text-xs font-bold text-navy">
                        1-Click Re-order
                      </p>
                      <p className="text-[10px] text-navy/65">
                        Last week&apos;s 18 items
                      </p>
                    </div>
                    <div className="rounded-xl bg-white p-3 shadow-sm">
                      <Upload className="h-4 w-4 text-navy" />
                      <p className="mt-1.5 font-heading text-xs font-bold text-navy">
                        Upload Bank Slip
                      </p>
                      <p className="text-[10px] text-navy/65">
                        Update credit fast
                      </p>
                    </div>
                  </div>

                  {/* Active Delivery Banner */}
                  <div className="mt-3 rounded-xl border border-honey/50 bg-white p-3 shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-honey/25 text-navy">
                          <Truck className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="font-heading text-xs font-bold text-navy">
                            Out for Delivery Today
                          </p>
                          <p className="text-[10px] text-navy/65">
                            Order #B2B-5014 • OTP: 4829
                          </p>
                        </div>
                      </div>
                      <span className="rounded-lg bg-navy px-2.5 py-1 font-heading text-[10px] font-bold text-honey">
                        Received
                      </span>
                    </div>
                  </div>

                  {/* Mini Cart Bar */}
                  <div className="mt-3 flex items-center justify-between rounded-xl bg-honey px-3.5 py-2.5 text-navy">
                    <span className="flex items-center gap-1.5 font-heading text-xs font-bold">
                      <ShoppingBag className="h-4 w-4" />
                      Cart • 12 Wholesale Packs
                    </span>
                    <span className="font-heading text-xs font-extrabold">
                      Checkout →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
