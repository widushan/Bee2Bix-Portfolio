import React from "react";
import {
  Coffee,
  Cpu,
  Hammer,
  Layers,
  Pill,
  ShoppingBasket,
  Sparkles,
} from "lucide-react";

const industries = [
  {
    icon: ShoppingBasket,
    title: "Grocery & FMCG",
    desc: "Fast-moving daily staples, bulk packs, tier discounts, and frequent weekly shop re-orders.",
    highlight: "1-Click Re-order",
  },
  {
    icon: Pill,
    title: "Pharmacies & Medical",
    desc: "Accurate stock control for high-SKU pharmaceutical wholesale, verified deliveries, and clean PDF bills.",
    highlight: "Auto Stock Sync",
  },
  {
    icon: Hammer,
    title: "Hardware & Construction",
    desc: "High-value credit accounts for hardware stores with strict Credit Limit Guards and bank slip approvals.",
    highlight: "Credit Limit Guard",
  },
  {
    icon: Coffee,
    title: "Beverages, Dairy & Bakery",
    desc: "Rapid route dispatches with live Out-for-Delivery updates and instant SMS OTP / QR receipt proof.",
    highlight: "Route Dispatch",
  },
  {
    icon: Sparkles,
    title: "Cosmetics & Personal Care",
    desc: "Visual product catalogs with special dealer discounts, wholesale packs, and top-seller analytics.",
    highlight: "Dealer Pricing",
  },
  {
    icon: Cpu,
    title: "Electronics & Spare Parts",
    desc: "Multi-category SKU catalogs, accurate printable invoices, and downloadable Excel/PDF sales reports.",
    highlight: "PDF & Excel Reports",
  },
] as const;

export function IndustriesSection() {
  return (
    <section
      id="industries"
      aria-label="Industries powered by Bee2Bix"
      className="scroll-mt-16 bg-navy py-14 text-white sm:scroll-mt-20 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-honey">
            <Layers className="h-3.5 w-3.5" />
            Multi-Industry B2B Platform
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Built for Every Type of{" "}
            <span className="text-honey">Wholesale Business</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-light-grey/80 sm:text-base">
            Whether you distribute groceries, medicines, hardware, or specialty
            goods — Bee2Bix adapts to your catalog, pricing tiers, and credit
            rules.
          </p>
        </div>

        {/* 6-Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5">
          {industries.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-navy-light/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-honey/60 hover:bg-navy-light sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-honey text-navy shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 font-heading text-[10px] font-bold tracking-wide text-honey">
                    {item.highlight}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-light-grey/80 sm:text-sm">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
