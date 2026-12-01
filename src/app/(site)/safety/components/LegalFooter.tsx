import Link from "next/link";
import TrackedLink from "./TrackedLink";
import CookieSettingsButton from "./CookieSettingsButton";
import { SocialButtons } from "./SocialLinks";
import { company, copyrightLine, socialLinks } from "@/lib/company";

const links = [
  { label: "About", href: "/about" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "Cookies", href: "/cookies" },
  { label: "Child safety", href: "/child-safety" },
  { label: "Delete account", href: "/delete" },
];

/** Compact footer for pages that don't carry the full SafetyFooter. */
export default function LegalFooter() {
  return (
    <footer className="bg-brand-bg px-4 pb-10 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 border-t border-brand-magenta/10 pt-6 text-xs text-brand-ink-soft sm:flex-row sm:items-center sm:justify-between">
        <div className="flex shrink-0 flex-col gap-3">
          <SocialButtons urls={socialLinks} />
          <p>{copyrightLine}</p>
        </div>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-4 gap-y-1">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-brand-magenta">
              {l.label}
            </Link>
          ))}
          <CookieSettingsButton className="hover:text-brand-magenta" />
          <TrackedLink
            href={`mailto:${company.supportEmail}`}
            analytics={{ name: "contact_click", params: { method: "email", placement: "legal_footer" } }}
            className="hover:text-brand-magenta"
          >
            {company.supportEmail}
          </TrackedLink>
        </nav>
      </div>
    </footer>
  );
}
