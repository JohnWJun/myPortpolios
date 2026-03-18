import { Suspense } from "react";
import { getFeaturedProjects } from "@/lib/mdx";
import { sortByDate } from "@/lib/utils";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { CTASection } from "@/components/sections/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import { personStructuredData, websiteStructuredData } from "@/lib/structured-data";

export default function HomePage() {
  const featuredProjects = sortByDate(getFeaturedProjects());

  return (
    <>
      <JsonLd data={personStructuredData()} />
      <JsonLd data={websiteStructuredData()} />
      <HeroSection />
      <Suspense fallback={null}>
        <FeaturedProjects projects={featuredProjects} />
      </Suspense>
      <SkillsSection />
      <CTASection />
    </>
  );
}
