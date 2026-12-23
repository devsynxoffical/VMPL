import Link from "next/link";
import { services } from "@/services";

/** Plain-text answer to "what does this agency do", with a link to every service page.
 *  Static and never animated, so search engines and AI answers can quote it as is. */
export function HomeIntro() {
  return (
    <section aria-labelledby="what-we-do" className="border-t border-foreground/[0.06] bg-white/60">
      <div className="mx-auto max-w-6xl px-4 py-12 lg:px-6">
        <h2 id="what-we-do" className="text-2xl font-bold tracking-tight sm:text-3xl">
          What does Vaishali Media Productions do?
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
          Vaishali Media Productions is a performance marketing agency with its office in New Delhi, India. We run
          Meta ads, build sales funnels and produce the ad creative behind them, then set up the follow-up that turns
          leads into booked calls. Our clients are contractors and service businesses in the US, UK, Canada,
          Australia, Germany and the UAE.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.slug} className="rounded-2xl border border-foreground/[0.08] bg-white p-5">
              <Link
                href={`/services/${s.slug}/`}
                className="focus-ring font-bold text-foreground transition-colors hover:text-accent-hover"
              >
                {s.name}
              </Link>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.metaDescription}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
