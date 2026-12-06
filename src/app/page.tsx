import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { homeStructuredData, jsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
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
