/** Palette names and tokens shared by ColorSwatch and DistributionBar. */
export const paletteColors = {
  neutral: "var(--fd-color-muted-foreground)",
  purple: "var(--fd-color-category-purple-solid)",
  blue: "var(--fd-color-category-blue-solid)",
  cyan: "var(--fd-color-category-cyan-solid)",
  green: "var(--fd-color-category-green-solid)",
  yellow: "var(--fd-color-category-yellow-solid)",
  orange: "var(--fd-color-category-orange-solid)",
  red: "var(--fd-color-category-red-solid)",
  pink: "var(--fd-color-category-pink-solid)",
  lilac: "var(--fd-color-category-lilac-solid)",
  sage: "var(--fd-color-category-sage-solid)",
  peach: "var(--fd-color-category-peach-solid)",
  sky: "var(--fd-color-category-sky-solid)",
  rose: "var(--fd-color-category-rose-solid)",
  coral: "var(--fd-color-category-coral-solid)",
  lime: "var(--fd-color-category-lime-solid)",
  indigo: "var(--fd-color-category-indigo-solid)",
  magenta: "var(--fd-color-category-magenta-solid)",
} as const;

export type PaletteColor = keyof typeof paletteColors;
