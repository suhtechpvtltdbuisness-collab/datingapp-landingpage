import { Check } from "lucide-react";
import { titleCase } from "../titleCase";
import PlanCard from "./PlanCard";
import { container, eyebrow as eyebrowStyle, heading } from "./ui";
import { plans as fallbackPlans, perks as fallbackPerks, defaultPlanId, type Plan } from "../data/plans";
import { brand } from "../theme";
import type { SitePlansHeader } from "@/lib/siteContent";

interface Props {
  plansHeader?: SitePlansHeader;
  plans?: Plan[];
}

export default function PlansSection({ plansHeader, plans: initialPlans }: Props) {
  const list = initialPlans && initialPlans.length > 0 ? initialPlans : fallbackPlans;
  // Shortest (highest weekly price) first, best value last, as designed.
  const plans = [...list].sort((a, b) => b.pricePerWeek - a.pricePerWeek);
  const best = plans.find((p) => p.badge?.toLowerCase().includes("best") || p.id === defaultPlanId) ?? plans.at(-1);
  const perks = plansHeader?.perks?.length ? plansHeader.perks : fallbackPerks;

  return (
    <section id="plans" aria-labelledby="plans-title" className="scroll-mt-20 bg-v-soft">
      <div className={`${container} py-14 lg:pb-[72px] lg:pt-16`}>
        <p className={eyebrowStyle}>{plansHeader?.eyebrow || `${brand.name} Premium`}</p>
        <h2 id="plans-title" className={`mt-5 ${heading}`}>{titleCase(plansHeader?.title || "Want a little extra?")}</h2>
        <p className="mt-4 text-sm leading-[22px] text-v-muted">
          {plansHeader?.subtitle || "A little more possibility. The same commitment to your safety."}
        </p>

        <div className="mt-8 grid gap-8 lg:mt-5 lg:grid-cols-[312px_minmax(0,1fr)]">
          <div className="lg:pt-0">
            <ul>
              {perks.map((perk) => (
                <li key={perk.title} className="flex h-[38px] items-center gap-2.5 text-xs font-medium capitalize text-v-ink" title={perk.description}>
                  <Check className="h-3 w-3 shrink-0 stroke-[3] text-v-pink" aria-hidden />
                  {perk.title}
                </li>
              ))}
            </ul>
            <div className="mt-2 rounded-2xl bg-v-card p-4">
              <p className="text-xs font-bold text-v-pink">{plansHeader?.safetyNoteTitle || "Safety is never a paid feature."}</p>
              <p className="mt-3 text-[11px] leading-[17px] text-v-muted">
                {plansHeader?.safetyNoteDesc || "Verification, blocking, reporting and image blur are free on every account."}
              </p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {plans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} best={plan.id === best?.id} allPlans={list} />
            ))}
          </div>
        </div>

        <p className="mt-8 text-[11px] leading-[17px] text-v-muted">
          Subscribe inside the {brand.name} app. Prices in INR, shown per week. Recurring billing; cancel anytime.{" "}
          <a href="/terms" className="hover:text-v-pink hover:underline">Terms of Service</a> and{" "}
          <a href="/privacy" className="hover:text-v-pink hover:underline">Privacy Policy</a> apply.
        </p>
      </div>
    </section>
  );
}
