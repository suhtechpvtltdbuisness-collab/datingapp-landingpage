"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import SiteLogo from "./SiteLogo";
import ThemeToggle from "./ThemeToggle";
import MobileMenu from "./MobileMenu";
import { Button, container, focusRing } from "./ui";
import { navLinks } from "../data/nav";
import { brand } from "../theme";
import { storeLinks } from "@/lib/company";

export default function SafetyNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-v-bg">
      <nav aria-label="Main" className={`${container} flex h-[72px] items-center justify-between gap-3 md:h-[90px] lg:h-[100px]`}>
        <a href="/#top" aria-label={`${brand.name} — back to top`} className={`rounded-full ${focusRing}`}>
          <SiteLogo />
        </a>

        <ul className="hidden items-center gap-4 lg:flex xl:gap-6">
          {navLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href} className={`whitespace-nowrap rounded text-xs font-medium text-v-ink transition-colors hover:text-v-pink ${focusRing}`}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 md:gap-6 lg:gap-4">
          <ThemeToggle />
          <a href="/admin" className={`hidden whitespace-nowrap rounded text-xs font-medium text-v-ink hover:text-v-pink lg:block ${focusRing}`}>
            Log In
          </a>
          <Button
            href={storeLinks.googlePlay ?? "/#download"}
            analytics={storeLinks.googlePlay ? { name: "app_download_click", params: { store: "google_play", placement: "nav" } } : undefined}
            arrow
            className="!hidden !px-[18px] !text-sm lg:!inline-flex"
          >
            Get the App
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid h-11 w-11 place-items-center rounded-full text-v-ink lg:hidden ${focusRing}`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      {open && <MobileMenu onClose={() => setOpen(false)} />}
    </header>
  );
}
