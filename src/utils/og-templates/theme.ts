/**
 * Colors mirror the CSS custom properties in src/styles/base.css so the
 * OG images stay in sync with the site's dark theme.
 */
export const COLORS = {
  fill: "#212737", // --color-fill
  base: "#EAEDF3", // --color-text-base
  accent: "#F4D35E", // --color-accent
  card: "#343F60", // --color-card
  border: "#AB4B08", // --color-border
  muted: "rgba(234, 237, 243, 0.65)",
  heading: "#5CC8FF", // the blue used for the homepage heading
};

export const FONT_STACK = "Comic Mono, IBM Plex Mono, monospace";

/** Shrink the title as it gets longer so it always fits the card. */
export function titleFontSize(title: string) {
  const { length } = title;
  if (length <= 28) return 88;
  if (length <= 45) return 76;
  if (length <= 70) return 62;
  return 52;
}
