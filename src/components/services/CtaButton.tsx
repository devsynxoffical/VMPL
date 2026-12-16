"use client";

import { useContactModal } from "@/context/ContactModalContext";

export function CtaButton({
  platform,
  label = "Get Started",
  variant = "primary",
}: {
  platform?: string;
  label?: string;
  variant?: "primary" | "light";
}) {
  const { openModal } = useContactModal();
  const styles =
    variant === "primary"
      ? "bg-[var(--brand-gradient)] text-white shadow-[0_12px_30px_rgba(230,43,118,0.28)] hover:shadow-[0_16px_38px_rgba(230,43,118,0.4)]"
      : "bg-white text-[var(--brand-purple)] hover:bg-white/90";
  return (
    <button
      type="button"
      onClick={() => {
        window.gtag?.("event", "cta_click", { cta_label: label });
        openModal(platform);
      }}
      className={`focus-ring inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 ${styles}`}
      style={variant === "primary" ? { background: "var(--brand-gradient)" } : undefined}
    >
      {label} <span aria-hidden>→</span>
    </button>
  );
}

export function MobileCta({ platform }: { platform?: string }) {
  const { openModal } = useContactModal();
  return (
    <button
      type="button"
      onClick={() => {
        window.gtag?.("event", "cta_click", { cta_location: "mobile_sticky_bar" });
        openModal(platform);
      }}
      className="focus-ring flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-[0_10px_26px_rgba(230,43,118,0.3)]"
      style={{ background: "var(--brand-gradient)" }}
    >
      Book a Free Strategy Call <span aria-hidden>→</span>
    </button>
  );
}
