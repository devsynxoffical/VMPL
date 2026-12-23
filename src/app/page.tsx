import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { homeStructuredData, jsonLd } from "@/lib/structured-data";

const HOME_TITLE = "Performance Marketing Agency in New Delhi | Vaishali Media";
const HOME_DESCRIPTION =
  "Performance marketing agency in New Delhi running Meta ads, sales funnels, ad creative and lead generation for service businesses worldwide. Book a free call.";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Vaishali Media Productions LLC",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Vaishali Media Productions LLC" }],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/og-image.jpg"],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(homeStructuredData()) }}
      />
      <PageShell />
    </>
  );
}
