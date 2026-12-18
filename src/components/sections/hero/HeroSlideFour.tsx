"use client";

import React from "react";
import Image from "next/image";
import {
  BarChart3,
  CheckCircle2,
  Clock,
  FileCheck2,
  Layers,
  Repeat,
  ShieldCheck,
} from "lucide-react";

const leftCapabilities = [
  {
    icon: Repeat,
    title: "1-Click Re-Ordering",
    desc: "Shop owners reorder past baskets in seconds from any browser",
  },
  {
    icon: Clock,
    title: "Live Order Tracking",
    desc: "Real-time visibility from Accepted to Out for Delivery",
  },
  {
    icon: FileCheck2,
    title: "PDF Bills & OTP Verify",
    desc: "Auto printable invoices plus SMS OTP / QR delivery proof",
  },
  {
    icon: Layers,
    title: "Multi-Industry Ready",
    desc: "Tailored for groceries, pharmacies, hardware & FMCG",
  },
];

const workflowStages = [
  { label: "Stage 1 • Onboarding & Credit", pct: "100%", width: "w-full" },
  { label: "Stage 2 • Order Placement", pct: "85%", width: "w-[85%]" },
  { label: "Stage 3 • Auto Stock & Invoice", pct: "70%", width: "w-[70%]" },
  { label: "Stage 4 • Out for Delivery", pct: "48%", width: "w-[48%]" },
  { label: "Stage 5 • Payment & Reports", pct: "35%", width: "w-[35%]" },
];

const timelineEvents = [
  { title: "#B2B-1258 Order Placed", time: "Today, 09:15 AM", done: true },
  { title: "Auto Stock Deducted & PDF Bill", time: "Today, 09:38 AM", done: true },
  { title: "Out for Delivery (Route A)", time: "Today, 11:30 AM", done: false },
  { title: "OTP Delivery Confirmation", time: "Pending Arrival", done: false },
];

