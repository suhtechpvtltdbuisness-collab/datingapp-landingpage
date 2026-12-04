import { Button, eyebrow } from "./ui";
import { savingsPercent, CURRENCY, type Plan } from "../data/plans";
import { storeLinks } from "@/lib/company";

const price = new Intl.NumberFormat("en-IN", { style: "currency", currency: CURRENCY, minimumFractionDigits: 2 });

export default function PlanCard({ plan, best, allPlans }: { plan: Plan; best: boolean; allPlans: Plan[] }) {
  const saving = savingsPercent(plan, allPlans);
  const tag = plan.badge ?? plan.note ?? (saving > 0 ? `Save ${saving}%` : plan.label);

  return (
    <article className={`flex flex-col rounded-3xl p-4 pt-[22px] md:min-h-[340px] ${best ? "border-2 border-v-pink bg-v-card" : "border border-v-line bg-v-bg"}`}>
      <p className={`${eyebrow} !text-[9px]`}>{tag}</p>
      <h3 className="mt-5 font-serif text-2xl font-medium leading-8 text-v-ink">{plan.label}</h3>
      <p className="mt-6 font-serif text-[30px] font-medium lining-nums leading-10 text-v-ink">{price.format(plan.pricePerWeek)}</p>
      <p className="text-[11px] leading-4 text-v-muted">per week · INR</p>
      <p className="mt-6 text-[11px] leading-4 text-v-muted">{best ? "More time for something real." : "Find your kind of connection."}</p>
      <Button
        href={storeLinks.googlePlay ?? "#download"}
        analytics={{ name: "premium_click", params: { placement: "plans_section", plan: plan.label } }}
        className={`mb-6 mt-4 !h-12 !px-3 ${best ? "" : "!bg-v-soft !text-v-ink"}`}
      >
        {best ? "Get" : "Choose"} {plan.label}
      </Button>
    </article>
  );
}
