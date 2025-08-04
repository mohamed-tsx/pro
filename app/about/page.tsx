import { AboutHeroSection } from "@/components/about/about-hero-section";
import { CtaSection } from "@/components/about/cta-section";
import { DifferentiatorsSection } from "@/components/about/differentiators-section";
import { IndustriesSection } from "@/components/about/industries-section";
import { MissionVisionSection } from "@/components/about/mision-vision-section";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <main>
        <AboutHeroSection />
        <MissionVisionSection />
        <DifferentiatorsSection />
        <IndustriesSection />
        <CtaSection />
      </main>
    </div>
  );
}
