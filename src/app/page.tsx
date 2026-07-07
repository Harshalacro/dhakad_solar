import { IntroSplash } from "@/components/motion/IntroSplash";
import { Hero } from "@/components/home/Hero";
import { StatsBand } from "@/components/home/StatsBand";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyUs } from "@/components/home/WhyUs";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBand } from "@/components/home/CtaBand";

export default function Home() {
  return (
    <>
      <IntroSplash />
      <Hero />
      <StatsBand />
      <ServicesPreview />
      <WhyUs />
      <ProcessSteps />
      <ProjectsPreview />
      <Testimonials />
      <CtaBand />
    </>
  );
}
