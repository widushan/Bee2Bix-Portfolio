import React from "react";
import {
  Boxes,
  FileSpreadsheet,
  FileText,
  KeyRound,
  ShieldAlert,
  Sparkles,
  UploadCloud,
} from "lucide-react";

export function FeaturesBentoSection() {
  return (
    <section
      id="features"
      aria-label="Core Bee2Bix features"
      className="scroll-mt-16 bg-white py-14 sm:scroll-mt-20 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-light-grey px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy">
            <Sparkles className="h-3.5 w-3.5 text-honey-dark" />
            Core Platform Capabilities
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Everything You Need to{" "}
            <span className="text-honey-dark">Automate Wholesale</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy/75 sm:text-base">
            Built-in safeguards for inventory accuracy, credit control,
            invoicing, and proof of delivery.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-12">
          {/* Featured Card 1: Smart Credit Limit Guard (Span 7) */}
          <div className="flex flex-col justify-between rounded-3xl border border-navy/10 bg-light-grey/45 p-6 shadow-sm transition hover:border-honey/60 lg:col-span-7">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-honey">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-heading text-xl font-extrabold text-navy">
                Smart Credit Limit Guard
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy/75">
                Assign custom credit ceilings for each retail shop. Whenever a
                shop selects Credit at checkout, Bee2Bix automatically checks
                their live balance and warns or blocks orders exceeding the
                approved limit.
              </p>
            </div>

            {/* Mini Live Credit Widget */}
            <div className="mt-6 rounded-2xl border border-navy/10 bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-heading font-bold text-navy">
                  Keels Grocery Mart — Credit Utilization
                </span>
                <span className="rounded-full bg-honey/30 px-2.5 py-0.5 font-heading text-[10px] font-bold text-navy">
                  Limit Guard Active
                </span>
              </div>
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-light-grey">
                <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-navy to-honey" />
              </div>
              <div className="mt-2 flex flex-wrap justify-between gap-2 text-[11px] text-navy/70">
                <span>Used: Rs. 390,000</span>
                <span className="font-heading font-bold text-navy">
                  Limit: Rs. 500,000
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Auto Stock Deduction (Span 5) */}
          <div className="flex flex-col justify-between rounded-3xl border border-navy/10 bg-navy p-6 text-white shadow-dashboard lg:col-span-5">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-honey text-navy">
                <Boxes className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-heading text-xl font-extrabold text-white">
                Instant Auto Stock Deduction
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-light-grey/80">
                The moment your warehouse manager accepts a retail order,
                quantities automatically deduct from live warehouse stock — zero
                manual spreadsheet updates, zero overselling.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-navy-light px-4 py-3 text-xs">
              <span className="text-light-grey">Basmati Rice 25kg</span>
              <span className="font-heading font-bold text-honey">
                120 → 95 bags (-25 auto)
              </span>
            </div>
          </div>

          {/* Card 3: Printable PDF Invoices (Span 4) */}
          <div className="rounded-3xl border border-navy/10 bg-light-grey/35 p-6 transition hover:border-honey/60 hover:bg-white hover:shadow-card-float lg:col-span-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-navy shadow-sm">
              <FileText className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-heading text-lg font-bold text-navy">
              Printable PDF Invoices
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-navy/75 sm:text-sm">
              Changing order status to &ldquo;Ready for Delivery&rdquo;
              automatically creates a crisp, print-ready PDF invoice to hand
              straight to your delivery lorry driver.
            </p>
          </div>

          {/* Card 4: SMS OTP & QR Delivery Proof (Span 4) */}
          <div className="rounded-3xl border border-navy/10 bg-light-grey/35 p-6 transition hover:border-honey/60 hover:bg-white hover:shadow-card-float lg:col-span-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-honey/30 text-navy">
              <KeyRound className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-heading text-lg font-bold text-navy">
              SMS OTP &amp; QR Delivery Proof
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-navy/75 sm:text-sm">
              Eliminate missing-goods disputes. Drivers confirm drop-off using
              the shop owner&apos;s SMS OTP code or QR scan right from their
              mobile browser.
            </p>
          </div>

          {/* Card 5: Bank Slip Upload & Instant Ledger (Span 4) */}
          <div className="rounded-3xl border border-navy/10 bg-light-grey/35 p-6 transition hover:border-honey/60 hover:bg-white hover:shadow-card-float lg:col-span-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-navy shadow-sm">
              <UploadCloud className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-heading text-lg font-bold text-navy">
              Bank Slip Approval &amp; Reports
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-navy/75 sm:text-sm">
              Shop owners upload deposit slips online. Approve with one click to
              update credit balances and export Excel / PDF sales &amp;
              outstanding credit reports.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-navy shadow-sm">
              <FileSpreadsheet className="h-3.5 w-3.5 text-honey-dark" />
              Excel &amp; PDF Export Ready
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
