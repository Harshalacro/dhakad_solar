import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionKicker } from "@/components/ui/SectionKicker";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { services } from "@/lib/content";

export function ServicesPreview() {
  return (
    <section className="py-24">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <SectionKicker>What We Do</SectionKicker>
            <h2 className="max-w-lg text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Solar solutions for every roof and load
            </h2>
          </div>
          <Link
            href="/services"
            className="text-sm font-semibold text-sun-600 hover:text-sun-700"
          >
            View all services →
          </Link>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service) => (
            <RevealItem
              key={service.slug}
              className="group rounded-2xl border border-navy-900/8 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/10"
            >
              <h3 className="text-lg font-bold text-navy-900">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">
                {service.summary}
              </p>
              <Link
                href="/services"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-sun-600 group-hover:gap-2 transition-all"
              >
                Learn more →
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
