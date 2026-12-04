import CampaignCard from "./CampaignCard";
import { container, eyebrow, heading } from "./ui";
import { campaigns as defaultCampaigns, type Campaign } from "../data/campaigns";

export default function CampaignCarousel({ campaigns: propCampaigns }: { campaigns?: Campaign[] }) {
  const campaigns = propCampaigns && propCampaigns.length > 0 ? propCampaigns : defaultCampaigns;
  return (
    <section id="community" aria-labelledby="community-title" className="scroll-mt-20">
      <div className={`${container} pb-12 pt-10 lg:pb-16`}>
        <p className={eyebrow}>Good connections go beyond the app</p>
        <h2 id="community-title" className={`mt-6 ${heading}`}>Dating Safely in Real Life</h2>
        <p className="mt-5 text-sm leading-[22px] text-v-muted">Real conversations. Kinder communities. Confidence that comes with you.</p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {campaigns.map((c) => (
            <CampaignCard key={c.id} campaign={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
