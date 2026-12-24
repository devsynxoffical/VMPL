"use client";

import Link from "next/link";
import { ContactModalProvider } from "@/context/ContactModalContext";
import { ContactModal } from "@/components/ContactModal";
import { BrandLogo } from "@/components/BrandLogo";
import { CtaButton, MobileCta } from "@/components/services/CtaButton";
import { services } from "@/services";
import { site, whatsappLink } from "@/content";
import { countries } from "@/locations";
import { LegalLinks } from "@/components/LegalLinks";

export function ServiceChrome({ children }: { children: React.ReactNode }) {
  return (
    <ContactModalProvider>
      <header className="sticky top-0 z-50 border-b border-foreground/[0.06] bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 lg:px-6">
          <Link href="/" className="focus-ring shrink-0" aria-label={`${site.name} home`}>
            <BrandLogo className="!w-[110px]" priority />
          </Link>
          <nav aria-label="Services" className="hidden items-center gap-6 text-[13px] font-semibold md:flex">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}/`}
                className="focus-ring text-foreground/70 transition-colors hover:text-accent"
              >
                {s.name}
              </Link>
            ))}
            <Link href="/locations/" className="focus-ring text-foreground/70 transition-colors hover:text-accent">
              Locations
            </Link>
            <Link href="/resources/" className="focus-ring text-foreground/70 transition-colors hover:text-accent">
              Resources
            </Link>
          </nav>
          <CtaButton label="Get Started" />
        </div>
      </header>

      <main className="pb-20 md:pb-0">{children}</main>

      {/* Mobile: keep one tap to the enquiry form on every page */}
      <div data-mobile-cta className="fixed inset-x-0 bottom-0 z-50 border-t border-foreground/[0.08] bg-background/95 px-4 py-3 backdrop-blur-md md:hidden">
        <MobileCta />
      </div>

      <footer className="border-t border-foreground/[0.06] bg-white/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 text-sm sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
          <div>
            <BrandLogo className="!w-[120px]" />
            <p className="mt-3 max-w-[30ch] text-muted">{site.tagline}</p>
          </div>
          <div>
            <p className="font-bold">Services</p>
            <ul className="mt-3 space-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="focus-ring text-muted hover:text-accent">
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services/" className="focus-ring text-muted hover:text-accent">
                  All services
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-bold">Locations</p>
            <ul className="mt-3 space-y-2">
              {countries.map((c) => (
                <li key={c.slug}>
                  <Link href={`/locations/${c.slug}/`} className="focus-ring text-muted hover:text-accent">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold">Company</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/about/" className="focus-ring text-muted hover:text-accent">About</Link>
              </li>
              <li>
                <Link href="/contact/" className="focus-ring text-muted hover:text-accent">Contact</Link>
              </li>
              <li>
                <Link href="/resources/" className="focus-ring text-muted hover:text-accent">Resources</Link>
              </li>
              <li>
                <Link href="/locations/" className="focus-ring text-muted hover:text-accent">All locations</Link>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="focus-ring break-all text-muted hover:text-accent">
                  {site.email}
                </a>
              </li>
              {site.whatsapp && (
                <li>
                  <a href={whatsappLink()} target="_blank" rel="noopener" className="focus-ring text-muted hover:text-accent">
                    WhatsApp {site.whatsappDisplay}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
        <LegalLinks />
      </footer>
      <ContactModal />
    </ContactModalProvider>
  );
}
