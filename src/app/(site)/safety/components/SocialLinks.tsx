import type { ComponentType } from "react";
import { ArrowUpRight, Instagram, Youtube } from "lucide-react";
import { TelegramIcon, XIcon } from "./SocialIcons";

export type SocialUrls = {
  instagram?: string | null;
  youtube?: string | null;
  x?: string | null;
  telegram?: string | null;
};

type Social = {
  key: keyof SocialUrls;
  name: string;
  pitch: string;
  Icon: ComponentType<{ className?: string }>;
  /** Brand colour of the icon tile. */
  tile: string;
};

const SOCIALS: Social[] = [
  { key: "x", name: "X", pitch: "News and updates", Icon: XIcon, tile: "bg-black" },
  { key: "telegram", name: "Telegram", pitch: "Join the community", Icon: TelegramIcon, tile: "bg-[#229ED9]" },
  { key: "instagram", name: "Instagram", pitch: "Stories and moments", Icon: Instagram, tile: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]" },
  { key: "youtube", name: "YouTube", pitch: "Watch and learn", Icon: Youtube, tile: "bg-[#FF0033]" },
];

/** "https://t.me/velloradatingapp" -> "@velloradatingapp" */
function handleOf(url: string): string {
  const last = url.split("?")[0].replace(/\/+$/, "").split("/").pop() ?? "";
  return `@${last.replace(/^@/, "")}`;
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/50 focus-visible:ring-offset-2";

function available(urls: SocialUrls) {
  return SOCIALS.flatMap((s) => {
    const href = urls[s.key];
    return href ? [{ ...s, href }] : [];
  });
}

/** Large "follow us" cards for the main footer. */
export function SocialCards({ urls }: { urls: SocialUrls }) {
  const items = available(urls);
  if (items.length === 0) return null;
  return (
    <section
      aria-labelledby="follow-us"
      className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-card sm:p-8"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-brand-gradient opacity-15 blur-3xl"
      />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="follow-us" className="font-display text-xl font-bold text-brand-ink sm:text-2xl">
            Stay in the loop
          </h2>
          <p className="mt-1 text-sm text-brand-ink-soft">
            Follow Vellora for product news, safety tips and community chat.
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map(({ key, name, pitch, Icon, tile, href }) => (
            <li key={key}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className={`group flex items-center gap-4 rounded-2xl border border-brand-magenta/10 bg-brand-bg/60 p-3 pr-4 transition duration-300 hover:-translate-y-1 hover:border-brand-magenta/30 hover:bg-white hover:shadow-card motion-reduce:transform-none motion-reduce:transition-none sm:min-w-[15rem] ${focusRing}`}
              >
                <span
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-105 motion-reduce:transform-none ${tile}`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-sm font-bold text-brand-ink">{name}</span>
                  <span className="block truncate text-xs text-brand-ink-soft">{handleOf(href)}</span>
                  <span className="block truncate text-xs text-brand-magenta">{pitch}</span>
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="h-4 w-4 shrink-0 text-brand-ink-soft transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-magenta"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Small round buttons for the compact footer. */
export function SocialButtons({ urls }: { urls: SocialUrls }) {
  const items = available(urls);
  if (items.length === 0) return null;
  return (
    <ul className="flex items-center gap-2">
      {items.map(({ key, name, Icon, tile, href }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Vellora on ${name} (opens in a new tab)`}
            title={name}
            className={`grid h-9 w-9 place-items-center rounded-full text-white transition hover:-translate-y-0.5 hover:shadow-card motion-reduce:transform-none ${tile} ${focusRing}`}
          >
            <Icon className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
