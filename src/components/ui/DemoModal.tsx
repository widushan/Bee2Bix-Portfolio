"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  source?: string;
}

const businessTypes = [
  "FMCG & Grocery Wholesale",
  "Pharmaceutical Distributor",
  "Hardware & Construction Supply",
  "Multi-Category B2B Distributor",
  "Other Wholesale Business",
];

export function DemoModal({ isOpen, onClose, source }: DemoModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [businessName, setBusinessName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [industry, setIndustry] = useState(businessTypes[0]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setBusinessName("");
    setContactName("");
    setPhone("");
    setIndustry(businessTypes[0]);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="relative max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-light-grey bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Strip */}
        <div className="sticky top-0 z-10 h-1.5 w-full bg-gradient-to-r from-navy via-honey to-navy" />

        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close modal"
          className="absolute right-3.5 top-3.5 z-20 rounded-lg p-1.5 text-navy/60 transition hover:bg-light-grey hover:text-navy sm:right-4 sm:top-4"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-5 sm:p-8">
          {submitted ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-honey/20 text-navy">
                <CheckCircle2 className="h-8 w-8 text-honey-dark" />
              </div>
              <h3 className="mt-4 font-heading text-2xl font-bold text-navy">
                Demo Request Received!
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/75">
                Thank you, <span className="font-semibold text-navy">{contactName}</span>. Our Bee2Bix
                onboarding team will reach out shortly to walk{" "}
                <span className="font-semibold text-navy">{businessName}</span> through both portals.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-2.5 font-heading text-sm font-semibold text-white transition hover:bg-navy-light"
              >
                Back to Bee2Bix
              </button>
            </div>
          ) : (
            <>
              <span className="inline-flex items-center rounded-full bg-light-grey px-3 py-1 text-xs font-semibold text-navy">
                Live Walkthrough • {source}
              </span>
              <h3
                id="demo-modal-title"
                className="mt-3 font-heading text-2xl font-bold text-navy"
              >
                Book a Bee2Bix Live Demo
              </h3>
              <p className="mt-1.5 text-sm text-navy/70">
                See how our Distributor and Shop Owner portals automate your wholesale ordering, stock, and credit workflow.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy/70">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g., Kasun Perera"
                    className="w-full rounded-xl border border-navy/15 bg-white px-4 py-2.5 text-sm text-navy outline-none transition focus:border-honey focus:ring-2 focus:ring-honey/30"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy/70">
                    Distribution / Business Name
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g., Ceylon Trade Distributors"
                    className="w-full rounded-xl border border-navy/15 bg-white px-4 py-2.5 text-sm text-navy outline-none transition focus:border-honey focus:ring-2 focus:ring-honey/30"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy/70">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+94 77 123 4567"
                      className="w-full rounded-xl border border-navy/15 bg-white px-4 py-2.5 text-sm text-navy outline-none transition focus:border-honey focus:ring-2 focus:ring-honey/30"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-navy/70">
                      Industry Type
                    </label>
                    <select
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="w-full rounded-xl border border-navy/15 bg-white px-3.5 py-2.5 text-sm text-navy outline-none transition focus:border-honey focus:ring-2 focus:ring-honey/30"
                    >
                      {businessTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-honey px-5 py-3 font-heading text-sm font-bold text-navy shadow-sm transition hover:bg-honey-dark"
                >
                  <span>Schedule My Walkthrough</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
