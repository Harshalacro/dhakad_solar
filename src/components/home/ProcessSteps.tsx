import { Container } from "@/components/ui/Container";
import { SectionKicker } from "@/components/ui/SectionKicker";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { processSteps } from "@/lib/content";

export function ProcessSteps() {
  return (
    <section className="py-24">
      <Container>
        <Reveal>
          <SectionKicker>How It Works</SectionKicker>
          <h2 className="max-w-lg text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            From site visit to switch-on
          </h2>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {processSteps.map((step, i) => (
            <RevealItem key={step.title} className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-lg font-bold text-sun-400">
                {i + 1}
              </div>
              <div className="mt-2 h-1 w-10 rounded-full bg-sun-400" />
              <h3 className="mt-4 font-bold text-navy-900">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-600">
                {step.description}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
