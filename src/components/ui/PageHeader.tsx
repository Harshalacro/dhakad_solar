import { SunArc } from "@/components/motifs/SunArc";
import { Container } from "@/components/ui/Container";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 pt-32 pb-20 text-cream">
      <SunArc className="pointer-events-none absolute -bottom-6 left-1/2 h-56 w-[38rem] -translate-x-1/2 text-sun-500/25" />
      <Container className="relative">
        <p className="mb-3 text-sm font-semibold tracking-[0.25em] text-sun-400 uppercase">
          {eyebrow}
        </p>
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-xl text-lg text-navy-100">{description}</p>
        ) : null}
      </Container>
    </section>
  );
}
