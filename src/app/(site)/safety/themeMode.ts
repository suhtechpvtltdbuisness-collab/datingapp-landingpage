export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "vellora-theme";

/** Runs before first paint so the stored (or system) theme never flashes. */
export const themeInitScript = `(function(){var t;try{t=localStorage.getItem("${STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

export function applyTheme(mode: ThemeMode) {
  document.documentElement.dataset.theme = mode;
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // Storage can be blocked; the theme still applies for this visit.
  }
}
