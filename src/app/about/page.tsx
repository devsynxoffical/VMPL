import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SimplePage } from "@/components/pages/SimplePage";
import { CtaButton } from "@/components/services/CtaButton";
import { about, growthBrands, hero, team } from "@/content";
import { services } from "@/services";
import { simplePageStructuredData } from "@/lib/structured-data";

const title = "About Vaishali Media Productions | Founder Vaishali Kapoor";
const description =
  "Meet Vaishali Kapoor and the team behind Vaishali Media Productions LLC: 12+ years in paid media, $50M+ in Meta ad spend and four specialist growth brands.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about/" },
  openGraph: {
    type: "website",
    url: "/about/",
    siteName: "Vaishali Media Productions LLC",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Vaishali Media Productions LLC" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
};

const members = team.levels.flat();

export default function AboutPage() {
  return (
    <SimplePage
      label="About"
      title="About Vaishali Media Productions"
      intro={
        <p>
          Vaishali Media Productions LLC is the parent company of four specialist growth brands, founded by Vaishali
          Kapoor. We run lead generation, sales funnels, Meta ads and ad creative as one connected system, so one team
          is accountable for the result instead of four agencies passing work between them.
        </p>
      }
      schema={simplePageStructuredData({ type: "AboutPage", path: "/about/", name: "About", description })}
    >
      <div className="grid grid-cols-2 gap-3 sm:max-w-md">
        {hero.stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-foreground/[0.06] bg-white p-4">
            <div className="text-display text-2xl font-extrabold text-accent-hover">
              {s.label.includes("Meta") ? "$" : ""}
              {s.value}
              {s.suffix}
            </div>
            <div className="mt-1 text-sm text-muted">{s.label}</div>
          </div>
        ))}
      </div>

      <h2>Why the company exists</h2>
      <p>{about.intro}</p>
      {about.timeline.map((t) => (
        <div key={t.title}>
          <h3>
            {t.fullYear}: {t.title}
          </h3>
          <p>
            {t.teaser} {t.full}
          </p>
        </div>
      ))}
      <p>{about.closing}</p>

      <h2>The four brands</h2>
      <ul>
        {growthBrands.map((b) => (
          <li key={b.name}>
            <a href={b.href} target="_blank" rel="noopener">
              {b.name}
            </a>
            : {b.description}
          </li>
        ))}
      </ul>
      <p>
        On this site you can read how each one works as a service:{" "}
        {services.map((s, i) => (
          <span key={s.slug}>
            {i > 0 && (i === services.length - 1 ? " and " : ", ")}
            <Link href={`/services/${s.slug}/`}>{s.name.toLowerCase()}</Link>
          </span>
        ))}
        .
      </p>

      <h2>Who we have worked with</h2>
      <ul>
        {about.workedWith.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>

      <h2>The team</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {members.map((m) => (
          <div key={m.name} className="flex items-center gap-4 rounded-2xl border border-foreground/[0.06] bg-white p-4">
            <Image
              src={m.image}
              alt={m.name}
              width={56}
              height={56}
              className="h-14 w-14 shrink-0 rounded-full object-cover object-top"
            />
            <div>
              <p className="!mt-0 font-bold text-foreground">{m.name}</p>
              <p className="!mt-0 text-sm text-muted">{m.role}</p>
            </div>
          </div>
        ))}
      </div>

      <h2>Talk to us</h2>
      <p>
        Tell us where growth is stuck and we will point you to the right system. You can also reach us on the{" "}
        <Link href="/contact/">contact page</Link>.
      </p>
      <div className="mt-6">
        <CtaButton label="Book a Free Strategy Call" />
      </div>
    </SimplePage>
  );
}
