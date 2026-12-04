"use client";
import { useEffect, useState } from "react";
import { applyTheme, type ThemeMode } from "../themeMode";
import { focusRing } from "./ui";

const options: { mode: ThemeMode; label: string; active: string }[] = [
  { mode: "light", label: "☀︎ Light", active: "[html:not([data-theme=dark])_&]:bg-[var(--v-selected)] [html:not([data-theme=dark])_&]:text-[var(--v-on-selected)]" },
  { mode: "dark", label: "☾ Dark", active: "[html[data-theme=dark]_&]:bg-[var(--v-selected)] [html[data-theme=dark]_&]:text-[var(--v-on-selected)]" },
];

export default function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>();
  useEffect(() => setMode(document.documentElement.dataset.theme === "dark" ? "dark" : "light"), []);

  return (
    <div role="group" aria-label="Colour theme" className="flex h-10 shrink-0 items-center rounded-full bg-v-soft p-1 lg:h-[42px]">
      {options.map((o) => (
        <button
          key={o.mode}
          type="button"
          aria-pressed={mode === o.mode}
          onClick={() => {
            applyTheme(o.mode);
            setMode(o.mode);
          }}
          className={`h-8 whitespace-nowrap rounded-full px-2.5 text-[11px] font-medium text-v-ink transition-colors lg:h-[34px] lg:px-4 ${focusRing} ${o.active}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
