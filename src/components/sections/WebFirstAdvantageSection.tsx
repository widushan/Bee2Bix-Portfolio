import React from "react";
import {
  CheckCircle2,
  Globe,
  Laptop,
  Rocket,
  Smartphone,
  Zap,
} from "lucide-react";

const webAdvantages = [
  {
    icon: Globe,
    title: "Instant Browser Access (Chrome & Safari)",
    desc: "Shop owners simply open a link on their phone or computer — zero Play Store / App Store barriers or storage issues.",
  },
  {
    icon: Zap,
    title: "Faster Shop Adoption From Day One",
    desc: "Onboard dozens of retail shops in minutes without asking busy shopkeepers to install and update heavy mobile apps.",
  },
  {
    icon: Rocket,
    title: "Unified API — Native Mobile App Ready",
    desc: "Built on a modern API-first architecture so you can seamlessly add iOS & Android apps later on the exact same backend.",
  },
] as const;

export function WebFirstAdvantageSection() {
  return (
    <section
      id="web-first"
      aria-label="Web-first responsive platform advantage"
      className="scroll-mt-16 border-y border-navy/10 bg-light-grey/45 py-14 sm:scroll-mt-20 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy shadow-sm">
              <Smartphone className="h-3.5 w-3.5 text-honey-dark" />
              Zero App Install Friction
            </span>

            <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-4xl">
              No App Download Needed —{" "}
              <span className="text-honey-dark">Mobile App Ready</span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-navy/75 sm:text-base">
              Bee2Bix runs as a lightning-fast, mobile-responsive web platform
              so your warehouse team works effortlessly on desktops while retail
              shop owners place orders right from their phone browser.
            </p>

            <div className="mt-6 space-y-4">
              {webAdvantages.map((adv) => {
                const Icon = adv.icon;
                return (
                  <div
                    key={adv.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-navy/10 bg-white p-4 shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-honey">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-sm font-bold text-navy sm:text-base">
                        {adv.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-navy/75">
                        {adv.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Dual-Device Visual Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-navy/10 bg-white p-5 shadow-dashboard sm:p-7">
              <div className="grid grid-cols-1 items-end gap-5 sm:grid-cols-12">
                {/* Desktop Browser Frame */}
                <div className="rounded-2xl border border-navy/15 bg-light-grey/45 p-3.5 sm:col-span-7">
                  <div className="flex items-center gap-1.5 border-b border-navy/10 pb-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-navy/30" />
                    <span className="h-2.5 w-2.5 rounded-full bg-honey" />
                    <span className="h-2.5 w-2.5 rounded-full bg-navy/20" />
                    <span className="ml-2 flex items-center gap-1 text-[10px] font-semibold text-navy/70">
                      <Laptop className="h-3 w-3" />
                      Distributor Desktop
                    </span>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="rounded-xl bg-navy p-3 text-white">
                      <p className="text-[10px] text-light-grey/75">
                        Today&apos;s Wholesale Dispatch
                      </p>
                      <p className="font-heading text-lg font-extrabold text-honey">
                        Rs. 1,420,000
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg bg-white p-2.5 shadow-sm">
                        <p className="text-[10px] text-navy/60">Orders Ready</p>
                        <p className="font-heading text-sm font-bold text-navy">
                          34 Bills
                        </p>
                      </div>
                      <div className="rounded-lg bg-white p-2.5 shadow-sm">
                        <p className="text-[10px] text-navy/60">Stock Sync</p>
                        <p className="font-heading text-sm font-bold text-emerald-600">
                          100% Live
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-[11px] font-medium text-navy shadow-sm">
                      <CheckCircle2 className="h-4 w-4 text-honey-dark" />
                      Printable PDF Invoices Ready
                    </div>
                  </div>
                </div>

                {/* Mobile Browser Frame */}
                <div className="mx-auto w-full max-w-[220px] rounded-[1.75rem] border-4 border-navy bg-white p-3 shadow-card-float sm:col-span-5 sm:max-w-none">
                  <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-navy/20" />
                  <div className="flex items-center justify-between text-[10px] font-bold text-navy">
                    <span>Shop Mobile Web</span>
                    <span className="rounded bg-honey/30 px-1.5 py-0.5 text-[9px]">
                      Chrome
                    </span>
                  </div>
                  <div className="mt-2.5 space-y-2">
                    <div className="rounded-xl bg-light-grey/60 p-2.5">
                      <p className="text-[10px] text-navy/65">Credit Available</p>
                      <p className="font-heading text-sm font-extrabold text-navy">
                        Rs. 185,000
                      </p>
                    </div>
                    <div className="rounded-xl bg-navy px-3 py-2 text-center font-heading text-[11px] font-bold text-honey">
                      1-Click Re-order
                    </div>
                    <div className="rounded-xl border border-navy/10 px-2.5 py-2 text-center text-[10px] font-semibold text-navy">
                      OTP Delivery Confirm
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
