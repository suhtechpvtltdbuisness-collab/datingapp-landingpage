import { Camera, IdCard, ShieldAlert, Ban, Share2, Phone, MessageSquareText, EyeOff, type LucideIcon } from "lucide-react";
import { ArrowLink } from "./ui";
import type { Feature, FeatureIcon } from "../data/features";

const icons: Record<FeatureIcon, LucideIcon> = {
  camera: Camera,
  idCard: IdCard,
  sparkles: ShieldAlert,
  shieldBan: Ban,
  share: Share2,
  video: Phone,
  messageCheck: MessageSquareText,
  eyeOff: EyeOff,
};

export default function SafetyFeatureCard({ feature }: { feature: Feature }) {
  const Icon = icons[feature.icon] ?? ShieldAlert;
  return (
    <article className="flex flex-col rounded-3xl border border-v-line bg-v-card p-6 transition hover:-translate-y-1 hover:border-v-pink md:min-h-[248px]">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-v-soft text-v-pink">
        <Icon className="h-[22px] w-[22px] stroke-[1.6]" aria-hidden />
      </span>
      <h3 className="mt-[18px] text-[15px] font-semibold capitalize leading-5 text-v-ink">{feature.title}</h3>
      <p className="mb-4 mt-4 text-xs leading-[19px] text-v-muted">{feature.description}</p>
      <ArrowLink href={feature.href}>
        Learn more <span className="sr-only">about {feature.title}</span>
      </ArrowLink>
    </article>
  );
}
