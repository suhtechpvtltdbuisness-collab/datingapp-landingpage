import DownloadCtaBar from "./DownloadCtaBar";
import SiteLogo from "./SiteLogo";
import TrackedLink from "./TrackedLink";
import FooterSocials from "./FooterSocials";
import CookieSettingsButton from "./CookieSettingsButton";
import { container, focusRing } from "./ui";
import { footerGroups } from "../data/footer";
import { brand } from "../theme";
import { company as defaultCompany, storeLinks as defaultStoreLinks } from "@/lib/company";
import type { SiteCompany } from "@/lib/siteContent";

interface Props {
  company?: SiteCompany;
  storeLinks?: { googlePlayUrl?: string; appStoreUrl?: string; googlePlay?: string | null; appStore?: string | null };
}

export default function SafetyFooter({ company, storeLinks }: Props) {
  const comp = company || defaultCompany;
  const playUrl = storeLinks?.googlePlayUrl || storeLinks?.googlePlay || defaultStoreLinks.googlePlay;
  const appStoreUrl = storeLinks?.appStoreUrl || storeLinks?.appStore || defaultStoreLinks.appStore;
  const link = `block w-fit rounded text-[11px] leading-4 text-v-muted hover:text-v-pink ${focusRing}`;

  return (
    <footer className="bg-v-bg">
      <DownloadCtaBar playUrl={playUrl} />
      <div className={`${container} pb-9 pt-10`}>
        <div className="grid gap-9 md:grid-cols-4 lg:grid-cols-[minmax(0,1.55fr)_repeat(4,minmax(0,1fr))] lg:gap-0">
          <div className="md:col-span-4 lg:col-span-1">
            <SiteLogo />
            <p className="mt-4 text-[13px] font-semibold text-v-ink">{brand.tagline}.</p>
            <p className="mt-4 max-w-[270px] text-xs leading-[19px] text-v-muted">
              {brand.motto} Dating should feel exciting, not risky.
            </p>
            <FooterSocials company={company} />
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 md:col-span-4 md:grid-cols-4 lg:gap-x-0">
            {footerGroups({ playUrl, appStoreUrl, supportEmail: comp.supportEmail }).map((g) => (
              <div key={g.title}>
                <h2 className="text-xs font-bold text-v-ink">{g.title}</h2>
                <ul className="mt-4 space-y-[17px]">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <TrackedLink href={l.href} analytics={l.analytics} target={l.external ? "_blank" : undefined} rel={l.external ? "noreferrer" : undefined} className={link}>
                        {l.label}
                      </TrackedLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-11 flex flex-col items-start gap-4 border-t border-v-line pt-10 text-[10px] text-v-muted md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {comp.legalName || "Suh Tech Private Limited"}. All rights reserved.</p>
          <CookieSettingsButton className={`rounded hover:text-v-pink ${focusRing}`} />
        </div>
      </div>
    </footer>
  );
}
