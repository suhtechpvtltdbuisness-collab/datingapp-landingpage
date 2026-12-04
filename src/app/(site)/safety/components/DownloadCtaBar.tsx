import { ArrowUpRight } from "lucide-react";
import TrackedLink from "./TrackedLink";
import { container, focusRing } from "./ui";
import { storeLinks } from "@/lib/company";

export default function DownloadCtaBar({ playUrl = storeLinks.googlePlay }: { playUrl?: string | null }) {
  return (
    <div id="download" className="scroll-mt-24">
      <div className={`${container} pb-12 pt-10`}>
        <div className="flex flex-col gap-8 rounded-[32px] bg-[image:var(--v-cta)] p-6 text-v-on-pink md:p-12 lg:min-h-[178px] lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-serif text-[32px] font-medium leading-[37px] lg:text-[40px] lg:leading-[48px]">Ready to Meet Someone Meaningful?</h2>
            <p className="mt-3 text-[13px] leading-5">Join Vellora today and experience a safer, kinder, more genuine way to date.</p>
          </div>
          <TrackedLink
            href={playUrl || "#top"}
            analytics={playUrl ? { name: "app_download_click", params: { store: "google_play", placement: "download_bar" } } : undefined}
            {...(playUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`inline-flex h-[52px] shrink-0 items-center justify-center gap-2.5 rounded-full bg-v-card px-[37px] text-[15px] font-semibold text-v-pink transition hover:brightness-110 ${focusRing}`}
          >
            Get Started Free <ArrowUpRight className="h-4 w-4" aria-hidden />
          </TrackedLink>
        </div>
      </div>
    </div>
  );
}
