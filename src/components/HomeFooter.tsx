import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { LegalLinks } from "@/components/LegalLinks";
import { site, whatsappLink } from "@/content";
import { services } from "@/services";
import { countries } from "@/locations";
import { cities } from "@/cities";
import { articles } from "@/articles";

const linkClass = "focus-ring text-muted transition-colors hover:text-accent";

/** Homepage footer: links every section of the site so crawlers and visitors can reach it. */
export function HomeFooter() {
  return (
    <footer className="border-t border-foreground/[0.06] bg-white/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 text-sm sm:grid-cols-2 lg:grid-cols-5 lg:px-6">
        <div>
          <BrandLogo className="!w-[120px]" />
          <p className="mt-3 max-w-[30ch] text-muted">{site.tagline}</p>
          <a href={`mailto:${site.email}`} className={`${linkClass} mt-3 block break-all`}>
            {site.email}
          </a>
          {site.whatsapp && (
            <a href={whatsappLink()} target="_blank" rel="noopener" className={`${linkClass} mt-2 block`}>
              WhatsApp {site.whatsappDisplay}
            </a>
          )}
        </div>
        <div>
          <p className="font-bold">Services</p>
          <ul className="mt-3 space-y-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className={linkClass}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold">Guides</p>
          <ul className="mt-3 space-y-2">
            {articles.map((a) => (
              <li key={a.slug}>
                <Link href={`/resources/${a.slug}/`} className={linkClass}>{a.title.split(":")[0]}</Link>
              </li>
            ))}
            <li>
              <Link href="/resources/" className={linkClass}>All guides</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-bold">Locations</p>
          <ul className="mt-3 space-y-2">
            {countries.map((c) => (
              <li key={c.slug}>
                <Link href={`/locations/${c.slug}/`} className={linkClass}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold">US cities</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 lg:grid-cols-1">
            {cities.map((c) => (
              <li key={c.slug}>
                <Link href={`/locations/united-states/${c.slug}/`} className={linkClass}>{c.city}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <LegalLinks />
    </footer>
  );
}
