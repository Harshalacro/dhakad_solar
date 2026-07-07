import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { SectionKicker } from "@/components/ui/SectionKicker";
import { Button } from "@/components/ui/Button";
import { SunMark } from "@/components/motifs/SunMark";
import { StatsBand } from "@/components/home/StatsBand";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Dhakad Solar's mission, values and track record in rooftop and commercial solar EPC across Indore and India.",
};

const values = [
  {
    title: "Integrity",
    description: "Transparent quotes, honest timelines, no hidden costs.",
  },
  {
    title: "Quality First",
    description: "Only Tier-1, ALMM-listed equipment installed by trained crews.",
  },
  {
    title: "Sustainability",
    description: "Every rooftop we power is a step toward a cleaner grid.",
  },
  {
    title: "Customer First",
    description: "From survey to decades of after-sales support, you're never alone.",
  },
];

const milestones = [
  { year: "2016", event: "Dhakad Solar founded with a single residential EPC crew in Indore." },
  { year: "2018", event: "Crossed 1 MW of cumulative installed capacity across Madhya Pradesh." },
  { year: "2020", event: "Launched dedicated Commercial & Industrial (C&I) solar division." },
  { year: "2022", event: "Empanelled with MNRE and multiple state DISCOMs for subsidy schemes." },
  { year: "2024", event: "Surpassed 12 MW installed across 9 states with a dedicated O&M team." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Dhakad Solar"
        title="Dhakad by name, powerful by nature."
        description="'Dhakad' means bold, tough, unstoppable — and that's exactly the kind of solar power we build for Indore's homes and businesses."
      />

      <section className="py-24">
        <Container className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionKicker>Our Story</SectionKicker>
            <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              From one Indore rooftop to thousands
            </h2>
            <p className="mt-5 leading-relaxed text-navy-600">
              Dhakad Solar started in Indore with a simple observation: India
              gets some of the best sunshine in the world, yet most rooftops
              sit idle under it. We set out to change that with a dhakad
              attitude — one honest quote, one clean installation, and one
              lower electricity bill at a time.
            </p>
            <p className="mt-4 leading-relaxed text-navy-600">
              Today, our in-house engineering and installation teams design
              and build rooftop, carport and ground-mount solar systems for
              homes, factories, offices and institutions across Madhya
              Pradesh and India, backed by responsive after-sales service and
              long-term performance warranties.
            </p>
          </Reveal>

          <RevealGroup className="grid grid-cols-2 gap-4">
            <RevealItem className="rounded-2xl bg-navy-900 p-6 text-cream">
              <SunMark className="h-8 w-8 text-sun-400" />
              <h3 className="mt-4 font-bold">Our Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-100">
                Make clean, reliable solar power accessible and hassle-free
                for every Indian rooftop.
              </p>
            </RevealItem>
            <RevealItem className="rounded-2xl bg-sun-500 p-6 text-navy-900">
              <SunMark className="h-8 w-8 text-navy-900" />
              <h3 className="mt-4 font-bold">Our Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-900/80">
                A future where every rooftop and factory shed in India
                generates its own clean power.
              </p>
            </RevealItem>
          </RevealGroup>
        </Container>
      </section>

      <section className="bg-cream-dark py-24">
        <Container>
          <Reveal>
            <SectionKicker>What We Stand For</SectionKicker>
            <h2 className="max-w-lg text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Our core values
            </h2>
          </Reveal>
          <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <RevealItem
                key={value.title}
                className="rounded-2xl border border-navy-900/8 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/10"
              >
                <h3 className="font-bold text-navy-900">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {value.description}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <Reveal>
            <SectionKicker>Our Journey</SectionKicker>
            <h2 className="max-w-lg text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Milestones along the way
            </h2>
          </Reveal>

          <Reveal>
            <ol className="mt-12 space-y-8 border-l-2 border-sun-300 pl-8">
              {milestones.map((m) => (
                <li key={m.year} className="relative">
                  <span className="absolute top-1 -left-[2.6rem] flex h-6 w-6 items-center justify-center rounded-full bg-sun-500 text-xs font-bold text-navy-900">
                    •
                  </span>
                  <p className="text-sm font-bold text-sun-600">{m.year}</p>
                  <p className="mt-1 text-navy-700">{m.event}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <StatsBand />

      <section className="py-24 text-center">
        <Container>
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Let&apos;s build your solar story next
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-navy-600">
              Talk to our team about what a rooftop or commercial solar
              system could look like for you.
            </p>
            <div className="mt-8 flex justify-center">
              <Button href="/enquiry">Get in Touch</Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
