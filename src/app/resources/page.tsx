import type { Metadata } from "next";
import Link from "next/link";
import { ServiceChrome } from "@/components/services/ServiceChrome";
import { Breadcrumbs } from "@/components/pages/Blocks";
import { articles } from "@/articles";
import { jsonLd, resourcesHubStructuredData } from "@/lib/structured-data";

const title = "Marketing Guides: Leads, Funnels & Meta Ads | Vaishali Media";
const description =
  "Practical guides on lead follow-up, sales funnels, Facebook and Instagram ad creative and marketing consent rules, from the team behind Vaishali Media.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/resources/" },
  openGraph: {
    type: "website",
    url: "/resources/",
    siteName: "Vaishali Media Productions LLC",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Vaishali Media Productions LLC" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
};

const fmt = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default function ResourcesPage() {
  return (
    <ServiceChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(resourcesHubStructuredData(articles)) }} />
      <section className="px-4 pb-20 pt-10 lg:px-6">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Resources" }]} />
          <div className="mt-8 max-w-3xl">
            <span className="section-label">Resources</span>
            <h1 className="text-display mt-5 text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[1.04] tracking-tight">
              Practical Guides For Growing With Leads, Funnels And Ads
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-muted">
              What we&apos;ve learned building lead generation, funnels, Meta ads and creative for growing businesses,
              written up so you can use it, whether or not you work with us.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {articles.map((a) => (
              <Link
                key={a.slug}
                href={`/resources/${a.slug}/`}
                className="focus-ring group flex flex-col rounded-[1.5rem] border border-foreground/[0.06] bg-white p-7 shadow-[0_10px_32px_rgba(123,34,141,0.06)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(230,43,118,0.14)]"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent-hover">{a.category}</span>
                <h2 className="text-display mt-3 text-2xl font-extrabold leading-snug tracking-tight">{a.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{a.excerpt}</p>
                <span className="mt-auto pt-5 text-xs text-foreground/50">
                  <time dateTime={a.datePublished}>{fmt(a.datePublished)}</time> · {a.readingMinutes} min read
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-16 max-w-3xl">
            <h2 className="text-display text-2xl font-extrabold tracking-tight">What these guides cover</h2>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted">
              <p>
                These guides are written by the team that runs campaigns, funnels and creative for our clients every
                day. Each one answers a question we hear on strategy calls, in enough detail that you can act on it
                yourself, whether or not you work with us.
              </p>
              <p>
                They fall into three areas. <strong className="text-foreground">Converting leads</strong>: how fast to
                follow up, what a high-ticket sales funnel looks like and what to measure in your CRM.{" "}
                <strong className="text-foreground">Paid social</strong>: how to spot creative fatigue in Meta ads and
                build a steady testing pipeline. <strong className="text-foreground">Compliance</strong>: the consent
                rules for SMS and email marketing in the countries we work in.
              </p>
              <p>
                If a guide describes a problem you have, the matching service page explains how we solve it:{" "}
                <Link href="/services/lead-generation/" className="font-semibold text-[var(--brand-purple)] underline underline-offset-4">lead generation</Link>,{" "}
                <Link href="/services/sales-funnels/" className="font-semibold text-[var(--brand-purple)] underline underline-offset-4">sales funnels</Link>,{" "}
                <Link href="/services/meta-ads-management/" className="font-semibold text-[var(--brand-purple)] underline underline-offset-4">Meta ads management</Link>{" "}
                and{" "}
                <Link href="/services/ad-creative/" className="font-semibold text-[var(--brand-purple)] underline underline-offset-4">ad creative</Link>.
                New guides are added here as they are published.
              </p>
            </div>
          </div>
        </div>
      </section>
    </ServiceChrome>
  );
}
