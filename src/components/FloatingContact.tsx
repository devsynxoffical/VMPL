"use client";

import { site } from "@/content";

type Method = "whatsapp" | "call" | "email";

function track(method: Method) {
  window.gtag?.("event", "contact_click", { method, page_path: window.location.pathname });
}

const base =
  "focus-ring flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full text-white shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-transform duration-200 hover:scale-110";

export function FloatingContact() {
  const phone = site.phone.replace(/\D/g, "");
  const items: { method: Method; href: string; label: string; className: string; icon: React.ReactNode; external?: boolean }[] = [];

  if (phone) {
    items.push({
      method: "whatsapp",
      href: `https://wa.me/${phone}?text=${encodeURIComponent(site.whatsappMessage)}`,
      label: "Chat with us on WhatsApp",
      className: "bg-[#25D366]",
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
          <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 1 1 17.47-4.99 9.45 9.45 0 0 1-9.48 9.41M20.08 3.9A11.3 11.3 0 0 0 12.05.58C5.8.58.7 5.66.7 11.92c0 2 .52 3.95 1.52 5.67L.6 23.42l5.97-1.57a11.3 11.3 0 0 0 5.47 1.4h.01c6.25 0 11.34-5.09 11.35-11.34a11.27 11.27 0 0 0-3.32-8.01" />
        </svg>
      ),
    });
    items.push({
      method: "call",
      href: `tel:+${phone}`,
      label: "Call us",
      className: "bg-[var(--brand-purple,#7b228d)]",
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
    });
  }

  items.push({
    method: "email",
    href: `mailto:${site.email}?subject=${encodeURIComponent("Enquiry from website")}`,
    label: `Email us at ${site.email}`,
    className: "bg-[#e62b76]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </svg>
    ),
  });

  return (
    <nav aria-label="Contact us" className="floating-contact fixed bottom-5 right-4 z-[60] flex flex-col gap-3 sm:right-6">
      {items.map((i) => (
        <a
          key={i.method}
          href={i.href}
          aria-label={i.label}
          title={i.label}
          onClick={() => track(i.method)}
          className={`${base} ${i.className}`}
          {...(i.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {i.icon}
        </a>
      ))}
    </nav>
  );
}
