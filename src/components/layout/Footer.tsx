"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { useDemoModal } from "@/components/providers/DemoModalProvider";

const platformLinks = [
  { label: "Why Bee2Bix", href: "#why-bee2bix" },
  { label: "Web Portals", href: "#portals" },
  { label: "5-Step Workflow", href: "#how-it-works" },
  { label: "Core Features", href: "#features" },
];

const solutionLinks = [
  { label: "Industries", href: "#industries" },
  { label: "Web-First Advantage", href: "#web-first" },
  { label: "Pricing Plans", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Footer() {
  const { openDemoModal } = useDemoModal();

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="#hero"
              className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm"
            >
              <Image
                src="/images/bee2bix-logo.png"
                alt="Bee2Bix"
                width={140}
                height={42}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-light-grey/80 sm:text-sm">
              B2B Wholesale &amp; Inventory Ordering Platform connecting
              Distributors and Retail Shop Owners with automated stock control,
              credit limits, PDF invoicing, and OTP delivery confirmation.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-semibold">
              <span className="rounded-full bg-navy-light px-3 py-1 text-honey">
                Web-Based B2B SaaS
              </span>
              <span className="rounded-full bg-navy-light px-3 py-1 text-light-grey">
                Multi-Industry Ready
              </span>
            </div>
          </div>

          {/* Platform Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-honey">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-light-grey/80">
              {platformLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-honey"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-honey">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-light-grey/80">
              {solutionLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-honey"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Demo Column */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-honey">
              Get Started
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-light-grey/80 sm:text-sm">
              Want to see how Bee2Bix fits your wholesale products, credit
              rules, and retail network?
            </p>
            <button
              type="button"
              onClick={() => openDemoModal("Footer CTA")}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-honey px-5 py-2.5 font-heading text-sm font-bold text-navy transition hover:bg-honey-light"
            >
              <span>Schedule a Demo</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <div className="mt-5 space-y-2 text-xs text-light-grey/75">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-honey" />
                <span>hello@bee2bix.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-honey" />
                <span>+94 77 000 0000</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-honey" />
                <span>Colombo, Sri Lanka</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-light-grey/70 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center md:justify-start">
            <span>© {new Date().getFullYear()} Bee2Bix. All rights reserved.</span>
            <span aria-hidden="true" className="text-light-grey/40">
              •
            </span>
            <span>
              Developed by{" "}
              <a
                href="https://pasindu-widushan.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading font-semibold tracking-wide text-white transition hover:text-honey"
              >
                PASINDU K.W
              </a>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="#faq" className="transition hover:text-honey">
              Privacy Policy
            </Link>
            <Link href="#faq" className="transition hover:text-honey">
              Terms of Service
            </Link>
            <Link href="#features" className="transition hover:text-honey">
              Security Overview
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
