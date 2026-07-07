import { Container } from "@/components/ui/Container";
import { SectionKicker } from "@/components/ui/SectionKicker";
import { SunMark } from "@/components/motifs/SunMark";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

const points = [
  {
    title: "Tier-1 Equipment Only",
    description:
      "We install only Tier-1, ALMM-listed panels and inverters, backed by manufacturer warranties.",
  },
  {
    title: "In-House EPC Team",
    description:
      "No subcontracted labour — our own trained crews handle design, installation and commissioning.",
  },
  {
    title: "Subsidy & Net-Metering Handled",
    description:
      "We manage PM Surya Ghar applications and DISCOM net-metering paperwork end-to-end.",
  },
  {
    title: "25-Year Performance Warranty",
    description:
      "Every system is backed by long-term panel and workmanship warranties for peace of mind.",
  },
  {
    title: "Pan-India Service Network",
    description:
      "From metros to tier-2 towns, our service network keeps your system running at peak output.",
  },
  {
    title: "Transparent, Fixed Pricing",
    description:
      "Detailed proposals with no hidden costs — you know exactly what you're paying for.",
  },
];

export function WhyUs() {
  return (
    <section className="bg-cream-dark py-24">
      <Container>
        <Reveal>
          <SectionKicker>Why Dhakad Solar</SectionKicker>
          <h2 className="max-w-lg text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Built on quality, backed for the long run
          </h2>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((point) => (
            <RevealItem key={point.title} className="flex gap-4">
              <SunMark className="h-7 w-7 shrink-0 text-sun-500" />
              <div>
                <h3 className="font-bold text-navy-900">{point.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-600">
                  {point.description}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