export function HeroSlideFour() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-6 pt-4 sm:px-6 sm:pb-8 sm:pt-6 lg:px-8 lg:pt-8">
      {/* Top Split Area (Image 10 layout) */}
      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Headline */}
        <div className="lg:col-span-5">
          {/* <span className="inline-flex items-center gap-1.5 rounded-full bg-light-grey px-3.5 py-1 text-xs font-semibold text-navy">
            <CreditCard className="h-3.5 w-3.5 text-honey-dark" />
            Built for Multi-Industry B2B Scale
          </span> */}

          <h2 className="mt-2 font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-navy sm:mt-4 sm:text-4xl lg:text-[46px]">
            Smarter
            <span className="mt-1 block text-honey-dark">Wholesale</span>
            <span className="mt-1 block text-navy">Starts Here.</span>
          </h2>

          <div className="mt-4 h-1.5 w-14 rounded-full bg-honey" />

          <p className="mt-4 max-w-md text-sm leading-relaxed text-navy/80 sm:text-base">
            Track every retail order, enforce shop credit limits automatically,
            approve bank slip payments, and keep groceries, pharmacies, and
            hardware stores supplied without delays.
          </p>
        </div>

        {/* Right Operations Photo (Image 6 - clean Navy & Honey technician with tablet) */}
        <div className="lg:col-span-7">
          <div className="relative h-56 overflow-hidden rounded-3xl border border-navy/10 shadow-dashboard sm:h-72">
            <Image
              src="/images/operations-tablet.jpg"
              alt="Operations supervisor checking live Bee2Bix wholesale fulfillment on tablet"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-center"
            />
            {/* Floating Top-Right Insight Pill (matches Image 10) */}
            <div className="absolute right-2.5 top-2.5 flex items-center gap-2 rounded-xl bg-navy/95 px-3 py-2 text-white shadow-lg backdrop-blur-sm sm:right-4 sm:top-4 sm:gap-2.5 sm:px-4 sm:py-2.5">
              <BarChart3 className="h-4 w-4 shrink-0 text-honey sm:h-5 sm:w-5" />
              <div className="leading-tight">
                <p className="font-heading text-[11px] font-bold text-honey sm:text-xs">
                  Real-Time
                </p>
                <p className="text-[10px] text-light-grey sm:text-[11px]">
                  Order &amp; Credit Insight
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Split Area: 4 Left Capabilities + Right Fulfillment Dashboard (Image 10 bottom) */}
      <div className="mt-6 grid items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Left 4 Capability Rows: 1 col mobile, 2x2 tablet, vertical stack desktop */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-4 lg:flex lg:flex-col lg:justify-between lg:gap-3.5">
          {leftCapabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-2xl border border-navy/10 bg-white p-3.5 shadow-sm transition hover:border-honey/60"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-grey text-navy sm:h-11 sm:w-11">
                  <Icon className="h-5 w-5 text-navy" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading text-sm font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-navy/70">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Bee2Bix Fulfillment & Credit Dashboard */}
        <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-dashboard lg:col-span-8">
          <div className="grid h-full md:grid-cols-12">
            {/* Compact Navy Sidebar */}
            <aside className="hidden flex-col justify-between bg-navy p-3.5 text-white md:col-span-3 md:flex">
              <div>
                <div className="rounded-lg bg-white px-2 py-1">
                  <Image
                    src="/images/bee2bix-logo.png"
                    alt="Bee2Bix"
                    width={84}
                    height={24}
                    className="h-4 w-auto object-contain"
                  />
                </div>
                <div className="mt-4 space-y-1 text-[11px]">
                  <div className="rounded-lg bg-honey px-2.5 py-1.5 font-heading font-bold text-navy">
                    Fulfillment
                  </div>
                  <div className="px-2.5 py-1 text-light-grey/80">Order Queue</div>
                  <div className="px-2.5 py-1 text-light-grey/80">Delivery OTP</div>
                  <div className="px-2.5 py-1 text-light-grey/80">Bank Slips</div>
                  <div className="px-2.5 py-1 text-light-grey/80">Credit Report</div>
                </div>
              </div>
              <div className="mt-4 rounded-xl border border-honey/25 bg-navy-light p-2.5 text-center">
                <ShieldCheck className="mx-auto h-5 w-5 text-honey" />
                <p className="mt-1 font-heading text-[11px] font-bold text-white">
                  Connected.
                </p>
                <p className="text-[10px] text-light-grey/80">
                  Every portal. Every order.
                </p>
              </div>
            </aside>

            {/* Dashboard Content */}
            <div className="bg-light-grey/35 p-3.5 sm:p-4 md:col-span-9">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-heading text-sm font-bold text-navy">
                  Order Fulfillment &amp; Credit Dashboard
                </h3>
                <span className="shrink-0 rounded-md bg-white px-2.5 py-0.5 text-[10px] font-semibold text-navy shadow-sm">
                  Live Web Sync
                </span>
              </div>

              {/* 4 Compact KPIs */}
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  { label: "Daily Orders", value: "128", tag: "▲ 18.6%" },
                  { label: "Packing Queue", value: "45", tag: "PDF Ready" },
                  { label: "Delivered", value: "68", tag: "OTP Verified" },
                  { label: "Credit Review", value: "15", tag: "Auto Guard" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="min-w-0 rounded-xl bg-white p-2.5 shadow-sm"
                  >
                    <p className="truncate text-[10px] text-navy/60">{kpi.label}</p>
                    <p className="font-heading text-base font-extrabold text-navy">
                      {kpi.value}
                    </p>
                    <p className="truncate text-[9px] font-semibold text-emerald-600">
                      {kpi.tag}
                    </p>
                  </div>
                ))}
              </div>

              {/* 3-Column Analytics Panel */}
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {/* 5-Step Progress Bars */}
                <div className="rounded-xl bg-white p-3 shadow-sm">
                  <p className="font-heading text-[11px] font-bold text-navy">
                    5-Step Workflow Progress
                  </p>
                  <div className="mt-2.5 space-y-2">
                    {workflowStages.map((s) => (
                      <div key={s.label}>
                        <div className="flex justify-between gap-2 text-[10px]">
                          <span className="min-w-0 truncate text-navy/80">
                            {s.label}
                          </span>
                          <span className="shrink-0 font-heading font-bold text-navy">
                            {s.pct}
                          </span>
                        </div>
                        <div className="mt-1 h-1.5 w-full rounded-full bg-light-grey">
                          <div
                            className={`h-full rounded-full bg-navy ${s.width}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Order Timeline */}
                <div className="rounded-xl bg-white p-3 shadow-sm">
                  <p className="font-heading text-[11px] font-bold text-navy">
                    Live Order Timeline
                  </p>
                  <div className="mt-2.5 space-y-2.5">
                    {timelineEvents.map((ev) => (
                      <div key={ev.title} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            ev.done ? "text-honey-dark" : "text-navy/25"
                          }`}
                        />
                        <div className="min-w-0 leading-tight">
                          <p className="font-heading text-[10px] font-bold text-navy">
                            {ev.title}
                          </p>
                          <p className="text-[9px] text-navy/60">{ev.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery & Credit Donut */}
                <div className="rounded-xl bg-white p-3 shadow-sm sm:col-span-2 xl:col-span-1">
                  <p className="font-heading text-[11px] font-bold text-navy">
                    Fulfillment Rate
                  </p>
                  <div className="mt-2 flex flex-col items-center">
                    <div className="relative h-24 w-24">
                      <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                        <circle
                          cx="18"
                          cy="18"
                          r="14"
                          fill="none"
                          stroke="#EAF0F3"
                          strokeWidth="4"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="14"
                          fill="none"
                          stroke="#142B3B"
                          strokeWidth="4"
                          strokeDasharray="84 100"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="14"
                          fill="none"
                          stroke="#F5B942"
                          strokeWidth="4"
                          strokeDasharray="10 100"
                          strokeDashoffset="-84"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="font-heading text-base font-extrabold text-navy">
                          96%
                        </span>
                        <span className="text-[8px] text-navy/60">On-Time</span>
                      </div>
                    </div>
                    <div className="mt-2 flex w-full max-w-[200px] justify-between text-[10px]">
                      <span className="text-navy/75">OTP Verified</span>
                      <span className="font-heading font-bold text-navy">92%</span>
                    </div>
                    <div className="flex w-full max-w-[200px] justify-between text-[10px]">
                      <span className="text-navy/75">In Transit</span>
                      <span className="font-heading font-bold text-honey-dark">
                        6%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
