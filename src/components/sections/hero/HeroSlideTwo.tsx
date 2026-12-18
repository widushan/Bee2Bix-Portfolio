"use client";

import React from "react";
import Image from "next/image";
import {
  AlertTriangle,
  Bell,
  Box,
  CheckCircle2,
  ClipboardList,
  RefreshCw,
  Truck,
} from "lucide-react";

const workflowArcNodes = [
  { icon: Box, label: "Stock Check", offset: "xl:translate-x-2" },
  { icon: ClipboardList, label: "Credit & Order Check", offset: "xl:translate-x-5" },
  { icon: RefreshCw, label: "Auto Stock Update", offset: "xl:translate-x-4" },
  { icon: Truck, label: "Dispatch & OTP", offset: "xl:translate-x-0" },
];

const lowStockItems = [
  { name: "Basmati Rice 25kg Bag", available: 15, min: 50 },
  { name: "Paracetamol 500mg Box", available: 10, min: 30 },
  { name: "PVC Pipe 1/2\" Bundle", available: 8, min: 25 },
];

const recentDispatches = [
  { id: "B2B-4587", shop: "Lanka Fresh Grocers", date: "Today", status: "Delivered" },
  { id: "B2B-4586", shop: "MedCare Pharmacy", date: "Today", status: "Out for Delivery" },
  { id: "B2B-4585", shop: "Apex Hardware Mart", date: "Yesterday", status: "PDF Invoiced" },
];

