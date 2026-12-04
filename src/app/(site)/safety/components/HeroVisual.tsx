import Image from "next/image";
import { Check, Heart } from "lucide-react";

const profiles = [
  { name: "Aanya, 26", tags: "Art · Books · Slow Sundays", image: "/design/profile-aanya.jpg", position: "left-[3%] top-[3%] -rotate-[7deg] md:left-[5%]" },
  { name: "Rohan, 28", tags: "Music · Travel · Good coffee", image: "/design/profile-rohan.jpg", position: "left-[42%] top-[21%] rotate-[7deg] md:left-[56%]" },
];

const bubble = "absolute grid place-items-center rounded-full bg-v-card text-v-pink";

/** Desktop uses the single composed artwork; tablet and mobile use two tilted profile cards. */
export default function HeroVisual() {
  return (
    <>
      <div className="relative hidden aspect-[540/390] overflow-hidden rounded-[32px] lg:block">
        <Image src="/design/hero-light.jpg" alt="Two Vellora profiles: it starts with a connection" fill sizes="540px" className="object-cover [html[data-theme=dark]_&]:hidden" />
        <Image src="/design/hero-dark.jpg" alt="Two Vellora profiles: date with confidence" fill sizes="540px" className="hidden object-cover [html[data-theme=dark]_&]:block" />
      </div>

      <div className="relative mx-auto mt-5 aspect-[342/400] w-full max-w-[420px] md:aspect-[688/532] md:max-w-none lg:hidden">
        {profiles.map((p) => (
          <figure key={p.name} className={`absolute w-[51%] overflow-hidden rounded-[20px] border-2 border-v-pink bg-v-card shadow-[0_8px_32px_-8px_rgba(240,43,145,0.45)] md:w-[38.5%] ${p.position}`}>
            <div className="relative aspect-[258/268]">
              <Image src={p.image} alt="" fill sizes="(min-width: 768px) 265px, 50vw" className="object-cover" />
            </div>
            <figcaption className="px-3 pb-4 pt-3 md:px-5 md:pb-9 md:pt-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-v-ink md:text-lg">
                {p.name} <Check className="h-3.5 w-3.5" aria-hidden />
              </p>
              <p className="mt-1 truncate text-[9px] text-v-muted md:mt-2 md:text-xs">{p.tags}</p>
            </figcaption>
          </figure>
        ))}
        <span className={`${bubble} right-[4%] top-[5%] h-10 w-10 md:right-[27%]`} aria-hidden><Heart className="h-5 w-5" /></span>
        <span className={`${bubble} bottom-[16%] left-[1%] h-8 w-8`} aria-hidden><Heart className="h-4 w-4" /></span>
        <p className="absolute bottom-[3%] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-v-line bg-v-card px-4 py-2 text-[9px] font-medium text-v-ink md:bottom-[5%] md:left-[36%] md:text-[10px]">
          <Heart className="h-4 w-4 text-v-pink" aria-hidden /> A little chemistry. A lot of possibility.
        </p>
      </div>
    </>
  );
}
