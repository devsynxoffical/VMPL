import type { Metadata } from "next";
import Link from "next/link";
import { SimplePage } from "@/components/pages/SimplePage";
import { site, whatsappLink } from "@/content";
import { pageMetadata, simplePageStructuredData } from "@/lib/structured-data";

const title = "Impressum | Vaishali Media Productions LLC";
const description =
  "Impressum und Anbieterkennzeichnung der Vaishali Media Productions LLC: Unternehmen, Vertretung und Kontakt.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/impressum/", locale: "de_DE" });

export default function ImpressumPage() {
  const a = site.address;
  const hasAddress = Boolean(a.city);
  return (
    <SimplePage
      label="Impressum"
      title="Impressum"
      lang="de"
      intro={<p>Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz)</p>}
      schema={simplePageStructuredData({
        type: "WebPage",
        path: "/impressum/",
        name: "Impressum",
        description,
        inLanguage: "de",
      })}
    >
      <h2>Anbieter</h2>
      <p>
        {site.name}
        <br />
        Limited Liability Company (LLC) nach US-amerikanischem Recht
        {hasAddress && (
          <>
            <br />
            {[a.street, a.locality].filter(Boolean).join(", ")}
            <br />
            {[a.postalCode, a.city].filter(Boolean).join(" ")}
            {a.region ? `, ${a.region}` : ""}
            <br />
            {a.country === "IN" ? "Indien" : a.countryName}
          </>
        )}
      </p>

      <h2>Vertreten durch</h2>
      <p>Vaishali Kapoor (Gründerin)</p>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
        {site.whatsapp && (
          <>
            <br />
            WhatsApp:{" "}
            <a href={whatsappLink()} target="_blank" rel="noopener">
              {site.whatsappDisplay}
            </a>
          </>
        )}
        {site.phone && (
          <>
            <br />
            Telefon: <a href={`tel:+${site.phone}`}>+{site.phone}</a>
          </>
        )}
      </p>

      <h2>Verantwortlich für den Inhalt</h2>
      <p>Vaishali Kapoor{hasAddress ? ", Anschrift wie oben" : ""}</p>

      <h2>Streitbeilegung</h2>
      <p>
        Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>

      <h2>Datenschutz</h2>
      <p>
        Informationen zur Verarbeitung personenbezogener Daten finden Sie in unserer{" "}
        <Link href="/privacy-policy/">Datenschutzerklärung (Privacy Policy)</Link>.
      </p>
    </SimplePage>
  );
}