export function HeroSlideTwo() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-6 pt-4 sm:px-6 sm:pb-8 sm:pt-6 lg:px-8 lg:pt-8">
      {/* Top Half Split (Image 8 layout) */}
      <div className="grid items-center gap-6 lg:grid-cols-12">
        {/* Left Headline Column */}
        <div className="lg:col-span-5">
          {/* <span className="inline-flex items-center gap-1.5 rounded-full bg-light-grey px-3.5 py-1 text-xs font-semibold text-navy">
            <PackageCheck className="h-3.5 w-3.5 text-honey-dark" />
            Real-Time Wholesale Inventory
          </span> */}

          <h2 className="mt-2 font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-navy sm:mt-4 sm:text-4xl lg:text-[44px]">
            Know Every Item.
            <span className="mt-1 block text-honey-dark">Move Every Order.</span>
          </h2>

          <div className="mt-4 h-1.5 w-14 rounded-full bg-honey" />

          <p className="mt-4 max-w-md text-sm leading-relaxed text-navy/80 sm:text-base">
            Track distributor stock in real time, deduct inventory automatically
            when orders are accepted, generate printable PDF invoices, and verify
            every shop delivery in one seamless flow.
          </p>
        </div>

        {/* Center 4-Node Workflow Column */}
        <div className="relative z-10 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 lg:col-span-3 lg:grid-cols-1 lg:gap-3.5">
          {workflowArcNodes.map((node) => {
            const Icon = node.icon;
            return (
              <div
                key={node.label}
                className={`flex items-center gap-2.5 rounded-2xl border border-navy/10 bg-white/95 px-3 py-2.5 shadow-card-float ${node.offset}`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-honey">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="font-heading text-xs font-bold leading-snug text-navy">
                  {node.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Right Warehouse Photo (Image 4 - clean Navy & Honey warehouse guy) */}
        <div className="lg:col-span-4">
          <div className="relative h-56 overflow-hidden rounded-3xl border border-navy/10 shadow-dashboard sm:h-72">
            <Image
              src="/images/warehouse-stock.jpg"
              alt="Wholesale warehouse manager tracking stock on tablet"
              fill
              sizes="(max-width: 1024px) 100vw, 35vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl bg-white/95 px-3 py-2 backdrop-blur-sm sm:px-3.5">
              <div className="min-w-0">
                <p className="font-heading text-xs font-bold text-navy">
                  Order #B2B-4587
                </p>
                <p className="truncate text-[11px] text-navy/70">
                  Auto Stock Deducted • Invoice Ready
                </p>
              </div>
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Full-Width Bee2Bix Inventory Dashboard Preview (Image 8 bottom card) */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-dashboard">
        <div className="grid lg:grid-cols-12">
          {/* Left Navy Sidebar */}
          <aside className="hidden flex-col justify-between bg-navy p-4 text-white lg:col-span-2 lg:flex">
            <div>
              <div className="rounded-lg bg-white px-2.5 py-1.5">
                <Image
                  src="/images/bee2bix-logo.png"
                  alt="Bee2Bix"
                  width={95}
                  height={28}
                  className="h-5 w-auto object-contain"
                />
              </div>
              <div className="mt-4 space-y-1 text-xs">
                <div className="rounded-lg bg-honey px-3 py-2 font-heading font-bold text-navy">
                  Dashboard
                </div>
                <div className="rounded-lg px-3 py-1.5 text-light-grey/80">
                  Products &amp; Stock
                </div>
                <div className="rounded-lg px-3 py-1.5 text-light-grey/80">
                  New Orders
                </div>
                <div className="rounded-lg px-3 py-1.5 text-light-grey/80">
                  Shop Credits
                </div>
                <div className="rounded-lg px-3 py-1.5 text-light-grey/80">
                  Dispatch &amp; OTP
                </div>
                <div className="rounded-lg px-3 py-1.5 text-light-grey/80">
                  Reports
                </div>
              </div>
            </div>

            {/* Low Stock Alert Box */}
            <div className="mt-5 rounded-xl border border-honey/30 bg-navy-light p-3">
              <div className="flex items-center gap-1.5 text-honey">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span className="font-heading text-xs font-bold">
                  Low Stock Alert
                </span>
              </div>
              <p className="mt-1 text-[11px] text-light-grey/85">
                5 SKUs below minimum wholesale threshold.
              </p>
              <span className="mt-2 inline-block rounded-lg bg-honey px-2.5 py-1 font-heading text-[10px] font-bold text-navy">
                Restock Queue
              </span>
            </div>
          </aside>

          {/* Right Dashboard Workspace */}
          <div className="bg-light-grey/35 p-3.5 sm:p-5 lg:col-span-10">
            {/* Dashboard Top Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/10 pb-3">
              <div className="min-w-0">
                <h3 className="font-heading text-sm font-bold text-navy sm:text-base">
                  Distributor Inventory &amp; Dispatch Dashboard
                </h3>
                <p className="text-xs text-navy/65">
                  Auto stock deduction synced across all approved retail shops
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="rounded-lg border border-navy/10 bg-white px-3 py-1 text-xs font-medium text-navy">
                  This Month
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-navy shadow-sm">
                  <Bell className="h-4 w-4" />
                </span>
              </div>
            </div>

            {/* 4 KPI Cards */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
              {[
                { label: "Total Inventory Value", value: "Rs. 24.5M", delta: "▲ 16.8% vs last month" },
                { label: "Active Wholesale SKUs", value: "2,350", delta: "▲ 12.5% vs last month" },
                { label: "Orders Dispatched", value: "458", delta: "▲ 18.2% vs last month" },
                { label: "Pending Bank Slips", value: "23", delta: "▼ 6.3% faster clearing" },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="min-w-0 rounded-xl border border-navy/5 bg-white p-3 shadow-sm"
                >
                  <p className="truncate text-[11px] text-navy/65">{kpi.label}</p>
                  <p className="mt-1 font-heading text-base font-extrabold text-navy sm:text-lg">
                    {kpi.value}
                  </p>
                  <p className="mt-0.5 truncate text-[10px] font-semibold text-emerald-600">
                    {kpi.delta}
                  </p>
                </div>
              ))}
            </div>

            {/* Middle Charts Row */}
            <div className="mt-4 grid gap-4 md:grid-cols-12">
              {/* Inventory Overview Donut */}
              <div className="rounded-xl border border-navy/5 bg-white p-4 shadow-sm md:col-span-5">
                <p className="font-heading text-xs font-bold text-navy">
                  Inventory Health Overview
                </p>
                <div className="mt-3 flex flex-col items-center gap-4 min-[420px]:flex-row min-[420px]:justify-around">
                  <div className="relative h-28 w-28 shrink-0">
                    <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#EAF0F3"
                        strokeWidth="4.5"
                      />
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#142B3B"
                        strokeWidth="4.5"
                        strokeDasharray="55 100"
                      />
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#F5B942"
                        strokeWidth="4.5"
                        strokeDasharray="24 100"
                        strokeDashoffset="-55"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-[9px] text-navy/60">Total SKUs</span>
                      <span className="font-heading text-sm font-extrabold text-navy">
                        2,350
                      </span>
                    </div>
                  </div>
                  <div className="w-full space-y-2 text-xs min-[420px]:w-auto">
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex items-center gap-1.5 text-navy/80">
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-navy" />
                        In Stock
                      </span>
                      <span className="font-heading font-bold text-navy">1,450</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex items-center gap-1.5 text-navy/80">
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-honey" />
                        Low Stock
                      </span>
                      <span className="font-heading font-bold text-navy">560</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex items-center gap-1.5 text-navy/80">
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-300" />
                        Reorder Queued
                      </span>
                      <span className="font-heading font-bold text-navy">340</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stock Movement Chart */}
              <div className="rounded-xl border border-navy/5 bg-white p-4 shadow-sm md:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-heading text-xs font-bold text-navy">
                    Auto Stock Movement (Units Dispatched)
                  </p>
                  <span className="shrink-0 rounded-md bg-light-grey px-2 py-0.5 text-[10px] font-semibold text-navy">
                    Peak: 2,450 units
                  </span>
                </div>
                <svg
                  viewBox="0 0 360 110"
                  className="mt-2 h-24 w-full sm:h-28"
                  aria-label="Stock movement chart"
                >
                  <defs>
                    <linearGradient id="slide2Stock" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#142B3B" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#142B3B" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="25" x2="360" y2="25" stroke="#EAF0F3" strokeDasharray="4" />
                  <line x1="0" y1="58" x2="360" y2="58" stroke="#EAF0F3" strokeDasharray="4" />
                  <line x1="0" y1="90" x2="360" y2="90" stroke="#EAF0F3" />
                  <path
                    d="M10,82 C55,78 90,46 135,52 C180,58 215,32 260,38 C300,44 325,20 350,24 L350,95 L10,95 Z"
                    fill="url(#slide2Stock)"
                  />
                  <path
                    d="M10,82 C55,78 90,46 135,52 C180,58 215,32 260,38 C300,44 325,20 350,24"
                    fill="none"
                    stroke="#142B3B"
                    strokeWidth="2.5"
                  />
                  <circle cx="135" cy="52" r="4" fill="#F5B942" stroke="#142B3B" strokeWidth="2" />
                  <circle cx="260" cy="38" r="4" fill="#F5B942" stroke="#142B3B" strokeWidth="2" />
                  <circle cx="350" cy="24" r="4" fill="#F5B942" stroke="#142B3B" strokeWidth="2" />
                </svg>
              </div>
            </div>

            {/* Bottom Tables Row */}
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {/* Top Low Stock Items */}
              <div className="rounded-xl border border-navy/5 bg-white p-3.5 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-heading text-xs font-bold text-navy">
                    Top Low Stock Items
                  </p>
                  <span className="shrink-0 rounded-full bg-navy px-2.5 py-0.5 text-[10px] font-semibold text-honey">
                    Auto Alert
                  </span>
                </div>
                <div className="mt-2.5 divide-y divide-light-grey text-xs">
                  {lowStockItems.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-2 py-2"
                    >
                      <span className="min-w-0 truncate font-medium text-navy">
                        {item.name}
                      </span>
                      <div className="flex shrink-0 items-center gap-2.5">
                        <span className="text-[11px] text-navy/65">
                          {item.available}/{item.min}
                        </span>
                        <span className="rounded-md bg-honey/25 px-2 py-0.5 text-[10px] font-bold text-navy">
                          Low
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Dispatch */}
              <div className="rounded-xl border border-navy/5 bg-white p-3.5 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-heading text-xs font-bold text-navy">
                    Recent Dispatch &amp; Delivery
                  </p>
                  <span className="shrink-0 rounded-full bg-light-grey px-2.5 py-0.5 text-[10px] font-semibold text-navy">
                    Live OTP
                  </span>
                </div>
                <div className="mt-2.5 divide-y divide-light-grey text-xs">
                  {recentDispatches.map((row) => (
                    <div
                      key={row.id}
                      className="flex items-center justify-between gap-2 py-2"
                    >
                      <div className="min-w-0">
                        <span className="font-heading font-bold text-navy">
                          {row.id}
                        </span>
                        <span className="block truncate text-navy/75 sm:ml-2 sm:inline">
                          {row.shop}
                        </span>
                      </div>
                      <span
                        className={
                          row.status === "Delivered"
                            ? "shrink-0 rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700"
                            : "shrink-0 rounded-md bg-honey/25 px-2 py-0.5 text-[10px] font-semibold text-navy"
                        }
                      >
                        {row.status}
                      </span>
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
