import type { Metadata } from "next";
import Link from "next/link";
import { SimplePage } from "@/components/pages/SimplePage";
import { CtaButton } from "@/components/services/CtaButton";
import { addressLine, site, whatsappLink } from "@/content";
import { services } from "@/services";
import { countries } from "@/locations";
import { simplePageStructuredData } from "@/lib/structured-data";

const title = "Contact Vaishali Media Productions | Book a Strategy Call";
const description =
  "Contact Vaishali Media Productions LLC about lead generation, sales funnels, Meta ads or ad creative. Email us or book a free strategy call online.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact/" },
  openGraph: {
    type: "website",
    url: "/contact/",
    siteName: "Vaishali Media Productions LLC",
    title,
    description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Vaishali Media Productions LLC" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
};

export default function ContactPage() {
  const a = site.address;
  const hasAddress = Boolean(a.city);
  return (
    <SimplePage
      label="Contact"
      title="Contact Vaishali Media Productions"
      intro={
        <p>
          Tell us what you want to grow and where it is stuck. The quickest way to reach us is the enquiry form: it
          goes straight to the team that will work on your account.
        </p>
      }
      schema={simplePageStructuredData({ type: "ContactPage", path: "/contact/", name: "Contact", description })}
    >
      <div className="flex flex-wrap gap-3">
        <CtaButton label="Book a Free Strategy Call" />
      </div>

      <h2>Contact details</h2>
      <ul>
        <li>
          Company: {site.name}
        </li>
        <li>
          Email: <a href={`mailto:${site.email}`}>{site.email}</a>
        </li>
        {site.whatsapp && (
          <li>
            WhatsApp:{" "}
            <a href={whatsappLink()} target="_blank" rel="noopener">
              {site.whatsappDisplay}
            </a>
          </li>
        )}
        {site.phone && (
          <li>
            Phone: <a href={`tel:+${site.phone}`}>+{site.phone}</a>
          </li>
        )}
        {hasAddress && (
          <li>
            Office: {addressLine(a)}
          </li>
        )}
        {site.googleBusinessProfile && (
          <li>
            Google Business Profile:{" "}
            <a href={site.googleBusinessProfile} target="_blank" rel="noopener">
              View Vaishali Media Productions on Google
            </a>
          </li>
        )}
      </ul>

      <h2>What to include in your message</h2>
      <ul>
        <li>Your business and the area you serve</li>
        <li>What you sell and roughly what a new customer is worth</li>
        <li>What you have tried so far (ads, agencies, funnels) and what happened</li>
        <li>Your monthly marketing budget, if you have one</li>
      </ul>

      <h2>Services</h2>
      <ul>
        {services.map((s) => (
          <li key={s.slug}>
            <Link href={`/services/${s.slug}/`}>{s.name}</Link>
          </li>
        ))}
      </ul>

      <h2>Where we work</h2>
      <p>
        We work remotely with businesses in{" "}
        {countries.map((c, i) => (
          <span key={c.slug}>
            {i > 0 && (i === countries.length - 1 ? " and " : ", ")}
            <Link href={`/locations/${c.slug}/`}>{c.name}</Link>
          </span>
        ))}
        .
      </p>
    </SimplePage>
  );
}
