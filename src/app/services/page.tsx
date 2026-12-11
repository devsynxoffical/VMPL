import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ServiceChrome } from "@/components/services/ServiceChrome";
import { CtaButton } from "@/components/services/CtaButton";
import { services } from "@/services";
import { jsonLd, servicesHubStructuredData } from "@/lib/structured-data";

const title = "Growth Marketing Services | Vaishali Media Productions";
const description =
  "Lead generation, sales funnels, Facebook and Instagram ads management and ad creative from one connected team. Explore every Vaishali Media service.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/" },
  openGraph: {
    type: "website",
    url: "/services/",
    siteName: "Vaishali Media Productions LLC",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Vaishali Media Productions LLC" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
};

export default function ServicesPage() {
  return (
    <ServiceChrome>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(servicesHubStructuredData(services)) }}
      />
      <section className="px-4 pb-20 pt-10 lg:px-6">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="text-xs text-muted">
            <ol className="flex items-center gap-1.5">
              <li><Link href="/" className="focus-ring hover:text-accent">Home</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-foreground/80">Services</li>
            </ol>
          </nav>
          <div className="mt-8 max-w-3xl">
            <span className="section-label">Services</span>
            <h1 className="text-display mt-5 text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[1.04] tracking-tight">
              Growth Marketing Services Under One Roof
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-muted">
              Vaishali Media Productions is the parent company of four specialist brands. Each one solves a single
              growth problem: finding prospects, converting them, scaling with paid ads, and producing the creative
              that makes ads work. Use one, or connect them into a complete growth system.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {services.map((s, i) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}/`}
                className="focus-ring group flex flex-col rounded-[1.5rem] border border-foreground/[0.06] bg-white p-7 shadow-[0_10px_32px_rgba(123,34,141,0.06)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(230,43,118,0.14)]"
              >
                <div className="flex items-center gap-3">
                  <Image src={s.logo} alt="" width={44} height={44} priority={i === 0} className="h-11 w-11 object-contain" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent">{s.brand}</span>
                  <span className="ml-auto text-xs font-bold tabular-nums text-foreground/25">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="text-display mt-5 text-2xl font-extrabold tracking-tight">{s.name}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.metaDescription}</p>
                <span className="mt-5 text-sm font-bold text-foreground/60 group-hover:text-accent">
                  Learn more <span aria-hidden>→</span>
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-16 grid gap-8 rounded-[1.5rem] border border-foreground/[0.06] bg-white/70 p-7 md:grid-cols-2 md:p-10">
            <div>
              <h2 className="text-display text-2xl font-extrabold tracking-tight">How the services connect</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Growth usually stalls at the handover between specialists: the ads agency blames the landing page, the
                funnel builder blames the traffic, and nobody owns the creative. We built each brand to fill one of
                those gaps, so they work as one system.
              </p>
            </div>
            <ol className="space-y-3 text-[15px] leading-relaxed text-muted">
              <li><strong className="text-foreground">1. Find prospects</strong> with lead generation, or attract them with ads.</li>
              <li><strong className="text-foreground">2. Get attention</strong> with ad creative built to stop the scroll.</li>
              <li><strong className="text-foreground">3. Scale traffic</strong> with Meta ads management on Facebook and Instagram.</li>
              <li><strong className="text-foreground">4. Convert</strong> with sales funnels, CRM and automated follow-up that turn clicks into booked calls.</li>
            </ol>
          </div>

          <div className="mt-14 flex flex-col items-center gap-4 text-center">
            <p className="text-muted">Not sure where to start? We&apos;ll point you to the right brand.</p>
            <CtaButton platform="Full VMPL Ecosystem" label="Find My Solution" />
          </div>
        </div>
      </section>
    </ServiceChrome>
  );
}
