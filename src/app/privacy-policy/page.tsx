import type { Metadata } from "next";
import Link from "next/link";
import { SimplePage } from "@/components/pages/SimplePage";
import { site } from "@/content";
import { pageMetadata, simplePageStructuredData } from "@/lib/structured-data";

const title = "Privacy Policy | Vaishali Media Productions LLC";
const description =
  "How Vaishali Media Productions LLC collects, uses and protects personal data from this website, its enquiry form, Google Analytics and the Meta Pixel.";
const UPDATED = "16 December 2026";

export const metadata: Metadata = pageMetadata({ title, description, path: "/privacy-policy/" });

export default function PrivacyPolicyPage() {
  return (
    <SimplePage
      label="Privacy Policy"
      title="Privacy Policy"
      intro={<p>Last updated: {UPDATED}</p>}
      schema={simplePageStructuredData({ type: "WebPage", path: "/privacy-policy/", name: "Privacy Policy", description })}
    >
      <h2>Who is responsible</h2>
      <p>
        {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is responsible for the personal data processed through this
        website. You can contact us about privacy at <a href={`mailto:${site.email}`}>{site.email}</a>. Our full
        company details are in the <Link href="/impressum/">Impressum</Link>.
      </p>

      <h2>What we collect</h2>
      <h3>Enquiry form</h3>
      <p>
        When you send the enquiry form we receive your name, email address and phone number (required), and any
        company website, service, budget and message you add. We use this only to reply to your enquiry and to
        discuss working together. Form submissions are emailed to our team and a copy is stored on our web server in
        a folder that is not publicly accessible.
      </p>
      <p>
        Legal basis (GDPR): steps prior to entering into a contract at your request (Art. 6(1)(b)) and our legitimate
        interest in answering business enquiries (Art. 6(1)(f)).
      </p>

      <h3>Email and WhatsApp</h3>
      <p>
        If you email us or message us on WhatsApp, we receive the details you send and use them to reply. WhatsApp is
        operated by WhatsApp Ireland Ltd / Meta and its own privacy policy applies.
      </p>

      <h3>Server logs</h3>
      <p>
        Our hosting provider, Hostinger, records technical data for every request (IP address, date and time, page
        requested, browser and device type) to deliver the site and keep it secure. These logs are kept for a short
        period by the host.
      </p>

      <h3>Analytics and advertising</h3>
      <p>
        We use <strong>Google Analytics 4</strong> (Google Ireland Ltd / Google LLC) to understand how visitors use the
        site, for example which pages are viewed and which buttons are clicked. We use the <strong>Meta Pixel</strong>{" "}
        (Meta Platforms Ireland Ltd) to measure the results of our Facebook and Instagram ads and to show ads to people
        who visited the site. Both set cookies or similar identifiers and may transfer data to the United States.
      </p>
      <p>
        Legal basis: your consent where it is required (Art. 6(1)(a) GDPR), otherwise our legitimate interest in
        measuring and improving our marketing (Art. 6(1)(f)). You can block these tools at any time with your browser
        settings or an ad blocker, opt out of Google Analytics with Google&rsquo;s browser add-on, and manage Meta ad
        preferences in your Facebook or Instagram settings.
      </p>

      <h2>Who we share data with</h2>
      <p>
        We do not sell personal data. We share it only with the service providers named above (hosting, email,
        analytics, advertising) so they can provide their service to us, or where the law requires it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Enquiries are kept for as long as we need them to deal with your request and any resulting work, and then
        deleted unless the law requires us to keep them longer (for example tax records for clients).
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you can ask to access, correct, delete or export your personal data, to restrict
        or object to its use, and to withdraw consent at any time. Email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> and we will respond within one month. If you are in the EU or
        UK you can also complain to your data protection authority.
      </p>

      <h2>Changes</h2>
      <p>We will update this page if the way we handle personal data changes. The date at the top shows the latest version.</p>
    </SimplePage>
  );
}
