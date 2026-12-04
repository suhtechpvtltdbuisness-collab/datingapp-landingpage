import Image from "next/image";
import { ArrowLink, eyebrow } from "./ui";
import type { Campaign } from "../data/campaigns";

/** The CMS still stores the old default illustrations; show the design photos in their place. Custom images win. */
const designPhotos: Record<string, string> = {
  "/illustrations/campaign-workshop.svg": "/design/campaign-first-date.jpg",
  "/illustrations/campaign-community.svg": "/design/campaign-kinder.jpg",
  "/illustrations/campaign-awareness.svg": "/design/campaign-real-talk.jpg",
};

export default function CampaignCard({ campaign }: { campaign: Campaign }) {
  const photo = designPhotos[campaign.image];
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-v-line bg-v-card transition hover:-translate-y-1 hover:border-v-pink md:min-h-[514px] lg:min-h-[474px]">
      <div className="relative aspect-[340/216] overflow-hidden md:aspect-auto md:h-[168px] lg:h-56">
        <Image
          src={photo ?? campaign.image}
          alt={photo ? "" : campaign.imageAlt}
          fill
          unoptimized={!photo}
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 pb-12">
        <p className={eyebrow}>{campaign.eyebrow}</p>
        <h3 className="mt-4 font-serif text-[22px] font-medium leading-7 text-v-ink lg:text-2xl">{campaign.title}</h3>
        <p className="my-4 text-xs leading-[19px] text-v-muted">{campaign.description}</p>
        <ArrowLink href={campaign.href ?? "#faq"}>{campaign.cta}</ArrowLink>
      </div>
    </article>
  );
}
