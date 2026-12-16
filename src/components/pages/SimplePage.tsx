import { ServiceChrome } from "@/components/services/ServiceChrome";
import { Breadcrumbs, Glow } from "@/components/pages/Blocks";
import { jsonLd } from "@/lib/structured-data";
import { HtmlLang } from "@/components/HtmlLang";

/** Shared shell for About, Contact and the legal pages. */
export function SimplePage({
  label,
  title,
  intro,
  schema,
  lang,
  children,
}: {
  label: string;
  title: string;
  intro?: React.ReactNode;
  schema: unknown;
  lang?: string;
  children: React.ReactNode;
}) {
  return (
    <ServiceChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      {lang && <HtmlLang lang={lang} />}
      <div lang={lang}>
        <section className="relative overflow-hidden px-4 pb-10 pt-10 lg:px-6">
          <Glow />
          <div className="relative mx-auto max-w-3xl">
            <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: label }]} />
            <h1 className="text-display mt-8 text-[clamp(2rem,4.6vw,3.4rem)] font-extrabold leading-[1.05] tracking-tight">
              {title}
            </h1>
            {intro && <div className="mt-5 text-[17px] leading-relaxed text-muted">{intro}</div>}
          </div>
        </section>
        <div className="legal-prose mx-auto max-w-3xl px-4 pb-20 text-[15px] leading-relaxed text-foreground/80 lg:px-6">
          {children}
        </div>
      </div>
    </ServiceChrome>
  );
}
