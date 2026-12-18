"use client";

import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

export function FinalCtaSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section
      aria-label="Get started with Bee2Bix"
      className="bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-12 text-center text-white shadow-dashboard sm:px-12 sm:py-16">
          {/* Decorative Honey Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-honey/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-honey/15 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex rounded-full bg-white/10 px-3.5 py-1 font-heading text-xs font-bold tracking-wide text-honey">
              READY TO MODERNIZE YOUR DISTRIBUTION?
            </span>

            <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Give Your Warehouse &amp; Retail Shops a{" "}
              <span className="text-honey">Smarter Ordering Experience</span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-light-grey/85 sm:text-base">
              See how Bee2Bix streamlines stock, credit limits, PDF invoicing,
              and OTP deliveries in a quick personalized walkthrough.
            </p>

            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => openDemoModal("Final CTA Banner")}
                className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-honey px-7 py-4 font-heading text-sm font-extrabold text-navy shadow-lg transition hover:bg-honey-light sm:w-auto sm:text-base"
              >
                <span>Request Your Free Live Demo</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-light-grey/80">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-honey" />
                No App Download Required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-honey" />
                Guided Onboarding Support
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-honey" />
                Built for Multi-Industry B2B
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
