import Link from "next/link";

export const h2Class =
  "text-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight";
export const cardClass = "rounded-[1.35rem] border border-foreground/[0.06] bg-white p-6";

export function Breadcrumbs({ trail }: { trail: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {trail.map((t, i) => (
          <li key={t.name} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            {t.href ? (
              <Link href={t.href} className="focus-ring hover:text-accent">{t.name}</Link>
            ) : (
              <span aria-current="page" className="text-foreground/80">{t.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Glow() {
  return (
    <div
      className="pointer-events-none absolute -right-[10%] -top-[10%] h-[460px] w-[460px] rounded-full opacity-70 blur-3xl"
      style={{
        background:
          "radial-gradient(circle, rgba(123,34,141,0.16) 0%, rgba(230,43,118,0.07) 45%, transparent 70%)",
      }}
      aria-hidden
    />
  );
}

export function FaqList({ heading, faqs }: { heading: string; faqs: { question: string; answer: string }[] }) {
  return (
    <section className="bg-white/60 px-4 py-14 lg:px-6 lg:py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className={h2Class}>{heading}</h2>
        <div className="mt-8 divide-y divide-foreground/[0.08] rounded-[1.35rem] border border-foreground/[0.06] bg-white">
          {faqs.map((f) => (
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
  );
}
