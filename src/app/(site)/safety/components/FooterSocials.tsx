import { Facebook, Instagram, Send, Youtube } from "lucide-react";
import SocialLink from "./SocialLink";
import { brand } from "../theme";
import { socialLinks } from "@/lib/company";
import type { SiteCompany } from "@/lib/siteContent";

const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" />
  </svg>
);

export default function FooterSocials({ company }: { company?: SiteCompany }) {
  const youtube = company?.youtube || socialLinks.youtube;
  const items = [
    { label: "Instagram", href: company?.instagram || socialLinks.instagram, Icon: Instagram },
    { label: "Facebook", href: company?.facebook || socialLinks.facebook, Icon: Facebook },
    { label: "X", href: company?.x || socialLinks.x, Icon: XIcon },
    { label: "Telegram", href: socialLinks.telegram, Icon: Send },
    ...(youtube ? [{ label: "YouTube", href: youtube, Icon: Youtube }] : []),
  ];
  return (
    <ul className="mt-5 flex gap-4" aria-label="Social media">
      {items.map(({ label, href, Icon }) => (
        <li key={label}>
          <SocialLink href={href} label={`${brand.name} on ${label}`} className="block text-v-ink">
            <Icon className="h-5 w-5 stroke-[1.6]" />
          </SocialLink>
        </li>
      ))}
    </ul>
  );
}
