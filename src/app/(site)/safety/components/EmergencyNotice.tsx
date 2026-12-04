import { TriangleAlert } from "lucide-react";
import { ArrowLink } from "./ui";

export default function EmergencyNotice() {
  return (
    <aside aria-labelledby="emergency-title" className="flex flex-col rounded-3xl border border-v-line bg-v-card p-6">
      <TriangleAlert className="h-6 w-6 stroke-[1.5] text-v-pink" aria-hidden />
      <h3 id="emergency-title" className="mt-4 font-serif text-xl font-medium leading-7 text-v-ink">In danger right now?</h3>
      <p className="my-4 text-xs leading-[19px] text-v-muted">
        Vellora cannot provide emergency response. Contact local emergency services first. When you&rsquo;re safe, report the person in the app.
      </p>
      <ArrowLink href="tel:112" className="text-xs text-v-pink">Call 112 · Emergency services</ArrowLink>
    </aside>
  );
}
