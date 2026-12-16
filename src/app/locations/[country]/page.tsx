import type { Metadata } from "next";
import { HtmlLang } from "@/components/HtmlLang";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceChrome } from "@/components/services/ServiceChrome";
import { CtaButton } from "@/components/services/CtaButton";
import { countries, getCountry } from "@/locations";
import { getService } from "@/services";
import { cities, getCity } from "@/cities";
import { countryStructuredData, jsonLd } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return countries.map((c) => ({ country: c.slug }));
}

type Props = { params: Promise<{ country: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  const c = getCountry(country);
  if (!c) return {};
  const path = `/locations/${c.slug}/`;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: "Vaishali Media Productions LLC",
      locale: c.lang === "de" ? "de_DE" : "en_US",
      title: c.metaTitle,
      description: c.metaDescription,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Vaishali Media Productions LLC" }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.metaTitle,
      description: c.metaDescription,
      images: ["/og-image.jpg"],
    },
  };
}

const h2 = "text-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight";
const card = "rounded-[1.35rem] border border-foreground/[0.06] bg-white p-6";

export default async function CountryPage({ params }: Props) {
  const { country } = await params;
  const c = getCountry(country);
  if (!c) notFound();

  return (
    <ServiceChrome>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(countryStructuredData(c)) }}
      />
      <HtmlLang lang={c.lang} />
      <div lang={c.lang}>
        {/* Hero */}
        <section className="relative overflow-hidden px-4 pb-14 pt-8 lg:px-6 lg:pb-20">
          <div
            className="pointer-events-none absolute -right-[10%] -top-[10%] h-[460px] w-[460px] rounded-full opacity-70 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(123,34,141,0.16) 0%, rgba(230,43,118,0.07) 45%, transparent 70%)",
            }}
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl">
            <nav aria-label="Breadcrumb" className="text-xs text-muted">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li><Link href="/" className="focus-ring hover:text-accent">Home</Link></li>
                <li aria-hidden>/</li>
                <li><Link href="/locations/" className="focus-ring hover:text-accent">{c.ui.breadcrumbLocations}</Link></li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-foreground/80">{c.name}</li>
              </ol>
            </nav>
            <div className="mt-8 max-w-3xl">
              <span className="section-label">{c.eyebrow}</span>
              <h1 className="text-display mt-5 text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[1.04] tracking-tight">
                {c.h1}
              </h1>
              {c.intro.map((p) => (
                <p key={p.slice(0, 24)} className="mt-5 max-w-[62ch] text-[16px] leading-relaxed text-muted">{p}</p>
              ))}
              <div className="mt-8">
                <CtaButton platform="Full VMPL Ecosystem" label={c.ui.ctaButton} />
              </div>
            </div>
          </div>
        </section>

        {/* Market facts */}
        <section className="bg-white/60 px-4 py-14 lg:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className={h2}>{c.ui.marketFacts}</h2>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {c.facts.map((f) => (
                <div key={f.label} className={card}>
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-accent-hover">{f.label}</dt>
                  <dd className="mt-2 text-[15px] font-semibold leading-snug">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Services */}
        <section className="px-4 py-14 lg:px-6 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className={h2}>{c.ui.servicesHeading}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {c.services.map((s) => {
                const svc = getService(s.slug);
                return (
                  <div key={s.slug} className={`${card} shadow-[0_10px_32px_rgba(123,34,141,0.05)]`}>
                    <h3 className="text-lg font-extrabold tracking-tight">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
                    {svc && (
                      <Link
                        href={`/services/${svc.slug}/`}
                        className="focus-ring mt-3 inline-block text-sm font-bold text-accent-hover hover:underline"
                      >
                        {c.ui.learnMore}: {svc.name} →
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Compliance */}
        <section className="bg-white/60 px-4 py-14 lg:px-6 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className={h2}>{c.ui.complianceHeading}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {c.compliance.map((x) => (
                <div key={x.title} className={card}>
                  <h3 className="text-lg font-extrabold tracking-tight">{x.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{x.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Regions */}
        <section className="px-4 py-14 lg:px-6 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className={h2}>{c.regionsHeading}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.regions.map((r) => (
                <div key={r.name} className={card}>
                  <h3 className="text-lg font-extrabold tracking-tight">{r.name}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {r.cities.map((ct) => (
                      <li key={ct.slug} className="rounded-full bg-[#f6f0f8] px-3 py-1 text-sm text-foreground/75">
                        {c.slug === "united-states" && getCity(ct.slug) ? (
                          <Link href={`/locations/${c.slug}/${ct.slug}/`} className="focus-ring hover:text-accent">
                            {ct.name}
                          </Link>
                        ) : (
                          ct.name
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {c.slug === "united-states" && (
              <div className="mt-10">
                <h3 className="text-xl font-extrabold tracking-tight">City guides</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {cities.map((ct) => (
                    <Link
                      key={ct.slug}
                      href={`/locations/united-states/${ct.slug}/`}
                      className="focus-ring rounded-2xl border border-foreground/[0.06] bg-white px-4 py-3 text-sm font-bold transition-colors hover:border-accent/30 hover:text-accent"
                    >
                      {ct.city}, {ct.stateCode} →
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {c.proof && <p className="mt-8 max-w-[70ch] text-[15px] leading-relaxed text-muted">{c.proof}</p>}
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white/60 px-4 py-14 lg:px-6 lg:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className={h2}>{c.ui.faqHeading}</h2>
            <div className="mt-8 divide-y divide-foreground/[0.08] rounded-[1.35rem] border border-foreground/[0.06] bg-white">
              {c.faqs.map((f) => (
                <details key={f.question} className="group p-6">
                  <summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-bold">
                    <h3>{f.question}</h3>
                    <span className="text-accent-hover transition-transform group-open:rotate-45" aria-hidden>+</span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-14 lg:px-6 lg:py-20">
          <div
            className="mx-auto max-w-6xl rounded-[1.75rem] px-6 py-12 text-center text-white sm:px-12"
            style={{ background: "var(--brand-gradient)" }}
          >
            <h2 className="text-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold tracking-tight">{c.ui.ctaHeading}</h2>
            <p className="mx-auto mt-3 max-w-[56ch] text-white/85">{c.ui.ctaBody}</p>
            <div className="mt-7 flex justify-center">
              <CtaButton platform="Full VMPL Ecosystem" label={c.ui.ctaButton} variant="light" />
            </div>
          </div>
        </section>
      </div>
    </ServiceChrome>
  );
}
