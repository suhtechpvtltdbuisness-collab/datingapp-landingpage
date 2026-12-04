const minorWords = new Set(["a", "an", "and", "at", "for", "in", "of", "on", "or", "the", "to", "with"]);

/** Design headings are Title Case with short joining words left lowercase; CMS copy arrives in sentence case. */
export const titleCase = (text: string) =>
  text
    .split(" ")
    .map((w, i) => (i > 0 && minorWords.has(w.toLowerCase()) ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
