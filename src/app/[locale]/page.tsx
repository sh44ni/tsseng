import { Hero } from "@/components/home/hero";
import { ServicesGrid } from "@/components/home/services-grid";
import { StatsSection } from "@/components/home/stats-section";
import { ProjectsStrip } from "@/components/home/projects-strip";
import { Testimonials } from "@/components/home/testimonials";
import { ContactCta } from "@/components/home/contact-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <StatsSection />
      <ProjectsStrip />
      <Testimonials />
      <ContactCta />
    </>
  );
}
