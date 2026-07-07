"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SunMark } from "@/components/motifs/SunMark";
import { WhatsAppIcon } from "@/components/motifs/WhatsAppIcon";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { navItems, siteConfig, whatsappLink, defaultWhatsappMessage } from "@/lib/config";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-navy-900/5 bg-cream/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <SunMark className="h-9 w-9 text-sun-500" />
          <span className="text-lg font-bold tracking-tight text-navy-900">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-colors ${
                  active ? "text-sun-600" : "text-navy-700 hover:text-sun-600"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="text-sm font-semibold text-navy-700 hover:text-sun-600"
          >
            {siteConfig.phone}
          </a>
          <Button
            href={whatsappLink(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
            icon={<WhatsAppIcon />}
          >
            WhatsApp Us
          </Button>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="flex h-10 w-10 items-center justify-center rounded-full text-navy-900 lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </Container>

      {open ? (
        <div className="border-t border-navy-900/5 bg-cream lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                  pathname === item.href
                    ? "bg-sun-50 text-sun-600"
                    : "text-navy-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-3">
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="px-3 text-sm font-semibold text-navy-700"
              >
                {siteConfig.phone}
              </a>
              <Button
                href={whatsappLink(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                icon={<WhatsAppIcon />}
                className="mx-3"
              >
                WhatsApp Us
              </Button>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
