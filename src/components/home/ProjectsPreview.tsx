import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionKicker } from "@/components/ui/SectionKicker";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { projects } from "@/lib/content";

export function ProjectsPreview() {
  return (
    <section className="bg-cream-dark py-24">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <SectionKicker>Our Work</SectionKicker>
            <h2 className="max-w-lg text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Recently commissioned projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-sm font-semibold text-sun-600 hover:text-sun-700"
          >
            View all projects →
          </Link>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <RevealItem key={project.name}>
              <ProjectCard project={project} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
