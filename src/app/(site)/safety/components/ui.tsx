import { ArrowUpRight } from "lucide-react";
import TrackedLink from "./TrackedLink";
import type { AnalyticsEvent } from "@/lib/analytics";

/** 1264px content column on the 1440px design frame. */
export const container = "mx-auto w-full max-w-[1440px] px-6 md:px-10 xl:px-[88px]";
export const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v-pink focus-visible:ring-offset-2 focus-visible:ring-offset-v-bg";
export const heading = "font-serif font-medium text-v-ink text-[32px] leading-[36px] md:text-[44px] md:leading-[52px]";
export const eyebrow = "text-[10px] font-bold uppercase leading-4 text-v-pink";

interface LinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  analytics?: AnalyticsEvent;
}

const externalProps = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function ArrowLink({ href, children, className = "text-[11px] text-v-pink", analytics }: LinkProps) {
  return (
    <TrackedLink href={href} analytics={analytics} {...externalProps(href)} className={`group inline-flex items-center gap-1.5 self-start rounded font-bold ${focusRing} ${className}`}>
      {children}
      <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
    </TrackedLink>
  );
}

const variants = {
  primary: "bg-v-pink text-v-on-pink hover:brightness-110",
  outline: "border border-v-line bg-v-card text-v-ink hover:border-v-pink",
};

export function Button({ href, children, analytics, variant = "primary", arrow, className = "" }: LinkProps & { variant?: keyof typeof variants; arrow?: boolean }) {
  return (
    <TrackedLink href={href} analytics={analytics} {...externalProps(href)} className={`inline-flex h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-8 text-[15px] font-semibold transition active:scale-[0.98] ${focusRing} ${variants[variant]} ${className}`}>
      {children}
      {arrow && <ArrowUpRight className="h-4 w-4" aria-hidden />}
    </TrackedLink>
  );
}
