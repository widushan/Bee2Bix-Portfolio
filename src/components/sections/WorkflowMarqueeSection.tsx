import React from "react";
import {
  Boxes,
  ClipboardCheck,
  CreditCard,
  FileSpreadsheet,
  FileText,
  LayoutGrid,
  PackageCheck,
  PackageSearch,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";

interface MarqueeItem {
  icon: LucideIcon;
  line1: string;
  line2: string;
}

const workflowRowItems: MarqueeItem[] = [
  { icon: ClipboardCheck, line1: "Order", line2: "Placed" },
  { icon: ShieldCheck, line1: "Credit & Stock", line2: "Check" },
  { icon: PackageCheck, line1: "Order", line2: "Accepted" },
  { icon: Boxes, line1: "Auto Stock", line2: "Deduction" },
  { icon: FileText, line1: "PDF Invoice", line2: "& Packing" },
  { icon: Truck, line1: "OTP / QR", line2: "Delivery" },
];

const capabilityRowItems: MarqueeItem[] = [
  { icon: LayoutGrid, line1: "3-Portal Web", line2: "Management" },
  { icon: PackageSearch, line1: "Stock Tracking &", line2: "Auto Deduction" },
  { icon: CreditCard, line1: "Shop Credit &", line2: "Slip Approvals" },
  { icon: FileSpreadsheet, line1: "PDF Invoices &", line2: "Excel Reports" },
  { icon: Truck, line1: "Dispatch &", line2: "OTP Logistics" },
];

function MarqueePill({
  item,
  variant,
}: {
  item: MarqueeItem;
  variant: "workflow" | "capability";
}) {
  const Icon = item.icon;
  return (
    <div
      className={
        variant === "workflow"
          ? "group flex shrink-0 items-center gap-2.5 rounded-2xl border border-navy/10 bg-white px-3.5 py-2.5 shadow-sm transition hover:border-honey/70 hover:shadow-md sm:gap-3.5 sm:px-5 sm:py-3.5"
          : "group flex shrink-0 items-center gap-2.5 rounded-2xl border border-navy/10 bg-white px-3.5 py-2.5 shadow-card-float transition hover:border-navy/30 sm:gap-3.5 sm:px-5 sm:py-3.5"
      }
    >
      <div
        className={
          variant === "workflow"
            ? "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-light-grey text-navy transition group-hover:bg-navy group-hover:text-honey sm:h-11 sm:w-11"
            : "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy text-honey transition group-hover:bg-honey group-hover:text-navy sm:h-11 sm:w-11"
        }
      >
        <Icon className="h-4 w-4 stroke-[1.9] sm:h-5 sm:w-5" />
      </div>
      <div className="whitespace-nowrap font-heading text-xs font-bold leading-snug text-navy sm:text-sm">
        <span className="block">{item.line1}</span>
        <span className="block text-navy/80">{item.line2}</span>
      </div>
    </div>
  );
}

export function WorkflowMarqueeSection() {
  // Repeat each list twice per half so even ultra-wide screens have zero gap
  const topHalf = [...workflowRowItems, ...workflowRowItems];
  const bottomHalf = [...capabilityRowItems, ...capabilityRowItems];

  return (
    <section
      id="workflow-bar"
      aria-label="Bee2Bix Workflow and Core Capabilities"
      className="relative scroll-mt-16 overflow-hidden border-y border-navy/10 bg-gradient-to-b from-light-grey/75 via-light-grey/45 to-white py-7 sm:scroll-mt-20 sm:py-11"
    >
      {/* Smooth Left & Right Edge Fade Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#eef3f6] to-transparent sm:w-20 lg:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#eef3f6] to-transparent sm:w-20 lg:w-28"
      />

      <div className="space-y-3 sm:space-y-5">
        {/* Row 1: Scrolls Continuously to the Left */}
        <div className="overflow-hidden py-1">
          <div className="flex w-max animate-marquee-left hover:[animation-play-state:paused]">
            <div className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4">
              {topHalf.map((item, idx) => (
                <MarqueePill
                  key={`top-a-${item.line1}-${idx}`}
                  item={item}
                  variant="workflow"
                />
              ))}
            </div>
            <div
              className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
              aria-hidden="true"
            >
              {topHalf.map((item, idx) => (
                <MarqueePill
                  key={`top-b-${item.line1}-${idx}`}
                  item={item}
                  variant="workflow"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Row 2: Scrolls Continuously to the Right */}
        <div
          id="capabilities-bar"
          className="scroll-mt-20 overflow-hidden py-1"
        >
          <div className="flex w-max animate-marquee-right hover:[animation-play-state:paused]">
            <div className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4">
              {bottomHalf.map((item, idx) => (
                <MarqueePill
                  key={`bottom-a-${item.line1}-${idx}`}
                  item={item}
                  variant="capability"
                />
              ))}
            </div>
            <div
              className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
              aria-hidden="true"
            >
              {bottomHalf.map((item, idx) => (
                <MarqueePill
                  key={`bottom-b-${item.line1}-${idx}`}
                  item={item}
                  variant="capability"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
