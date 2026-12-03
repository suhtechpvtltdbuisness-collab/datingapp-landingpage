import Image from "next/image";
import { Send, Twitter } from "lucide-react";
import { socialLinks } from "@/lib/company";

const TICKER = "$VLRA";

const channels = [
  { label: "Follow on X", href: socialLinks.x, Icon: Twitter },
  { label: "Join Telegram", href: socialLinks.telegram, Icon: Send },
];

/** The Vellora coin. No price, supply or purchase details: add only confirmed facts. */
export default function CoinSection() {
  return (
    <section id="coin" aria-labelledby="coin-title" className="scroll-mt-20 px-4 py-12 sm:px-6 sm:py-20">
      {/* Black so the coin photo's own background blends in. */}
      <div className="mx-auto grid max-w-6xl items-center gap-8 overflow-hidden rounded-card bg-black p-6 sm:p-10 md:grid-cols-2">
        <Image
          src="/brand/vlra-coin.jpg"
          alt="Vellora gold coin with the letter V, a heart and the zodiac signs, reading Destined Connections"
          width={1000}
          height={1000}
          sizes="(min-width: 768px) 520px, 90vw"
          className="mx-auto h-auto w-full max-w-md"
        />
        <div className="text-center md:text-left">
          <p className="inline-block rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-1.5 font-display text-sm font-bold tracking-widest text-amber-300">
            {TICKER}
          </p>
          <h2 id="coin-title" className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
            The Vellora Coin
          </h2>
          <p className="mt-3 text-base text-white/80">
            Destined Connections. Follow our official channels for {TICKER} announcements.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            {channels.map(({ label, href, Icon }) =>
              href ? (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 px-5 py-2.5 text-sm font-semibold text-amber-200 transition hover:bg-amber-400 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  {label}
                </a>
              ) : null,
            )}
          </div>
          {/* <p className="mt-6 text-xs leading-relaxed text-white/60">
            Crypto assets are unregulated and high risk, and you could lose all your money. Nothing here is
            financial advice or an offer to sell. Never send money or crypto to anyone who contacts you claiming
            to represent Vellora.
          </p> */}
        </div> 
      </div>
    </section>
  );
}
