"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/motifs/WhatsAppIcon";
import { HeroVisual } from "@/components/home/HeroVisual";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/config";

const badges = [
  "MNRE empanelled installer",
  "25-year performance warranty",
  "PM Surya Ghar subsidy assistance",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 sm:pt-20">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-4 text-sm font-semibold tracking-[0.25em] text-sun-600 uppercase">
            Rooftop &amp; Commercial Solar EPC · Indore
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-balance text-navy-900 sm:text-5xl lg:text-6xl">
            Harness <span className="text-sun-600">Dhakad</span> Solar Power,
            Every Day.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy-600">
            Dhakad Solar designs, installs and maintains rooftop and
            commercial solar power systems across Indore and India — from
            free site survey to subsidy paperwork to lifetime performance
            monitoring.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/enquiry">Get a Free Site Assessment</Button>
            <Button
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              icon={<WhatsAppIcon />}
            >
              Enquire on WhatsApp
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {badges.map((badge) => (
              <li
                key={badge}
                className="flex items-center gap-2 text-sm font-medium text-navy-600"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sun-500" />
                {badge}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
        >
          <HeroVisual />
        </motion.div>
      </Container>
    </section>
  );
}
