import { Heart } from "lucide-react";
import { titleCase } from "../titleCase";
import HeroVisual from "./HeroVisual";
import { Button, container } from "./ui";
import { storeLinks as defaultStoreLinks } from "@/lib/company";
import type { SiteHero } from "@/lib/siteContent";

const defaultHeadline = ["Meet someone.", "Feel something.", "Make it meaningful."];

export default function SafetyHero({ hero }: { hero?: SiteHero }) {
  const headline = hero?.headline?.length ? hero.headline : defaultHeadline;
  const badge = hero?.badge || "A little spark. Something real.";
  const subtitle =
    hero?.subtitle ||
    "Discover genuine people, build real connections, and date with confidence on Vellora — where meaningful relationships and your safety always come first.";
  const playUrl = hero?.googlePlayUrl || defaultStoreLinks.googlePlay;

  return (
    <section id="top" className="scroll-mt-24 bg-[radial-gradient(ellipse_55%_60%_at_45%_50%,var(--v-glow),transparent_100%)]">
      <div className={`${container} grid items-center pb-6 pt-8 md:pb-0 md:pt-9 lg:min-h-[552px] lg:grid-cols-2 lg:gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,540px)] lg:py-16 xl:gap-[68px] xl:pr-[144px]`}>
        <div className="hero-rise">
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase leading-4 tracking-[0.12em] text-v-pink">
            <Heart className="h-4 w-4 shrink-0" aria-hidden /> {badge}
          </p>
          <h1 className="mt-5 font-serif text-[36px] font-medium leading-[41px] text-v-ink max-[359px]:text-[30px] max-[359px]:leading-9 md:text-[56px] md:leading-[62px] lg:text-[44px] lg:leading-[50px] xl:text-[60px] xl:leading-[66px]">
            {headline.map((line, i) => (
              <span key={i} className={`block ${i === 1 ? "italic text-v-pink" : ""}`}>
                {titleCase(line)}{" "}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-[640px] text-sm leading-[22px] text-v-muted md:mt-6 lg:max-w-[590px]">{subtitle}</p>
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:flex-wrap">
            <Button
              href={playUrl || "#features"}
              analytics={playUrl ? { name: "app_download_click", params: { store: "google_play", placement: "hero" } } : undefined}
              arrow
              className="md:min-w-[208px]"
            >
              Get Started Free
            </Button>
            <Button href="#features" variant="outline" className="md:min-w-[200px]">
              See How It Works
            </Button>
          </div>
          <p className="mt-6 text-[11px] leading-[18px] text-v-muted">Genuine people. Good intentions. Your next chapter.</p>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
