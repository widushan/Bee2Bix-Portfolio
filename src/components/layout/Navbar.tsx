"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

const navLinks = [
  { label: "Portals", href: "#portals" },
  { label: "Workflow", href: "#how-it-works" },
  { label: "Industries", href: "#industries" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openDemoModal } = useDemoModal();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-light-grey bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="#hero"
          className="flex shrink-0 items-center gap-2 focus:outline-none"
        >
          <Image
            src="/images/bee2bix-logo.png"
            alt="Bee2Bix - B2B Wholesale & Inventory Ordering Platform"
            width={168}
            height={52}
            priority
            className="h-8 w-auto object-contain sm:h-10 md:h-11"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-6 md:flex lg:gap-8"
          aria-label="Primary"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-navy/80 transition hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => openDemoModal("Header CTA")}
            className="inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 font-heading text-sm font-semibold text-white shadow-sm transition hover:bg-navy-light"
          >
            <span>Book a Demo</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-honey text-navy">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>

        {/* Mobile Actions: Quick Demo + Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => openDemoModal("Mobile Header")}
            className="hidden items-center gap-1.5 rounded-lg bg-navy px-3 py-1.5 font-heading text-xs font-semibold text-white min-[400px]:inline-flex"
          >
            <span>Book Demo</span>
            <ArrowRight className="h-3.5 w-3.5 text-honey" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-light-grey text-navy transition hover:bg-light-grey/60"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-light-grey bg-white px-4 pb-5 pt-3 shadow-lg md:hidden">
          <nav className="flex flex-col space-y-1.5">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-navy/85 transition hover:bg-light-grey hover:text-navy"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openDemoModal("Mobile Menu");
              }}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 font-heading text-sm font-semibold text-white transition hover:bg-navy-light"
            >
              <span>Book a Demo</span>
              <ArrowRight className="h-4 w-4 text-honey" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
