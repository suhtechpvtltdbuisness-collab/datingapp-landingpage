import Image from "next/image";
import EmergencyNotice from "./EmergencyNotice";
import { ArrowLink, container, eyebrow } from "./ui";
import { brand } from "../theme";
import type { SiteHandbook } from "@/lib/siteContent";

export default function SafetyHandbookBanner({ handbook }: { handbook?: SiteHandbook }) {
  const title = handbook?.title || "Safety Handbook";
  const description = handbook?.description || "Practical guidance on meeting online, setting boundaries, and trusting your instincts.";
  const ctaText = handbook?.ctaText || "Read the Safety Handbook";
  const ctaHref = handbook?.ctaHref || "#community";

  return (
    <section id="handbook" aria-labelledby="handbook-title" className="scroll-mt-20">
      <div className={`${container} grid gap-6 py-10 lg:grid-cols-[minmax(0,1fr)_312px] lg:items-start`}>
        <div className="flex flex-col gap-6 rounded-3xl bg-v-soft p-6 md:min-h-64 md:flex-row md:items-center">
          <div className="relative h-[180px] w-full shrink-0 overflow-hidden rounded-2xl md:h-52 md:w-52 lg:w-56">
            <Image src="/design/handbook.jpg" alt="An open handbook surrounded by flowers" fill sizes="(min-width: 768px) 224px, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col">
            <p className={eyebrow}>Your guide to good connections</p>
            <h2 id="handbook-title" className="mt-4 font-serif text-[30px] font-medium capitalize leading-8 text-v-ink md:text-[32px] md:leading-[37px]">
              {!title.includes(brand.name) && <>The {brand.name}<br /></>}
              {title}
            </h2>
            <p className="my-4 text-xs leading-[19px] text-v-muted">{description}</p>
            <ArrowLink href={ctaHref} className="text-xs text-v-pink">{ctaText}</ArrowLink>
          </div>
        </div>
        <EmergencyNotice />
      </div>
    </section>
  );
}
