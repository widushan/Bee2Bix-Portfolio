"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  FileText,
  PackageCheck,
  ShoppingCart,
  Truck,
  UserCheck,
} from "lucide-react";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

const processNodes = [
  { icon: UserCheck, title: "Shop Onboarding", sub: "& Credit Limit" },
  { icon: ShoppingCart, title: "Browser Order", sub: "& 1-Click Re-order" },
  { icon: FileText, title: "Auto Stock & Bill", sub: "Printable PDF" },
  { icon: Truck, title: "OTP Delivery", sub: "Verified Receipt" },
  { icon: BarChart3, title: "Credit & Reports", sub: "Excel / PDF" },
];

const topCategories = [
  { name: "Grocery & FMCG", orders: 320, percent: "w-[92%]" },
  { name: "Pharmacy Supplies", orders: 280, percent: "w-[80%]" },
  { name: "Hardware & Tools", orders: 210, percent: "w-[64%]" },
  { name: "Beverages & Dairy", orders: 180, percent: "w-[54%]" },
];

export function HeroSlideThree() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="mx-auto max-w-7xl px-4 pb-6 pt-4 sm:px-6 sm:pb-8 sm:pt-6 lg:px-8 lg:pt-8">
      {/* Top Split Section (Image 9 layout) */}
      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Headline + 2 CTA Buttons */}
        <div className="lg:col-span-5">
          {/* <span className="inline-flex items-center gap-1.5 rounded-full bg-light-grey px-3.5 py-1 text-xs font-semibold text-navy">
            <ShieldCheck className="h-3.5 w-3.5 text-honey-dark" />
            Super Admin • Distributor • Shop Owner
          </span> */}

          <h2 className="mt-2 font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-navy sm:mt-4 sm:text-4xl lg:text-[46px]">
            Every Portal.
            <span className="mt-1 block text-honey-dark">
              Perfectly Connected.
            </span>
          </h2>

          <div className="mt-4 h-1.5 w-14 rounded-full bg-honey" />

          <p className="mt-4 max-w-md text-sm leading-relaxed text-navy/80 sm:text-base">
            From Admin subscription setup to Distributor warehouse stock
            and mobile-responsive Shop Owner ordering — Bee2Bix keeps your
            entire wholesale network moving smoothly.
          </p>

          {/* Dual CTA Buttons */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="#workflow-bar"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 font-heading text-sm font-bold text-white shadow-md transition hover:bg-navy-light sm:w-auto"
            >
              <span>Explore Workflow</span>
              <ArrowRight className="h-4 w-4 text-honey" />
            </Link>
            <button
              type="button"
              onClick={() => openDemoModal("Hero Slide 3")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-navy bg-white px-6 py-2.5 font-heading text-sm font-bold text-navy transition hover:bg-light-grey sm:w-auto"
            >
              <span>Book a Demo</span>
              <Calendar className="h-4 w-4 text-honey-dark" />
            </button>
          </div>
        </div>

        {/* Right Warehouse Team Photo (Image 5 - clean Navy & Honey warehouse team) */}
        <div className="lg:col-span-7">
          <div className="relative h-52 overflow-hidden rounded-3xl border border-navy/10 shadow-dashboard sm:h-72 lg:h-80">
            <Image
              src="/images/warehouse-team.jpg"
              alt="Distributor manager and warehouse staff reviewing wholesale orders"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/25 via-transparent to-transparent" />
            {/* <div className="absolute right-4 top-4 rounded-xl bg-navy/95 px-3.5 py-2 text-white shadow-lg backdrop-blur-sm">
              <p className="font-heading text-xs font-bold text-honey">
                3-Role Web Architecture
              </p>
              <p className="text-[11px] text-light-grey">
                One URL • Role-Based Dashboards
              </p>
            </div> */}
          </div>
        </div>
      </div>

      {/* Dedicated 5-Step Process Strip */}
      <div className="mt-6 rounded-2xl border border-navy/10 bg-white/95 p-3.5 shadow-card-float sm:mt-7 sm:p-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {processNodes.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className={`flex flex-col items-center rounded-xl bg-light-grey/50 px-3 py-3 text-center transition hover:bg-light-grey/90 ${
                  index === processNodes.length - 1
                    ? "col-span-2 sm:col-span-1"
                    : ""
                }`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-honey shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mt-2 rounded-full bg-honey/25 px-2 py-0.5 font-heading text-[10px] font-bold tracking-wide text-navy">
                  STEP 0{index + 1}
                </span>
                <p className="mt-1.5 font-heading text-xs font-bold text-navy">
                  {step.title}
                </p>
                <p className="text-[11px] text-navy/70">{step.sub}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Connected Dashboard Preview (Image 9 bottom card) */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-dashboard">
        <div className="grid lg:grid-cols-12">
          {/* Mini Sidebar */}
          <aside className="hidden bg-navy p-4 text-white lg:col-span-2 lg:block">
            <div className="rounded-lg bg-white px-2.5 py-1.5">
              <Image
                src="/images/bee2bix-logo.png"
                alt="Bee2Bix"
                width={95}
                height={28}
                className="h-5 w-auto object-contain"
              />
            </div>
            <div className="mt-4 space-y-1.5 text-xs">
              <div className="rounded-lg bg-honey px-3 py-1.5 font-heading font-bold text-navy">
                Dashboard
              </div>
              <div className="px-3 py-1 text-light-grey/80">Super Admin</div>
              <div className="px-3 py-1 text-light-grey/80">Distributors</div>
              <div className="px-3 py-1 text-light-grey/80">Shop Owners</div>
              <div className="px-3 py-1 text-light-grey/80">Orders &amp; Bills</div>
              <div className="px-3 py-1 text-light-grey/80">Credit Ledger</div>
              <div className="px-3 py-1 text-light-grey/80">Analytics</div>
            </div>
          </aside>

          {/* Main Dashboard Area */}
          <div className="bg-light-grey/35 p-3.5 sm:p-5 lg:col-span-10">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
              {[
                { label: "Total Orders", value: "1,860", sub: "▲ 18.5% vs last month" },
                { label: "Wholesale Value", value: "Rs. 24.5M", sub: "▲ 16.8% vs last month" },
                { label: "Pending Bank Slips", value: "23", sub: "Ready for approval" },
                { label: "On-Time Dispatch", value: "98%", sub: "▲ 12.6% OTP verified" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="min-w-0 rounded-xl border border-navy/5 bg-white p-3 shadow-sm"
                >
                  <p className="truncate text-[11px] text-navy/65">{stat.label}</p>
                  <p className="mt-1 font-heading text-base font-extrabold text-navy sm:text-lg">
                    {stat.value}
                  </p>
                  <p className="truncate text-[10px] font-semibold text-emerald-600">
                    {stat.sub}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {/* Portal Activity Summary */}
              <div className="rounded-xl border border-navy/5 bg-white p-4 shadow-sm">
                <p className="font-heading text-xs font-bold text-navy">
                  Live Portal Adoption
                </p>
                <div className="mt-3 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between gap-2 rounded-lg bg-light-grey/60 px-3 py-2">
                    <span className="font-medium text-navy">Super Admin</span>
                    <span className="text-right font-heading font-bold text-navy">
                      Multi-Tenant SaaS
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-lg bg-light-grey/60 px-3 py-2">
                    <span className="font-medium text-navy">Distributors</span>
                    <span className="text-right font-heading font-bold text-navy">
                      48 Warehouses
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-lg bg-honey/20 px-3 py-2">
                    <span className="font-medium text-navy">Shop Owners</span>
                    <span className="text-right font-heading font-bold text-navy">
                      1,230+ Retailers
                    </span>
                  </div>
                </div>
              </div>

              {/* Stock Movement Trend */}
              <div className="rounded-xl border border-navy/5 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-heading text-xs font-bold text-navy">
                    Monthly Order Velocity
                  </p>
                  <PackageCheck className="h-4 w-4 shrink-0 text-honey-dark" />
                </div>
                <svg viewBox="0 0 240 95" className="mt-2 h-24 w-full">
                  <path
                    d="M8,80 C45,74 75,44 115,48 C155,52 180,24 232,20"
                    fill="none"
                    stroke="#142B3B"
                    strokeWidth="2.5"
                  />
                  <circle cx="115" cy="48" r="4" fill="#F5B942" stroke="#142B3B" strokeWidth="2" />
                  <circle cx="232" cy="20" r="4" fill="#F5B942" stroke="#142B3B" strokeWidth="2" />
                </svg>
              </div>

              {/* Top Categories Bars */}
              <div className="rounded-xl border border-navy/5 bg-white p-4 shadow-sm md:col-span-2 xl:col-span-1">
                <p className="font-heading text-xs font-bold text-navy">
                  Top Industries on Bee2Bix
                </p>
                <div className="mt-3 space-y-2.5">
                  {topCategories.map((cat) => (
                    <div key={cat.name}>
                      <div className="flex justify-between gap-2 text-[11px]">
                        <span className="truncate text-navy/80">{cat.name}</span>
                        <span className="shrink-0 font-heading font-bold text-navy">
                          {cat.orders}
                        </span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-light-grey">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r from-navy to-honey ${cat.percent}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
