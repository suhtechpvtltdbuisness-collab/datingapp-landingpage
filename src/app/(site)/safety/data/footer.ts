import type { AnalyticsEvent } from "@/lib/analytics";

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
  analytics?: AnalyticsEvent;
}

const storeEvent = (store: "google_play" | "app_store"): AnalyticsEvent => ({ name: "app_download_click", params: { store, placement: "footer" } });

export function footerGroups({ playUrl, appStoreUrl, supportEmail }: { playUrl: string | null; appStoreUrl: string | null; supportEmail: string }): { title: string; links: FooterLink[] }[] {
  return [
    {
      title: "Product",
      links: [
        { label: "Discover", href: "/#discover" },
        { label: "How It Works", href: "/#features" },
        { label: "Premium", href: "/#plans" },
        ...(playUrl ? [{ label: "Google Play", href: playUrl, external: true, analytics: storeEvent("google_play") }] : []),
        appStoreUrl
          ? { label: "App Store", href: appStoreUrl, external: true, analytics: storeEvent("app_store") }
          : { label: "App Store · Coming soon", href: "#download" },
      ],
    },
    {
      title: "Safety",
      links: [
        { label: "Safety Tools", href: "/#features" },
        { label: "Safety Handbook", href: "/#handbook" },
        { label: "Report a Problem", href: "/report-problem" },
        { label: "Community Guidelines", href: "/#community" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Blog", href: "/blogs" },
        { label: "Contact", href: `mailto:${supportEmail}`, analytics: { name: "contact_click", params: { method: "email", placement: "footer" } } },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Terms", href: "/terms" },
        { label: "Privacy", href: "/privacy" },
        { label: "Cookies", href: "/cookies" },
        { label: "Child Safety", href: "/child-safety" },
      ],
    },
  ];
}
