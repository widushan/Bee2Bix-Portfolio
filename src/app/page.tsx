import { DemoModalProvider } from "@/components/providers/DemoModalProvider";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSlider } from "@/components/sections/hero/HeroSlider";
import { WorkflowMarqueeSection } from "@/components/sections/WorkflowMarqueeSection";
import { DemoCtaBar } from "@/components/sections/DemoCtaBar";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <DemoModalProvider>
      <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-navy">
        {/* Top Navigation */}
        <Navbar />

        {/* Main Component-Wise Marketing Sections */}
        <main className="flex-1">
          {/* 1. 4-Slide Interactive Hero Section (Images 7, 8, 9, 10) */}
          <HeroSlider />

          {/* 2. Combined Dual-Direction Workflow & Capabilities Marquee */}
          <WorkflowMarqueeSection />

          {/* 3. Demo CTA Bar (Image 13) */}
          <DemoCtaBar />
        </main>
      </div>
    </DemoModalProvider>
  );
}
