import SafetyFeatureCard from "./SafetyFeatureCard";
import { container, eyebrow, heading } from "./ui";
import { features as defaultFeatures, type Feature } from "../data/features";

export default function SafetyFeatureGrid({ features = defaultFeatures }: { features?: Feature[] }) {
  const list = features && features.length > 0 ? features : defaultFeatures;
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-20">
      <div className={`${container} pb-10 pt-12 md:pt-14 lg:pb-[46px] lg:pt-16`}>
        <p className={eyebrow}>Built in. Not bolted on.</p>
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <h2 id="features-title" className={heading}>Safety Tools in Every Swipe</h2>
          <p className="text-[13px] leading-5 text-v-muted lg:w-[360px] lg:pb-1">
            Everything you need to date with confidence.<br />Every safety tool stays free. No upgrade needed.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-[34px] lg:grid-cols-4">
          {list.map((f) => (
            <SafetyFeatureCard key={f.id} feature={f} />
          ))}
        </div>
      </div>
    </section>
  );
}
