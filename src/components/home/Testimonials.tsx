import { Container } from "@/components/ui/Container";
import { SectionKicker } from "@/components/ui/SectionKicker";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  return (
    <section className="py-24">
      <Container>
        <Reveal>
          <SectionKicker>Customer Stories</SectionKicker>
          <h2 className="max-w-lg text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Trusted by homes and businesses
          </h2>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <RevealItem
              key={t.author}
              className="rounded-2xl border border-navy-900/8 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/10"
            >
              <figure>
                <blockquote className="text-navy-700">
                  <p className="leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-sun-600">
                  {t.author}
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
