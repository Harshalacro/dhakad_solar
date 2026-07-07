import Link from "next/link";
import { SunArc } from "@/components/motifs/SunArc";
import { SunMark } from "@/components/motifs/SunMark";
import { Container } from "@/components/ui/Container";
import { navItems, siteConfig } from "@/lib/config";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-900 text-navy-100">
      <SunArc className="pointer-events-none absolute -top-16 left-1/2 h-40 w-[32rem] -translate-x-1/2 rotate-180 text-sun-500/20" />
      <Container className="relative grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <SunMark className="h-8 w-8 text-sun-400" />
            <span className="text-lg font-bold text-white">{siteConfig.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-200">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-wide text-sun-400 uppercase">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-navy-200 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-wide text-sun-400 uppercase">
            Contact
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-navy-200">
            <li>{siteConfig.address}</li>
            <li>
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-white">
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </li>
            <li>{siteConfig.businessHours}</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold tracking-wide text-sun-400 uppercase">
            Follow
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-navy-200">
            <li>
              <a href={siteConfig.social.instagram} className="hover:text-white" target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href={siteConfig.social.facebook} className="hover:text-white" target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </li>
            <li>
              <a href={siteConfig.social.linkedin} className="hover:text-white" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="relative border-t border-white/10 py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-navy-300 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Powered by sunshine, engineered for savings.</p>
        </Container>
      </div>
    </footer>
  );
}
