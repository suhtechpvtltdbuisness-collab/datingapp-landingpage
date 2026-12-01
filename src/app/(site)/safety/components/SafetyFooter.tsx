import { Heart, Users, MessageSquare, User, Instagram, Facebook, Youtube, Twitter, Send } from "lucide-react";
import DownloadCtaBar from "./DownloadCtaBar";
import BrandLogo from "./BrandLogo";
import TrackedLink from "./TrackedLink";
import CookieSettingsButton from "./CookieSettingsButton";
// import { SocialCards } from "./SocialLinks"; // "Stay in the loop" section, hidden for now
import type { AnalyticsEvent } from "@/lib/analytics";
import { brand } from "../theme";
import {
  company as defaultCompany,
  copyrightLine,
  socialLinks as defaultSocialLinks,
  storeLinks as defaultStoreLinks,
} from "@/lib/company";
import type { SiteCompany } from "@/lib/siteContent";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
  analytics?: AnalyticsEvent;
};

const navIcons = [
  { Icon: Heart, label: "Liked you", active: true },
  { Icon: Users, label: "People" },
  { Icon: MessageSquare, label: "Chat" },
  { Icon: User, label: "Profile" },
];

interface Props {
  company?: SiteCompany;
  storeLinks?: {
    googlePlayUrl?: string;
    appStoreUrl?: string;
    googlePlay?: string | null;
    appStore?: string | null;
  };
}

export default function SafetyFooter({ company, storeLinks }: Props) {
  const comp = company || defaultCompany;
  const playUrl =
    storeLinks?.googlePlayUrl ||
    storeLinks?.googlePlay ||
    defaultStoreLinks.googlePlay;
  const appStoreUrl =
    storeLinks?.appStoreUrl ||
    storeLinks?.appStore ||
    defaultStoreLinks.appStore;
  const igUrl = company?.instagram || defaultSocialLinks.instagram;
  const fbUrl = company?.facebook || defaultSocialLinks.facebook;
  const ytUrl = company?.youtube || defaultSocialLinks.youtube;
  const xUrl = company?.x || defaultSocialLinks.x;
  const telegramUrl = defaultSocialLinks.telegram;

  const socials = [
    igUrl && { label: "Instagram", href: igUrl, Icon: Instagram },
    fbUrl && { label: "Facebook", href: fbUrl, Icon: Facebook },
    ytUrl && { label: "YouTube", href: ytUrl, Icon: Youtube },
    xUrl && { label: "X", href: xUrl, Icon: Twitter },
    telegramUrl && { label: "Telegram", href: telegramUrl, Icon: Send },
  ].filter(Boolean) as { label: string; href: string; Icon: typeof Instagram }[];

  const groups: { title: string; links: FooterLink[] }[] = [
    {
      title: "Download",
      links: [
        ...(playUrl
          ? [{ label: "Google Play Store", href: playUrl, external: true, analytics: { name: "app_download_click", params: { store: "google_play", placement: "footer" } } satisfies AnalyticsEvent }]
          : []),
        ...(appStoreUrl
          ? [{ label: "Apple App Store", href: appStoreUrl, external: true, analytics: { name: "app_download_click", params: { store: "app_store", placement: "footer" } } satisfies AnalyticsEvent }]
          : [{ label: "App Store (Coming Soon)", href: "#download" }]),
      ],
    },
    {
      title: "Safety",
      links: [
        { label: "Safety tools", href: "/#features" },
        { label: "Premium plans", href: "/#plans" },
        { label: "Handbook", href: "/#handbook" },
        { label: "Report a problem", href: "/report-problem" },
        { label: "Community guidelines", href: "/#community" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Blog", href: "/blogs" },
        { label: "Contact", href: `mailto:${comp.supportEmail}`, analytics: { name: "contact_click", params: { method: "email", placement: "footer" } } satisfies AnalyticsEvent },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Terms", href: "/terms" },
        { label: "Privacy", href: "/privacy" },
        { label: "Cookies", href: "/cookies" },
        { label: "Child safety", href: "/child-safety" },
      ],
    },
  ];

  return (
    <footer className="pb-10 pt-8">
      <DownloadCtaBar />
      <div className="mx-auto mt-10 max-w-6xl sm:mt-16 px-4 sm:px-6">
        {/* "Stay in the loop" section, hidden for now. Restore the SocialCards import too.
        <div className="mb-12">
          <SocialCards
            urls={{ instagram: igUrl, youtube: ytUrl, x: xUrl, telegram: telegramUrl }}
          />
        </div>
        */}
        <div className="grid gap-10 md:grid-cols-[1.2fr_2fr]">
          <div>
            <BrandLogo size="lg" withTagline />
            <p className="mt-4 font-brand text-lg italic text-brand-ink-soft">
              {brand.motto}
            </p>
            <ul
              className="mt-6 flex w-max gap-2 rounded-full bg-white p-2 shadow-card"
              aria-label="App sections"
            >
              {navIcons.map(({ Icon, label, active }) => (
                <li
                  key={label}
                  title={label}
                  className={`grid h-11 w-11 place-items-center rounded-full ${
                    active ? "bg-brand-gradient text-white" : "text-brand-ink-soft"
                  }`}
                >
                  <Icon
                    className="h-5 w-5"
                    aria-hidden
                    fill={active ? "currentColor" : "none"}
                  />
                  <span className="sr-only">{label}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-xs text-sm text-brand-ink-soft">
              Dating should feel exciting, not risky. We&apos;re building it that way.
            </p>
            {socials.length > 0 && (
              <ul className="mt-5 flex gap-3" aria-label="Social media">
                {socials.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Vellora on ${label}`}
                      title={label}
                      className="grid h-10 w-10 place-items-center rounded-full bg-white text-brand-ink-soft shadow-card transition hover:bg-brand-gradient hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/40"
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-4"
          >
            {groups
              .filter((g) => g.links.length > 0)
              .map((g) => (
                <div key={g.title}>
                  <h2 className="font-display text-sm font-bold text-brand-ink">
                    {g.title}
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {g.links.map((l) => (
                      <li key={l.label}>
                        <TrackedLink
                          href={l.href}
                          analytics={l.analytics}
                          target={l.external ? "_blank" : undefined}
                          rel={l.external ? "noreferrer" : undefined}
                          className="rounded text-sm text-brand-ink-soft hover:text-brand-magenta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/40"
                        >
                          {l.label}
                        </TrackedLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-brand-magenta/10 pt-6 text-xs text-brand-ink-soft">
          <p>© {new Date().getFullYear()} {comp.legalName || "Suh Tech Private Limited"}. All rights reserved.</p>
          <CookieSettingsButton className="rounded hover:text-brand-magenta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/40" />
        </div>
      </div>
    </footer>
  );
}
