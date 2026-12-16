import type { Metadata } from "next";
import Link from "next/link";
import { cities } from "@/cities";
import { ServiceChrome } from "@/components/services/ServiceChrome";
import { CtaButton } from "@/components/services/CtaButton";
import { countries } from "@/locations";
import { jsonLd, locationsHubStructuredData } from "@/lib/structured-data";

const title = "Locations: USA, UK, Canada & Australia | Vaishali Media";
const description =
  "Vaishali Media works with businesses in the USA, UK, Canada, Australia, Germany and the UAE, adapting ads, funnels and creative to each market's rules.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/locations/" },
  openGraph: {
    type: "website",
    url: "/locations/",
    siteName: "Vaishali Media Productions LLC",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Vaishali Media Productions LLC" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
};

export default function LocationsPage() {
  return (
    <ServiceChrome>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(locationsHubStructuredData(countries)) }}
      />
      <section className="px-4 pb-20 pt-10 lg:px-6">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="text-xs text-muted">
            <ol className="flex items-center gap-1.5">
              <li><Link href="/" className="focus-ring hover:text-accent">Home</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-foreground/80">Locations</li>
            </ol>
          </nav>
          <div className="mt-8 max-w-3xl">
            <span className="section-label">Locations</span>
            <h1 className="text-display mt-5 text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[1.04] tracking-tight">
              Growth Marketing For Businesses Worldwide
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-muted">
              The United States is our home market, and every service is delivered remotely, so we also work with
              businesses abroad. Each market has its own currency, language and marketing laws, so we don&apos;t copy
              US campaigns across borders. Choose your country to see how we adapt ads, funnels and creative there.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {countries.map((c) => (
              <Link
                key={c.slug}
                href={`/locations/${c.slug}/`}
                hrefLang={c.lang}
                className="focus-ring group flex flex-col rounded-[1.5rem] border border-foreground/[0.06] bg-white p-7 shadow-[0_10px_32px_rgba(123,34,141,0.06)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(230,43,118,0.14)]"
              >
                {c.primary && (
                  <span className="mb-3 self-start rounded-full bg-[#f6f0f8] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-accent-hover">
                    Primary market
                  </span>
                )}
                <h2 className="text-display text-2xl font-extrabold tracking-tight">{c.name}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted" lang={c.lang}>{c.metaDescription}</p>
                <p className="mt-4 text-xs text-foreground/50">
                  {c.regions.flatMap((r) => r.cities).slice(0, 4).map((ct) => ct.name).join(" · ")}
                </p>
                <span className="mt-5 text-sm font-bold text-foreground/60 group-hover:text-accent">
                  View {c.name} <span aria-hidden>→</span>
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-16 max-w-3xl">
            <h2 className="text-display text-2xl font-extrabold tracking-tight">How we work across countries</h2>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted">
              <p>
                We work with clients remotely, so the core service is the same wherever you are: strategy calls on
                video, and campaigns, funnels and creative managed online.
              </p>
              <p>
                What changes from country to country is the detail. Ad targeting options, privacy and consent rules
                for email and SMS, typical cost per lead and the way people search all vary by market. Each country
                page explains what we adjust there, and our guide to{" "}
                <Link href="/resources/sms-email-marketing-consent-by-country/" className="font-semibold text-[var(--brand-purple)] underline underline-offset-4">
                  SMS and email consent rules by country
                </Link>{" "}
                sets out the legal differences in one place.
              </p>
              <p>
                The United States is our primary market. We also have pages for contractors and service businesses in{" "}
                {cities.map((ct, i) => (
                  <span key={ct.slug}>
                    {i > 0 && (i === cities.length - 1 ? " and " : ", ")}
                    <Link href={`/locations/united-states/${ct.slug}/`} className="font-semibold text-[var(--brand-purple)] underline underline-offset-4">
                      {ct.city}
                    </Link>
                  </span>
                ))}
                .
              </p>
              <p>
                Whichever country you are in, the starting point is the same: a free strategy call to look at where
                growth is stuck and which of our{" "}
                <Link href="/services/" className="font-semibold text-[var(--brand-purple)] underline underline-offset-4">services</Link>{" "}
                would fix it first.
              </p>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center gap-4 text-center">
            <p className="text-muted">Don&apos;t see your country? We may still be a fit.</p>
            <CtaButton platform="Full VMPL Ecosystem" label="Find My Solution" />
          </div>
        </div>
      </section>
    </ServiceChrome>
  );
}
