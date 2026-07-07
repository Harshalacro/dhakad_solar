import { Container } from "@/components/ui/Container";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { stats } from "@/lib/content";

export function StatsBand() {
  return (
    <section className="bg-navy-900 py-14 text-cream">
      <Container>
        <RevealGroup className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {stats.map((stat) => (
            <RevealItem key={stat.label}>
              <p className="text-3xl font-bold text-sun-400 sm:text-4xl">
                <AnimatedCounter value={stat.value} />
              </p>
              <p className="mt-2 text-sm text-navy-200">{stat.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
