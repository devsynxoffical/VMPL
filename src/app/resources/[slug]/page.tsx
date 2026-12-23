import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceChrome } from "@/components/services/ServiceChrome";
import { CtaButton } from "@/components/services/CtaButton";
import { Breadcrumbs, FaqList, Glow, cardClass } from "@/components/pages/Blocks";
import { articles, getArticle } from "@/articles";
import { getService } from "@/services";
import { getCountry } from "@/locations";
import { articleStructuredData, jsonLd } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const path = `/resources/${a.slug}/`;
  return {
    title: a.metaTitle,
    description: a.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: "Vaishali Media Productions LLC",
      title: a.metaTitle,
      description: a.metaDescription,
      publishedTime: a.datePublished,
      ...(a.dateModified ? { modifiedTime: a.dateModified } : {}),
      section: a.category,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Vaishali Media Productions LLC" }],
    },
    twitter: { card: "summary_large_image", title: a.metaTitle, description: a.metaDescription, images: ["/og-image.jpg"] },
  };
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const services = a.relatedServices.map(getService).filter((s) => s !== undefined);
  const locations = a.relatedLocations.map(getCountry).filter((c) => c !== undefined);
  const more = articles.filter((x) => x.slug !== a.slug);
  const fmt = (d: string) =>
    new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  const date = fmt(a.datePublished);

  return (
    <ServiceChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleStructuredData(a)) }} />
      <article>
        <header className="relative overflow-hidden px-4 pb-10 pt-8 lg:px-6">
          <Glow />
          <div className="relative mx-auto max-w-3xl">
            <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Resources", href: "/resources/" }, { name: a.category }]} />
            <span className="section-label mt-8">{a.category}</span>
            <h1 className="text-display mt-5 text-[clamp(1.9rem,4.2vw,3.2rem)] font-extrabold leading-[1.08] tracking-tight">{a.title}</h1>
            <p className="mt-5 text-[17px] leading-relaxed text-muted">{a.excerpt}</p>
            <p className="mt-5 text-xs text-foreground/55">
              By the Vaishali Media team · <time dateTime={a.datePublished}>{date}</time>
              {a.dateModified && a.dateModified !== a.datePublished && (
                <>
                  {" "}· Updated <time dateTime={a.dateModified}>{fmt(a.dateModified)}</time>
                </>
              )}{" "}
              · {a.readingMinutes} min read
            </p>
          </div>
        </header>

        <div className="px-4 lg:px-6">
          <div className="mx-auto max-w-3xl">
            <nav aria-label="On this page" className={`${cardClass} mb-10`}>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-hover">On this page</p>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[15px]">
                {a.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${slugify(s.heading)}`} className="focus-ring text-foreground/75 hover:text-accent">{s.heading}</a>
                  </li>
                ))}
              </ol>
            </nav>

            {a.sections.map((s, i) => (
              <section key={s.heading} id={slugify(s.heading)} className="mb-10 scroll-mt-24">
                <h2 className="text-display text-[clamp(1.4rem,2.6vw,1.9rem)] font-extrabold leading-tight tracking-tight">{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)} className="mt-4 text-[17px] leading-[1.75] text-foreground/80">{p}</p>
                ))}
                {s.bullets && (
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-[17px] leading-[1.7] text-foreground/80 marker:text-accent">
                    {s.bullets.map((b) => <li key={b.slice(0, 32)}>{b}</li>)}
                  </ul>
                )}
                {i === 1 && services[0] && (
                  <aside className="mt-8 rounded-2xl border border-accent/20 bg-accent/[0.05] p-6">
                    <p className="font-bold">Want this set up for your business?</p>
                    <p className="mt-2 text-[15px] text-foreground/70">
                      {services[0].name} is what we do every day. Tell us about your business and we&apos;ll show you what we&apos;d change first.
                    </p>
                    <div className="mt-4">
                      <CtaButton platform={services[0].platform} label="Book a Free Strategy Call" />
                    </div>
                  </aside>
                )}
              </section>
            ))}

            {(services.length > 0 || locations.length > 0) && (
              <aside className={`${cardClass} mb-4`}>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-hover">Related</p>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold">
                  {services.map((s) => (
                    <li key={s.slug}><Link href={`/services/${s.slug}/`} className="focus-ring hover:text-accent">{s.name} →</Link></li>
                  ))}
                  {locations.map((c) => (
                    <li key={c.slug}><Link href={`/locations/${c.slug}/`} hrefLang={c.lang} className="focus-ring hover:text-accent">{c.name} →</Link></li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </div>

        <FaqList heading="Frequently asked questions" faqs={a.faqs} />
      </article>

      <section className="px-4 py-14 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-display text-[clamp(1.4rem,2.6vw,2rem)] font-extrabold tracking-tight">More guides</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {more.map((m) => (
              <li key={m.slug}>
                <Link href={`/resources/${m.slug}/`} className={`focus-ring block h-full hover:shadow-[0_18px_44px_rgba(230,43,118,0.12)] ${cardClass}`}>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent-hover">{m.category}</span>
                  <p className="mt-1 font-extrabold leading-snug tracking-tight">{m.title}</p>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12 rounded-[1.75rem] px-6 py-12 text-center text-white sm:px-12" style={{ background: "var(--brand-gradient)" }}>
            <h2 className="text-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold tracking-tight">Want this built for you?</h2>
            <p className="mx-auto mt-3 max-w-[56ch] text-white/85">
              Tell us where you are and what you want to achieve. We&apos;ll point you to the right part of the ecosystem.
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
