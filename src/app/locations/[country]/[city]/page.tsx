import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceChrome } from "@/components/services/ServiceChrome";
import { CtaButton } from "@/components/services/CtaButton";
import { Breadcrumbs, FaqList, Glow, cardClass, h2Class } from "@/components/pages/Blocks";
import { cities, getCity } from "@/cities";
import { getService } from "@/services";
import { articles } from "@/articles";
import { cityStructuredData, jsonLd } from "@/lib/structured-data";

export const dynamicParams = false;

/** City pages exist for the United States only (our primary market). */
export async function generateStaticParams({ params }: { params: { country: string } }) {
  if (params.country !== "united-states") return [];
  return cities.map((c) => ({ city: c.slug }));
}

type Props = { params: Promise<{ country: string; city: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country, city } = await params;
  const c = country === "united-states" ? getCity(city) : undefined;
  if (!c) return {};
  const path = `/locations/united-states/${c.slug}/`;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: "Vaishali Media Productions LLC",
      title: c.metaTitle,
      description: c.metaDescription,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Vaishali Media Productions LLC" }],
    },
    twitter: { card: "summary_large_image", title: c.metaTitle, description: c.metaDescription, images: ["/og-image.jpg"] },
  };
}

export default async function CityPage({ params }: Props) {
  const { country, city } = await params;
  const c = country === "united-states" ? getCity(city) : undefined;
  if (!c) notFound();
  const nearby = cities.filter((x) => x.slug !== c.slug);
  const guides = articles.filter((a) => a.relatedLocations.includes("united-states")).slice(0, 2);
  const leadGuide = articles.find((a) => a.slug === "speed-to-lead-contractors");
  const readMore = [...new Set([leadGuide, ...guides].filter((a) => a !== undefined))].slice(0, 3);

  return (
    <ServiceChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(cityStructuredData(c)) }} />

      <section className="relative overflow-hidden px-4 pb-14 pt-8 lg:px-6 lg:pb-20">
        <Glow />
        <div className="relative mx-auto max-w-6xl">
          <Breadcrumbs
            trail={[
              { name: "Home", href: "/" },
              { name: "Locations", href: "/locations/" },
              { name: "United States", href: "/locations/united-states/" },
              { name: c.city },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <span className="section-label">{c.city}, {c.stateCode}</span>
            <h1 className="text-display mt-5 text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[1.04] tracking-tight">
              {c.h1}
            </h1>
            {c.intro.map((p) => (
              <p key={p.slice(0, 24)} className="mt-5 max-w-[62ch] text-[16px] leading-relaxed text-muted">{p}</p>
            ))}
            <div className="mt-8">
              <CtaButton platform="Full VMPL Ecosystem" label="Find My Solution" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white/60 px-4 py-14 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className={h2Class}>What drives demand in {c.city}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {c.market.map((m) => (
              <div key={m.title} className={cardClass}>
                <h3 className="text-lg font-extrabold tracking-tight">{m.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{m.body}</p>
              </div>
            ))}
          </div>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className={cardClass}>
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-accent">State</dt>
              <dd className="mt-2 text-[15px] font-semibold">{c.state}</dd>
            </div>
            <div className={cardClass}>
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-accent">Time zone</dt>
              <dd className="mt-2 text-[15px] font-semibold">{c.timeZone}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="px-4 py-14 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className={h2Class}>Our services for {c.city} businesses</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {c.services.map((s) => {
              const svc = getService(s.slug);
              if (!svc) return null;
              return (
                <div key={s.slug} className={`${cardClass} shadow-[0_10px_32px_rgba(123,34,141,0.05)]`}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent">{svc.brand}</p>
                  <h3 className="mt-1 text-lg font-extrabold tracking-tight">{svc.name} in {c.city}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
                  <Link href={`/services/${svc.slug}/`} className="focus-ring mt-3 inline-block text-sm font-bold text-accent hover:underline">
                    About {svc.name.toLowerCase()} →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white/60 px-4 py-14 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className={h2Class}>Licensing and marketing rules in {c.state}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[c.licensing, ...c.compliance].map((x) => (
              <div key={x.title} className={cardClass}>
                <h3 className="text-lg font-extrabold tracking-tight">{x.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{x.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted">
            This is general information, not legal advice. Rules change, so confirm requirements with the relevant
            licensing board or your own counsel.
          </p>
        </div>
      </section>

      <section className="px-4 py-14 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className={h2Class}>Areas we cover around {c.city}</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {c.areas.map((a) => (
              <li key={a} className="rounded-full bg-white px-4 py-1.5 text-sm text-foreground/75 ring-1 ring-foreground/[0.06]">{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <FaqList heading={`${c.city} FAQ`} faqs={c.faqs} />

      <section className="px-4 py-14 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          {readMore.length > 0 && (
            <>
              <h2 className="text-display text-[clamp(1.4rem,2.6vw,2rem)] font-extrabold tracking-tight">Helpful guides</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                {readMore.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/resources/${a.slug}/`} className={`focus-ring block h-full hover:shadow-[0_18px_44px_rgba(230,43,118,0.12)] ${cardClass}`}>
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent">{a.category}</span>
                      <p className="mt-1 font-extrabold leading-snug tracking-tight">{a.title}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          <h2 className="mt-12 text-display text-[clamp(1.4rem,2.6vw,2rem)] font-extrabold tracking-tight">Other US cities</h2>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            {nearby.map((n) => (
              <li key={n.slug}>
                <Link href={`/locations/united-states/${n.slug}/`} className="focus-ring text-foreground/70 hover:text-accent">
                  {n.city}, {n.stateCode}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12 rounded-[1.75rem] px-6 py-12 text-center text-white sm:px-12" style={{ background: "var(--brand-gradient)" }}>
            <h2 className="text-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold tracking-tight">Growing a business in {c.city}?</h2>
            <p className="mx-auto mt-3 max-w-[56ch] text-white/85">
              Tell us your trade or industry, your service area and your goals. We&apos;ll tell you honestly which part of the ecosystem fits.
            </p>
            <div className="mt-7 flex justify-center">
              <CtaButton platform="Full VMPL Ecosystem" label="Find My Solution" variant="light" />
            </div>
          </div>
        </div>
      </section>
    </ServiceChrome>
  );
}
