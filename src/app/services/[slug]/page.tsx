import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceChrome } from "@/components/services/ServiceChrome";
import { CtaButton } from "@/components/services/CtaButton";
import { getService, services } from "@/services";
import { articles } from "@/articles";
import { jsonLd, serviceStructuredData } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const path = `/services/${s.slug}/`;
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title: s.metaTitle,
      description: s.metaDescription,
      siteName: "Vaishali Media Productions LLC",
      images: [{ url: s.image }],
    },
    twitter: {
      card: "summary_large_image",
      title: s.metaTitle,
      description: s.metaDescription,
      images: [s.image],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const related = s.related.map(getService).filter((r) => r !== undefined);
  const guides = articles.filter((a) => a.relatedServices.includes(s.slug));

  return (
    <ServiceChrome>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(serviceStructuredData(s)) }}
      />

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
              <li><Link href="/services/" className="focus-ring hover:text-accent">Services</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-foreground/80">{s.name}</li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <span className="section-label">{s.eyebrow}</span>
              <h1 className="text-display mt-5 text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[1.04] tracking-tight">
                {s.h1}
              </h1>
              {s.intro.map((p) => (
                <p key={p.slice(0, 24)} className="mt-5 max-w-[60ch] text-[16px] leading-relaxed text-muted">
                  {p}
                </p>
              ))}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <CtaButton platform={s.platform} label={`Talk To Us About ${s.name}`} />
                <a
                  href={s.brandHref}
                  target="_blank"
                  rel="noopener"
                  className="focus-ring text-sm font-semibold text-foreground/70 underline-offset-4 hover:text-accent hover:underline"
                >
                  Visit {s.brand} ↗
                </a>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-foreground/[0.06] bg-white shadow-[0_24px_60px_rgba(123,34,141,0.12)]">
              <Image
                src={s.image}
                alt={`${s.brand}, the ${s.name.toLowerCase()} brand of Vaishali Media Productions`}
                width={900}
                height={640}
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="h-auto w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/90 py-1.5 pl-1.5 pr-4 shadow">
                <Image src={s.logo} alt="" width={28} height={28} className="h-7 w-7 object-contain" />
                <span className="text-xs font-bold">{s.brand}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="bg-white/60 px-4 py-14 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-display max-w-[24ch] text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight">
            Where {s.name.toLowerCase()} usually goes wrong
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {s.problems.map((p) => (
              <div key={p.title} className="rounded-[1.35rem] border border-foreground/[0.06] bg-white p-6">
                <h3 className="text-lg font-extrabold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Included */}
      <section className="px-4 py-14 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight">
            What&apos;s included
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {s.included.map((item, i) => (
              <div key={item.title} className="flex gap-4 rounded-[1.35rem] border border-foreground/[0.06] bg-white p-6 shadow-[0_10px_32px_rgba(123,34,141,0.05)]">
                <span className="text-sm font-bold tabular-nums text-accent-hover">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg font-extrabold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white/60 px-4 py-14 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight">
            How it works
          </h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-4">
            {s.process.map((step, i) => (
              <li key={step.title} className="rounded-[1.35rem] border border-foreground/[0.06] bg-white p-6">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent-hover">Step {i + 1}</span>
                <h3 className="mt-2 text-lg font-extrabold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Fit */}
      <section className="px-4 py-14 lg:px-6 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          <div className="rounded-[1.35rem] border border-foreground/[0.06] bg-white p-7">
            <h2 className="text-xl font-extrabold tracking-tight">Who this is for</h2>
            <ul className="mt-4 space-y-3">
              {s.fit.map((f) => (
                <li key={f} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                  <span className="mt-0.5 font-bold text-accent-hover" aria-hidden>✓</span>{f}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[1.35rem] border border-foreground/[0.06] bg-white p-7">
            <h2 className="text-xl font-extrabold tracking-tight">Probably not a fit if</h2>
            <ul className="mt-4 space-y-3">
              {s.notFit.map((f) => (
                <li key={f} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                  <span className="mt-0.5 font-bold text-foreground/40" aria-hidden>✕</span>{f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* In-depth sections: trade-specific detail and buyer questions */}
      {s.sections && s.sections.length > 0 && (
        <section className="px-4 py-14 lg:px-6 lg:py-20">
          <div className="mx-auto max-w-3xl space-y-12">
            {s.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="text-display text-[clamp(1.5rem,2.8vw,2.2rem)] font-extrabold leading-tight tracking-tight">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((para) => (
                  <p key={para.slice(0, 40)} className="mt-4 text-[16px] leading-relaxed text-muted">
                    {para}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-muted">
                    {sec.bullets.map((b) => (
                      <li key={b.slice(0, 40)}>{b}</li>
                    ))}
                  </ul>
                )}
                {sec.links && (
                  <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold">
                    {sec.links.map((l) => (
                      <Link key={l.href} href={l.href} className="focus-ring text-[var(--brand-purple)] underline underline-offset-4">
                        {l.label}
                      </Link>
                    ))}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-white/60 px-4 py-14 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight">
            {s.name} FAQ
          </h2>
          <div className="mt-8 divide-y divide-foreground/[0.08] rounded-[1.35rem] border border-foreground/[0.06] bg-white">
            {s.faqs.map((f) => (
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

      {/* Related + CTA */}
      <section className="px-4 py-14 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-display text-[clamp(1.4rem,2.6vw,2rem)] font-extrabold tracking-tight">
            Works best with
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/services/${r.slug}/`}
                className="focus-ring group flex items-center gap-4 rounded-[1.35rem] border border-foreground/[0.06] bg-white p-5 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_18px_44px_rgba(230,43,118,0.12)]"
              >
                <Image src={r.logo} alt="" width={44} height={44} className="h-11 w-11 object-contain" />
                <div>
                  <p className="font-extrabold tracking-tight">{r.name}</p>
                  <p className="text-sm text-muted">{r.brand}</p>
                </div>
                <span className="ml-auto text-accent-hover transition-transform group-hover:translate-x-0.5" aria-hidden>→</span>
              </Link>
            ))}
          </div>

          {guides.length > 0 && (
            <>
              <h2 className="text-display mt-12 text-[clamp(1.4rem,2.6vw,2rem)] font-extrabold tracking-tight">
                Guides on {s.name.toLowerCase()}
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {guides.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/resources/${g.slug}/`}
                    className="focus-ring group rounded-[1.35rem] border border-foreground/[0.06] bg-white p-5 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_18px_44px_rgba(230,43,118,0.12)]"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--brand-purple)]">{g.category}</p>
                    <p className="mt-2 font-extrabold tracking-tight">{g.title}</p>
                    <p className="mt-2 text-sm text-muted">{g.excerpt}</p>
                  </Link>
                ))}
              </div>
            </>
          )}

          <div
            className="mt-12 rounded-[1.75rem] px-6 py-12 text-center text-white sm:px-12"
            style={{ background: "var(--brand-gradient)" }}
          >
            <h2 className="text-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold tracking-tight">
              Ready to get started with {s.name}?
            </h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-white/85">
              Tell us where you are and what you want to achieve. We&apos;ll tell you honestly whether {s.brand} is the right fit.
            </p>
            <div className="mt-7 flex justify-center">
              <CtaButton platform={s.platform} label="Find My Solution" variant="light" />
            </div>
          </div>
        </div>
      </section>
    </ServiceChrome>
  );
}
