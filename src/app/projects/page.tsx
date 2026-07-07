import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Dhakad Solar's commissioned rooftop, commercial and industrial solar projects across Indore and India.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title="Projects powered by Dhakad Solar"
        description="A selection of rooftop, commercial and industrial installations we've designed, built and commissioned."
      />

      <section className="py-24">
        <Container>
          <ProjectsGrid />
        </Container>
      </section>

      <section className="py-8 pb-24 text-center">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
              Have a project in mind?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-navy-600">
              Share your roof size, location and electricity bill —
              we&apos;ll put together a proposal like the ones above.
            </p>
            <div className="mt-6 flex justify-center">
              <Button href="/enquiry">Start Your Project</Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
