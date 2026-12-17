import Link from "next/link";
import { site } from "@/content";

const links = [
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
  { href: "/privacy-policy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms" },
  { href: "/impressum/", label: "Impressum" },
];

/** Copyright line with links to the company and legal pages. */
export function LegalLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-3 pb-8 text-xs text-muted ${className}`}>
      <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="focus-ring hover:text-accent">
            {l.label}
          </Link>
        ))}
        {site.googleBusinessProfile && (
          <a href={site.googleBusinessProfile} target="_blank" rel="noopener" className="focus-ring hover:text-accent">
            Google Business Profile
          </a>
        )}
      </nav>
      <p>
        © {new Date().getFullYear()} {site.name}
      </p>
    </div>
  );
}
