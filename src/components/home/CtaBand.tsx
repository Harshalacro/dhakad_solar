import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SunArc } from "@/components/motifs/SunArc";
import { WhatsAppIcon } from "@/components/motifs/WhatsAppIcon";
import { Reveal } from "@/components/motion/Reveal";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/config";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-20 text-cream">
      <SunArc className="pointer-events-none absolute -top-10 left-1/2 h-48 w-[36rem] -translate-x-1/2 text-sun-500/25" />
      <Container className="relative text-center">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to switch to solar?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-navy-100">
            Get a free, no-obligation site assessment and quote from our
            solar engineers — or chat with us right now on WhatsApp.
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
              Chat on WhatsApp
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
