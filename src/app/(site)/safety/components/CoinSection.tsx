import Image from "next/image";
import SocialLink from "./SocialLink";
import { ArrowUpRight } from "lucide-react";
import { container } from "./ui";
import { brand } from "../theme";
import { socialLinks } from "@/lib/company";

/** Fixed dark-gold panel in both themes. Links without a URL show as inactive. Add only confirmed facts about the coin. */
export default function CoinSection({ xUrl }: { xUrl?: string }) {
  const links = [
    { label: "Follow on X", href: xUrl || socialLinks.x, className: "text-[#ddb45b]" },
    { label: "Join Telegram", href: socialLinks.telegram, className: "text-[#ddb45b]" },
  ];

  return (
    <section id="coin" aria-labelledby="coin-title" className="scroll-mt-20">
      <div className={`${container} py-12`}>
        <div className="flex flex-col items-center gap-8 rounded-[32px] bg-[radial-gradient(ellipse_at_50%_50%,#291609_0%,#160c10_70%)] p-6 text-[#fff4df] md:flex-row md:gap-8 md:p-8 lg:min-h-96 lg:gap-12 lg:px-10">
          <Image src="/brand/vlra-coin.jpg" alt={`${brand.name} gold coin reading ${brand.tagline}`} width={1000} height={1000} sizes="320px" className="w-full max-w-[270px] rounded-full md:max-w-[240px] lg:max-w-[320px]" />
          <div className="w-full">
            <p className="text-[10px] font-bold uppercase leading-4 text-[#ddb45b]">$VLRA &nbsp;·&nbsp; {brand.tagline}</p>
            <h2 id="coin-title" className="mt-4 font-serif text-4xl font-medium leading-[44px] lg:text-[44px] lg:leading-[52px]">The {brand.name} Coin</h2>
            <p className="mt-4 text-[13px] leading-5 text-[#cebba3]">
              A new chapter in the {brand.name} story. Follow our official channels for $VLRA announcements and community updates.
            </p>
            <div className="mt-4 flex flex-col items-start gap-4 text-xs font-bold lg:flex-row lg:gap-[18px]">
              {links.map((l) => (
                <SocialLink key={l.label} href={l.href} className={`inline-flex items-center gap-2 ${l.className}`}>
                  {l.label} <ArrowUpRight className="h-3 w-3" aria-hidden />
                </SocialLink>
              ))}
            </div>
            <SocialLink href={null} className="mt-4 inline-flex items-center gap-2 text-xs font-bold">
              Learn More <ArrowUpRight className="h-3 w-3" aria-hidden />
            </SocialLink>
            <p className="mt-4 max-w-[790px] text-[10px] leading-[15px] text-[#cebba3]">
              Crypto assets are unregulated and high risk. You could lose all your money. Not financial advice or an offer to sell. Never send money or crypto to anyone claiming to represent {brand.name}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
