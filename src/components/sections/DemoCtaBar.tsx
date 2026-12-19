import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function DemoCtaBar() {
  return (
    <section
      id="demo-bar"
      aria-label="Request Bee2Bix B2B Platform"
      className="scroll-mt-16 border-y border-navy/10 bg-gradient-to-r from-light-grey/75 via-white to-light-grey/75 py-8 sm:scroll-mt-20 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center md:gap-8">
          {/* Left Headline & Subtitle */}
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-navy sm:text-3xl lg:text-[34px]">
              One Platform.{" "}
              <span className="text-honey-dark">Total Control.</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-navy/80 sm:text-base">
              Bee2Bix connects Wholesale Distributors, and Retail Shop Owners
              across all types of businesses — so you can focus on what matters
              most: <strong className="font-semibold text-navy">Growth.</strong>
            </p>
          </div>

          {/* Right CTA Button */}
          <div className="w-full shrink-0 sm:w-auto">
            <Link
              href="/request-platform"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-navy px-6 py-3.5 font-heading text-sm font-bold text-white shadow-dashboard transition hover:bg-navy-light focus:outline-none focus:ring-2 focus:ring-honey focus:ring-offset-2 sm:w-auto sm:px-7 sm:py-4 sm:text-base"
            >
              <span>Request B2B Platform</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-honey text-navy transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4 stroke-[2.4]" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
