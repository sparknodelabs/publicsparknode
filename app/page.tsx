import { Hero } from "@/components/Hero";
import { TrustBadges } from "@/components/TrustBadges";
import { CategoryHighlights } from "@/components/CategoryHighlights";
import { CTASection } from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <CategoryHighlights />
      <CTASection />
    </>
  );
}
