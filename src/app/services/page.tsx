import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SunMark } from "@/components/motifs/SunMark";
import { WhatsAppIcon } from "@/components/motifs/WhatsAppIcon";
import { services } from "@/lib/content";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/config";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential, commercial and industrial solar EPC services from Dhakad Solar — installation, net metering, subsidy assistance and O&M.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Solar solutions for every roof, load and budget"
        description="From a single home to a multi-acre industrial plant, we design, build and maintain the right solar system for your needs."
      />

      <section className="py-24">
        <Container className="space-y-16">
          {services.map((service, i) => (
            <Reveal
              key={service.slug}
              id={service.slug}
              className={`grid scroll-mt-28 gap-10 lg:grid-cols-5 lg:items-center ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="lg:col-span-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900">
                  <SunMark className="h-7 w-7 text-sun-400" />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-navy-900">
                  {service.title}
                </h2>
                <p className="mt-3 leading-relaxed text-navy-600">
                  {service.summary}
                </p>
                <p className="mt-4 text-sm font-semibold text-sun-600">
                  Ideal for: {service.idealFor}
                </p>
              </div>

              <div className="rounded-2xl border border-navy-900/8 bg-white p-8 lg:col-span-3">
                <h3 className="text-sm font-semibold tracking-wide text-navy-500 uppercase">
                  What&apos;s included
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-navy-700"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sun-500" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="relative overflow-hidden bg-navy-900 py-20 text-cream">
        <Container className="text-center">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Not sure which service fits you?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-navy-100">
              Tell us about your roof, your electricity bill and your goals —
              we&apos;ll recommend the right system size and service package.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/enquiry">Request Free Assessment</Button>
              <Button
                href={whatsappLink(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                icon={<WhatsAppIcon />}
              >
                Ask on WhatsApp
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
