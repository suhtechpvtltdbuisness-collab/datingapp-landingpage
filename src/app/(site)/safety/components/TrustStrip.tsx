import { Heart, ShieldCheck, Users } from "lucide-react";
import { container } from "./ui";

const items = [
  { Icon: ShieldCheck, label: "Safety First by Design" },
  { Icon: Heart, label: "Real Connections" },
  { Icon: Users, label: "A Kinder Dating Community" },
];

export default function TrustStrip() {
  return (
    <section id="discover" aria-label="Why Vellora" className="scroll-mt-24 bg-v-soft">
      <ul className={`${container} flex flex-col gap-4 py-6 md:min-h-[72px] md:flex-row md:items-center md:justify-between md:py-3 lg:grid lg:grid-cols-3 lg:gap-0`}>
        {items.map(({ Icon, label }) => (
          <li key={label} className="flex items-center gap-4 text-xs font-semibold text-v-ink">
            <Icon className="h-6 w-6 shrink-0 stroke-[1.5] text-v-pink" aria-hidden />
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
