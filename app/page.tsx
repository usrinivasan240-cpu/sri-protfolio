import { Hero } from "@/components/sections/Hero";
import { AboutSnapshot } from "@/components/sections/AboutSnapshot";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { SkillsSnapshot } from "@/components/sections/SkillsSnapshot";
import { ResearchSnapshot } from "@/components/sections/ResearchSnapshot";
import { FactsStrip } from "@/components/sections/FactsStrip";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FactsStrip />
      <AboutSnapshot />
      <FeaturedProjects />
      <SkillsSnapshot />
      <ResearchSnapshot />
      <ContactCTA />
    </>
  );
}
