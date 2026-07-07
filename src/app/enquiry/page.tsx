import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { SunMark } from "@/components/motifs/SunMark";
import { WhatsAppIcon } from "@/components/motifs/WhatsAppIcon";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { Reveal } from "@/components/motion/Reveal";
import { defaultWhatsappMessage, siteConfig, whatsappLink } from "@/lib/config";

export const metadata: Metadata = {
  title: "Enquiry & Contact",
  description:
    "Get a free solar consultation from Dhakad Solar — send us an enquiry or chat with us instantly on WhatsApp.",
};

export default function EnquiryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Enquiry & Contact"
        title="Let's design your solar system"
        description="Send us your details and our team will reach out with a free site assessment — or start the conversation right now on WhatsApp."
      />

      <section className="py-24">
        <Container className="grid gap-10 lg:grid-cols-5 lg:items-start">
          <Reveal className="lg:col-span-3">
            <EnquiryForm />
          </Reveal>

          <Reveal delay={0.15} className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl bg-navy-900 p-8 text-cream">
              <SunMark className="h-9 w-9 text-sun-400" />
              <h3 className="mt-4 text-lg font-bold">Prefer WhatsApp?</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-100">
                Chat directly with our solar consultants — share a photo of
                your roof or your latest electricity bill and get a quick
                estimate.
              </p>
              <a
                href={whatsappLink(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1fb959]"
              >
                <WhatsAppIcon />
                Chat on WhatsApp
              </a>
            </div>

            <div className="rounded-2xl border border-navy-900/8 bg-white p-8">
              <h3 className="text-lg font-bold text-navy-900">Contact Details</h3>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-navy-500">Address</dt>
                  <dd className="mt-1 text-navy-700">{siteConfig.address}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy-500">Phone</dt>
                  <dd className="mt-1">
                    <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="text-navy-700 hover:text-sun-600">
                      {siteConfig.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy-500">Email</dt>
                  <dd className="mt-1">
                    <a href={`mailto:${siteConfig.email}`} className="text-navy-700 hover:text-sun-600">
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-navy-500">Business Hours</dt>
                  <dd className="mt-1 text-navy-700">{siteConfig.businessHours}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
