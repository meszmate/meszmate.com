export type IconName =
  | "github"
  | "x"
  | "instagram"
  | "mail"
  | "arrow"
  | "arrowUpRight"
  | "star"
  | "sun"
  | "moon";

/** Icons drawn with strokes rather than fills. */
export const STROKED_ICONS = new Set<IconName>([
  "instagram",
  "mail",
  "arrow",
  "arrowUpRight",
  "sun",
]);
