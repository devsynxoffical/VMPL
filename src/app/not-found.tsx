import type { Metadata } from "next";
import Link from "next/link";
import { ServiceChrome } from "@/components/services/ServiceChrome";

export const metadata: Metadata = {
  title: "Page Not Found | Vaishali Media",
  robots: { index: false, follow: true },
  openGraph: { title: "Page Not Found | Vaishali Media" },
  twitter: { title: "Page Not Found | Vaishali Media" },
};

const links = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/locations/", label: "Locations" },
  { href: "/resources/", label: "Guides" },
];

export default function NotFound() {
  return (
    <ServiceChrome>
      <section className="px-4 py-24 text-center lg:px-6">
        <p className="section-label">404</p>
        <h1 className="text-display mt-5 text-[clamp(2rem,4.6vw,3.4rem)] font-extrabold tracking-tight">
          This page doesn&apos;t exist
        </h1>
        <p className="mx-auto mt-4 max-w-[46ch] text-muted">
          The link may be old or mistyped. Here are the main places to go instead.
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="focus-ring inline-block rounded-full bg-white px-5 py-2.5 text-sm font-bold ring-1 ring-foreground/[0.08] hover:text-accent">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </ServiceChrome>
  );
}
