import { DemoModalProvider } from "@/components/providers/DemoModalProvider";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSlider } from "@/components/sections/hero/HeroSlider";
import { WorkflowMarqueeSection } from "@/components/sections/WorkflowMarqueeSection";
import { DemoCtaBar } from "@/components/sections/DemoCtaBar";
import { PainPointsSection } from "@/components/sections/PainPointsSection";
import { PortalExperienceSection } from "@/components/sections/PortalExperienceSection";
import { WorkflowStepsSection } from "@/components/sections/WorkflowStepsSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { FeaturesBentoSection } from "@/components/sections/FeaturesBentoSection";
import { WebFirstAdvantageSection } from "@/components/sections/WebFirstAdvantageSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Footer } from "@/components/layout/Footer";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <DemoModalProvider>
      <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-navy">
        {/* Top Navigation */}
        <Navbar />

        {/* Main Component-Wise Marketing Sections */}
        <main className="flex-1">
          {/* 1. 4-Slide Interactive Hero Section */}
          <HeroSlider />

          {/* 2. Combined Dual-Direction Workflow & Capabilities Marquee */}
          <WorkflowMarqueeSection />

          {/* 3. Demo CTA Bar */}
          <DemoCtaBar />

          {/* 4. Wholesale Pain Points vs. Bee2Bix */}
          <PainPointsSection />

          {/* 5. Tailored 2-Portal Experience (Distributor + Shop Owner) */}
          <PortalExperienceSection />

          {/* 6. 5-Step End-to-End Wholesale Workflow */}
          <WorkflowStepsSection />

          {/* 7. Multi-Industry Wholesale Showcase */}
          <IndustriesSection />

          {/* 8. Core Features Bento Grid */}
          <FeaturesBentoSection />

          {/* 9. Web-First Advantage (No App Download Needed) */}
          <WebFirstAdvantageSection />

          {/* 10. Pricing Plans (Monthly / Annual) */}
          <PricingSection />

          {/* 11. Frequently Asked Questions */}
          <FaqSection />

          {/* 12. Final Conversion Banner */}
          <FinalCtaSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </DemoModalProvider>
  );
}
