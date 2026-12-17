import type { Metadata } from "next";
import Link from "next/link";
import { SimplePage } from "@/components/pages/SimplePage";
import { site } from "@/content";
import { pageMetadata, simplePageStructuredData } from "@/lib/structured-data";

const title = "Website Terms of Use | Vaishali Media Productions LLC";
const description =
  "The terms that apply when you use the Vaishali Media Productions LLC website, including content ownership, results claims and links to other sites.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/terms/" });

export default function TermsPage() {
  return (
    <SimplePage
      label="Terms of Use"
      title="Website Terms of Use"
      intro={<p>Last updated: 16 December 2026</p>}
      schema={simplePageStructuredData({ type: "WebPage", path: "/terms/", name: "Terms of Use", description })}
    >
      <h2>About these terms</h2>
      <p>
        These terms apply to your use of this website, operated by {site.name}. By using the site you accept them.
        Work we do for clients is covered by a separate written agreement, which takes priority over these terms.
      </p>

      <h2>Information on this site</h2>
      <p>
        The guides, examples and figures on this site are general information, not professional advice for your
        business. We keep them accurate and up to date, but marketing platforms change often, so check anything
        important before relying on it.
      </p>

      <h2>Results and testimonials</h2>
      <p>
        Client results and testimonials describe what those clients achieved. They are not a promise of the same
        result for you: outcomes depend on your offer, market, budget and many other factors.
      </p>

      <h2>Content ownership</h2>
      <p>
        The text, design, logos, videos and images on this site belong to {site.name} or its partners and clients. You
        may share links to our pages, but you may not copy or republish the content without our written permission.
      </p>

      <h2>Links to other websites</h2>
      <p>
        We link to our sister brands and to other websites we think are useful. We are not responsible for the
        content or privacy practices of sites we do not operate.
      </p>

      <h2>Privacy</h2>
      <p>
        How we handle personal data is explained in our <Link href="/privacy-policy/">Privacy Policy</Link>.
      </p>

      <h2>Liability</h2>
      <p>
        The site is provided as it is. To the extent the law allows, we are not liable for losses arising from use of
        the site or reliance on its content. Nothing in these terms limits liability that cannot be limited by law.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </SimplePage>
  );
}
