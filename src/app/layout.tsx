import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { FloatingContact } from "@/components/FloatingContact";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const GA_MEASUREMENT_ID = "G-H3H12WS9N2";
const SITE_URL = "https://www.vaishalimediaproductionsllc.com";
const SITE_TITLE = "Vaishali Media Productions | Growth Marketing Agency";
const SITE_DESCRIPTION =
  "Growth marketing agency for ambitious businesses: lead generation, sales funnels, Facebook and Instagram ads and ad creative, run as one connected system.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  robots: { index: true, follow: true },
  verification: { google: "0czkLiUEpOX3cQdWu3OMDwbGbxZ04tRSZXyhTELtUqo" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Vaishali Media Productions LLC",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Vaishali Media Productions LLC" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Turn on fade-in animations only for real visitors. Crawlers and
            reduced-motion users get all text visible from the first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!/bot\\b|bot\\/|crawler|spider|slurp|Google-InspectionTool|facebookexternalhit/i.test(navigator.userAgent)&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-reveal')}catch(e){}`,
          }}
        />
        {/* Google Analytics 4 (property 568934933) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}');
              document.addEventListener('click', function (e) {
                var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
                if (!a) return;
                var h = a.getAttribute('href') || '';
                var ev = /^https?:\\/\\/(wa\\.me|api\\.whatsapp\\.com)\\//i.test(h) ? 'whatsapp_click'
                  : /^mailto:/i.test(h) ? 'email_click'
                  : /^tel:/i.test(h) ? 'phone_click' : null;
                if (ev) gtag('event', ev, { page_path: location.pathname, link_url: h.split('?')[0] });
              }, true);
            `,
          }}
        />
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1757715098466529');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1757715098466529&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </head>
      <body
        className="min-h-full bg-background font-sans text-foreground"
        suppressHydrationWarning
      >
        {children}
        <FloatingContact />
      </body>
    </html>
  );
}
