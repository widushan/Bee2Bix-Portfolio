"use client";

import React from "react";
import Image from "next/image";
import {
  BarChart3,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  Layers,
  ShieldCheck,
  Store,
  TrendingUp,
  Truck,
  Users,
  Workflow,
} from "lucide-react";

const bottomHighlights = [
  { icon: Users, label: "3 Web Portals", sub: "Connected" },
  { icon: BarChart3, label: "Real-Time Stock", sub: "Visibility" },
  { icon: ShieldCheck, label: "Credit Limit", sub: "Protection" },
  { icon: CheckCircle2, label: "OTP & QR", sub: "Verified Delivery" },
  { icon: Workflow, label: "Automated", sub: "Invoicing" },
  { icon: Layers, label: "Multi-Industry", sub: "Ready" },
];

export function HeroSlideOne() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-6 pt-4 sm:px-6 sm:pb-8 sm:pt-6 lg:px-8 lg:pt-8">
      {/* Centered Headline Block (Image 7 layout) */}
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-heading text-2xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
          Your Entire Wholesale Business.
        </h1>
        <div className="mt-2.5 inline-flex max-w-full items-center justify-center rounded-2xl bg-navy px-4 py-2 shadow-md sm:px-8 sm:py-2.5">
          <span className="font-heading text-xl font-extrabold tracking-tight text-honey sm:text-3xl md:text-4xl lg:text-[42px]">
            One Smart Platform.
          </span>
        </div>
        <p className="mt-3.5 text-xs leading-relaxed text-navy/80 sm:text-base">
          Unifying Distributors, Shop Owners, Inventory, Credit Control, and
          Delivery in one seamless web system.
        </p>
        <p className="mt-1 font-heading text-xs font-bold text-navy sm:text-base">
          All Connected, All Simplified — Built for every type of wholesale business.
        </p>
      </div>

      {/* Central Ecosystem Stage: 5 Floating Module Cards + Laptop Dashboard */}
      <div className="relative mt-6 sm:mt-8 lg:mt-10">
        {/* Top Floating Cards Row: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:items-end">
          {/* Card 1: Inventory & Warehouse */}
          <div className="flex overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card-float">
            <div className="min-w-0 flex-1 p-3.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-light-grey text-navy">
                <Boxes className="h-4 w-4" />
              </div>
              <h3 className="mt-2 font-heading text-xs font-bold uppercase tracking-wide text-navy">
                Inventory &amp; Stock
              </h3>
              <ul className="mt-1.5 space-y-1 text-[11px] text-navy/75">
                <li>• Auto Stock Deduction</li>
                <li>• Wholesale Tier Prices</li>
                <li>• Special Discounts</li>
                <li>• Low Stock Alerts</li>
              </ul>
            </div>
            <div className="relative w-24 shrink-0 sm:w-28">
              <Image
                src="/images/warehouse-stock.jpg"
                alt="Warehouse inventory control"
                fill
                sizes="(max-width: 640px) 96px, 112px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Card 2: Shop Owner Network (Elevated Center on Desktop) */}
          <div className="flex overflow-hidden rounded-2xl border border-honey/50 bg-white shadow-card-float lg:-translate-y-3">
            <div className="min-w-0 flex-1 p-3.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-honey/25 text-navy">
                <Store className="h-4 w-4" />
              </div>
              <h3 className="mt-2 font-heading text-xs font-bold uppercase tracking-wide text-navy">
                Shop Owner Portal
              </h3>
              <ul className="mt-1.5 space-y-1 text-[11px] text-navy/75">
                <li>• Mobile-Responsive Web</li>
                <li>• 1-Click Re-ordering</li>
                <li>• Auto Credit Limit Check</li>
                <li>• COD or Credit Orders</li>
              </ul>
            </div>
            <div className="relative w-24 shrink-0 sm:w-28">
              <Image
                src="/images/warehouse-team.jpg"
                alt="B2B wholesale ordering team"
                fill
                sizes="(max-width: 640px) 96px, 112px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Card 3: Order Processing + Real-Time Badge */}
          <div className="relative sm:col-span-2 lg:col-span-1">
            <div className="flex overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card-float">
              <div className="min-w-0 flex-1 p-3.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-light-grey text-navy">
                  <ClipboardCheck className="h-4 w-4" />
                </div>
                <h3 className="mt-2 font-heading text-xs font-bold uppercase tracking-wide text-navy">
                  Order Processing
                </h3>
                <ul className="mt-1.5 space-y-1 text-[11px] text-navy/75">
                  <li>• Instant Sound Alerts</li>
                  <li>• Accept &amp; Pack Queue</li>
                  <li>• Printable PDF Invoices</li>
                  <li>• Multi-Shop Approvals</li>
                </ul>
              </div>
              <div className="relative w-24 shrink-0 sm:w-32 lg:w-28">
                <Image
                  src="/images/operations-tablet.jpg"
                  alt="Order processing dashboard on tablet"
                  fill
                  sizes="(max-width: 640px) 96px, 128px"
                  className="object-cover"
                />
              </div>
            </div>
            {/* Floating Navy/Honey Insight Pill */}
            <div className="mt-2.5 flex items-center gap-2.5 rounded-xl bg-navy px-4 py-2 text-white shadow-lg lg:absolute lg:-bottom-6 lg:right-2 lg:z-20 lg:mt-0">
              <TrendingUp className="h-5 w-5 shrink-0 text-honey" />
              <div className="leading-tight">
                <p className="font-heading text-xs font-bold text-honey">
                  Real-time Insights.
                </p>
                <p className="text-[11px] text-light-grey">Better Wholesale Decisions.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Row: Laptop First on Mobile/Tablet, Centered 3-6-3 on Desktop */}
        <div className="mt-5 grid grid-cols-1 items-center gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-12 lg:gap-5">
          {/* Bottom-Left Card: Dispatch & Delivery */}
          <div className="order-2 lg:order-1 lg:col-span-3">
            <div className="flex overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card-float">
              <div className="min-w-0 flex-1 p-3.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-light-grey text-navy">
                  <Truck className="h-4 w-4" />
                </div>
                <h3 className="mt-2 font-heading text-xs font-bold uppercase tracking-wide text-navy">
                  Dispatch &amp; Delivery
                </h3>
                <ul className="mt-1.5 space-y-1 text-[11px] text-navy/75">
                  <li>• Out for Delivery Status</li>
                  <li>• SMS OTP Verification</li>
                  <li>• QR Code Confirmation</li>
                  <li>• Shop Delivery Alerts</li>
                </ul>
              </div>
              <div className="relative w-20 shrink-0 sm:w-24">
                <Image
                  src="/images/warehouse-stock.jpg"
                  alt="Wholesale delivery dispatch"
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Center Laptop Mockup */}
          <div className="order-1 sm:col-span-2 lg:order-2 lg:col-span-6">
            <div className="mx-auto max-w-2xl">
              {/* Laptop Screen Bezel */}
              <div className="rounded-t-2xl border-[5px] border-navy bg-navy p-1 shadow-dashboard sm:border-[6px]">
                <div className="overflow-hidden rounded-lg bg-white">
                  <div className="grid grid-cols-12">
                    {/* Mini Navy Sidebar */}
                    <div className="col-span-3 hidden bg-navy p-3 text-white sm:block">
                      <div className="flex items-center gap-1.5 rounded-md bg-white px-2 py-1">
                        <Image
                          src="/images/bee2bix-logo.png"
                          alt="Bee2Bix"
                          width={74}
                          height={22}
                          className="h-4 w-auto object-contain"
                        />
                      </div>
                      <div className="mt-3 space-y-1.5 text-[10px]">
                        <div className="rounded-md bg-honey px-2 py-1 font-semibold text-navy">
                          Dashboard
                        </div>
                        <div className="px-2 py-1 text-light-grey/80">Orders Queue</div>
                        <div className="px-2 py-1 text-light-grey/80">Products &amp; Stock</div>
                        <div className="px-2 py-1 text-light-grey/80">Retail Shops</div>
                        <div className="px-2 py-1 text-light-grey/80">Credit &amp; Slips</div>
                        <div className="px-2 py-1 text-light-grey/80">Dispatch</div>
                        <div className="px-2 py-1 text-light-grey/80">Reports</div>
                      </div>
                    </div>

                    {/* Mini Dashboard Body */}
                    <div className="col-span-12 bg-light-grey/40 p-2.5 sm:col-span-9 sm:p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-heading text-xs font-bold text-navy">
                          Bee2Bix Distributor Overview
                        </span>
                        <span className="rounded-md border border-navy/10 bg-white px-2 py-0.5 text-[10px] font-medium text-navy/70">
                          This Month
                        </span>
                      </div>

                      {/* 4 Mini KPI Cards */}
                      <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        <div className="min-w-0 rounded-lg bg-white p-2 shadow-sm">
                          <p className="truncate text-[9px] text-navy/60">Wholesale Sales</p>
                          <p className="font-heading text-xs font-bold text-navy">
                            Rs. 24.5M
                          </p>
                          <p className="text-[9px] font-semibold text-emerald-600">
                            ▲ 23.8%
                          </p>
                        </div>
                        <div className="min-w-0 rounded-lg bg-white p-2 shadow-sm">
                          <p className="truncate text-[9px] text-navy/60">Total Orders</p>
                          <p className="font-heading text-xs font-bold text-navy">
                            1,860
                          </p>
                          <p className="text-[9px] font-semibold text-emerald-600">
                            ▲ 18.6%
                          </p>
                        </div>
                        <div className="min-w-0 rounded-lg bg-white p-2 shadow-sm">
                          <p className="truncate text-[9px] text-navy/60">Retail Shops</p>
                          <p className="font-heading text-xs font-bold text-navy">
                            1,230
                          </p>
                          <p className="text-[9px] font-semibold text-emerald-600">
                            ▲ 24.2%
                          </p>
                        </div>
                        <div className="min-w-0 rounded-lg bg-white p-2 shadow-sm">
                          <p className="truncate text-[9px] text-navy/60">Ready Dispatch</p>
                          <p className="font-heading text-xs font-bold text-navy">
                            458
                          </p>
                          <p className="text-[9px] font-semibold text-honey-dark">
                            Live Queue
                          </p>
                        </div>
                      </div>

                      {/* Charts Row */}
                      <div className="mt-2.5 grid gap-2 sm:grid-cols-12">
                        {/* Order Funnel */}
                        <div className="rounded-lg bg-white p-2.5 shadow-sm sm:col-span-5">
                          <p className="font-heading text-[10px] font-bold text-navy">
                            Order Pipeline
                          </p>
                          <div className="mt-2 space-y-1.5">
                            {[
                              { label: "Placed", count: "1,860", width: "w-full", color: "bg-navy" },
                              { label: "Accepted", count: "1,640", width: "w-4/5", color: "bg-navy-light" },
                              { label: "Dispatched", count: "1,490", width: "w-3/5", color: "bg-honey-dark" },
                              { label: "OTP Paid", count: "1,380", width: "w-1/2", color: "bg-honey" },
                            ].map((stage) => (
                              <div key={stage.label} className="flex items-center gap-1.5">
                                <div className="w-14 shrink-0 sm:w-16">
                                  <div
                                    className={`h-2.5 rounded-sm ${stage.width} ${stage.color}`}
                                  />
                                </div>
                                <span className="truncate text-[9px] text-navy/70">
                                  {stage.label}
                                </span>
                                <span className="ml-auto shrink-0 font-heading text-[9px] font-bold text-navy">
                                  {stage.count}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Revenue Line Chart SVG */}
                        <div className="rounded-lg bg-white p-2.5 shadow-sm sm:col-span-7">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-heading text-[10px] font-bold text-navy">
                              Wholesale Volume
                            </p>
                            <span className="shrink-0 rounded bg-honey/25 px-1.5 py-0.5 text-[8px] font-bold text-navy">
                              Peak: Rs. 2.4M
                            </span>
                          </div>
                          <svg
                            viewBox="0 0 220 75"
                            className="mt-1.5 h-[72px] w-full"
                            aria-label="Wholesale volume trend chart"
                          >
                            <defs>
                              <linearGradient id="slide1Area" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#F5B942" stopOpacity="0.4" />
                                <stop offset="100%" stopColor="#F5B942" stopOpacity="0.02" />
                              </linearGradient>
                            </defs>
                            <path
                              d="M0,62 C25,58 45,35 72,38 C98,41 118,22 145,26 C172,30 192,14 220,18 L220,75 L0,75 Z"
                              fill="url(#slide1Area)"
                            />
                            <path
                              d="M0,62 C25,58 45,35 72,38 C98,41 118,22 145,26 C172,30 192,14 220,18"
                              fill="none"
                              stroke="#142B3B"
                              strokeWidth="2.5"
                            />
                            <circle cx="72" cy="38" r="3" fill="#F5B942" stroke="#142B3B" strokeWidth="1.5" />
                            <circle cx="145" cy="26" r="3.5" fill="#F5B942" stroke="#142B3B" strokeWidth="1.5" />
                            <circle cx="205" cy="17" r="3" fill="#F5B942" stroke="#142B3B" strokeWidth="1.5" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Laptop Base */}
              <div className="mx-auto h-3 w-full rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-400 shadow-md sm:w-[104%] sm:-translate-x-[2%]">
                <div className="mx-auto h-1 w-20 rounded-b-md bg-navy/30" />
              </div>
            </div>
          </div>

          {/* Bottom-Right Card: Credit & Reports */}
          <div className="order-3 lg:order-3 lg:col-span-3">
            <div className="flex overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card-float">
              <div className="min-w-0 flex-1 p-3.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-honey/25 text-navy">
                  <CreditCard className="h-4 w-4" />
                </div>
                <h3 className="mt-2 font-heading text-xs font-bold uppercase tracking-wide text-navy">
                  Credit &amp; Reports
                </h3>
                <ul className="mt-1.5 space-y-1 text-[11px] text-navy/75">
                  <li>• Bank Slip Uploads</li>
                  <li>• Auto Credit Updates</li>
                  <li>• Outstanding Ledgers</li>
                  <li>• Excel / PDF Exports</li>
                </ul>
              </div>
              <div className="relative w-20 shrink-0 sm:w-24">
                <Image
                  src="/images/warehouse-team.jpg"
                  alt="Wholesale credit and accounting"
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 6-Icon Strip (Image 7 footer strip) */}
      <div className="mt-6 rounded-2xl border border-navy/10 bg-white px-3 py-4 shadow-sm sm:mt-7 sm:px-4">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {bottomHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-light-grey text-navy">
                  <Icon className="h-5 w-5 text-navy" />
                </div>
                <p className="mt-2 font-heading text-xs font-bold text-navy">
                  {item.label}
                </p>
                <p className="text-[11px] text-navy/65">{item.sub}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
