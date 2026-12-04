import { Button } from "./ui";
import { navLinks } from "../data/nav";
import { storeLinks } from "@/lib/company";

const extra = [
  { label: "Blog", href: "/blogs" },
  { label: "Support & FAQ", href: "/#faq" },
  { label: "Log In", href: "/admin" },
];

export default function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-y border-v-line bg-v-bg px-6 py-4 md:px-10 lg:hidden">
      <ul>
        {[...navLinks, ...extra].map((l) => (
          <li key={l.label}>
            <a href={l.href} onClick={onClose} className="block py-3 text-[15px] font-semibold text-v-ink hover:text-v-pink">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <div onClick={onClose}>
        <Button
          href={storeLinks.googlePlay ?? "/#download"}
          analytics={storeLinks.googlePlay ? { name: "app_download_click", params: { store: "google_play", placement: "nav" } } : undefined}
          arrow
          className="mt-3 w-full"
        >
          Get the App
        </Button>
      </div>
    </div>
  );
}
