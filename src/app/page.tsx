import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { Hero } from "@/components/hero";
import { PracticeStrip } from "@/components/practice-strip";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { WorkSection } from "@/components/work-section";
import { portfolio } from "@/content/portfolio";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <SiteNav />
      <main className="flex-1">
        <Hero />
        <PracticeStrip />
        {portfolio.experience.length > 0 ? <ExperienceSection /> : null}
        {portfolio.projects.length > 0 ? <WorkSection /> : null}
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
