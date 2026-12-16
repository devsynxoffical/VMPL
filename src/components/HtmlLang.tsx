/**
 * The root layout renders <html lang="en"> for every page. Pages written in
 * another language set the correct value before first paint. The page body
 * also carries lang= on its wrapper and inLanguage in its schema.
 */
export function HtmlLang({ lang }: { lang: string }) {
  if (!/^[a-z]{2}(-[A-Z]{2})?$/.test(lang) || lang === "en") return null;
  return (
    <script
      dangerouslySetInnerHTML={{ __html: `document.documentElement.lang=${JSON.stringify(lang)};` }}
    />
  );
}
