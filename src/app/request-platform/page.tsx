import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Store,
  Truck,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RequestPlatformForm } from "@/components/sections/RequestPlatformForm";
import { SEO_CONFIG } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Request B2B Platform",
  description:
    "Request your Bee2Bix B2B Wholesale & Inventory Ordering Platform. Launch dedicated Distributor and Shop Owner portals with auto stock deduction, credit limits, PDF invoicing, and OTP delivery.",
  alternates: {
    canonical: "/request-platform",
  },
  openGraph: {
    title: `Request B2B Platform | ${SEO_CONFIG.siteName}`,
    description:
      "Submit your wholesale business details to launch your Bee2Bix Distributor and Shop Owner web portals.",
    url: "/request-platform",
  },
};

const platformHighlights = [
  {
    icon: Building2,
    title: "Distributor Web Dashboard",
    desc: "Live product catalog, wholesale discounts, instant sound-alert order queue, auto stock deduction, and printable PDF invoices.",
  },
  {
    icon: Store,
    title: "Shop Owner Mobile Web Portal",
    desc: "Zero app install needed — give your retail shops 1-Click Re-order, live Credit Limit Guard, and mobile Bank Slip uploads.",
  },
  {
    icon: Truck,
    title: "OTP Delivery & Credit Reports",
    desc: "Verify deliveries via SMS OTP or QR code and export daily sales & Outstanding Credit reports in Excel or PDF.",
  },
] as const;

interface RequestPlatformPageProps {
  searchParams?: {
    plan?: string;
  };
}

export default function RequestPlatformPage({
  searchParams,
}: RequestPlatformPageProps) {
  const initialPlan =
    typeof searchParams?.plan === "string"
      ? searchParams.plan.slice(0, 40)
      : undefined;

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-navy">
      <Navbar />

      <main className="flex-1 bg-hero-mesh py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Back Link */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-4 py-1.5 font-heading text-xs font-bold text-navy shadow-sm transition hover:bg-light-grey"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-honey-dark" />
            <span>Back to Bee2Bix Overview</span>
          </Link>

          <div className="mt-6 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Value Column */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy shadow-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-honey-dark" />
                Wholesale Platform Onboarding
              </span>

              <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl lg:text-[42px]">
                Request Your{" "}
                <span className="text-honey-dark">Bee2Bix B2B Platform</span>
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-navy/80 sm:text-base">
                Share your wholesale business details below and our onboarding
                team will set up your branded Distributor and Shop Owner web
                portals tailored to your industry.
              </p>

              {/* Platform Highlights */}
              <div className="mt-7 space-y-4">
                {platformHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-navy/10 bg-white/90 p-4 shadow-sm"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-honey">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="font-heading text-sm font-bold text-navy sm:text-base">
                          {item.title}
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-navy/75">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Trust Strip */}
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-navy/75">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-honey-dark" />
                  Fast Guided Setup
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-honey-dark" />
                  Multi-Industry Ready
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-honey-dark" />
                  Dedicated Support
                </span>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-7">
              <RequestPlatformForm initialPlan={initialPlan} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
