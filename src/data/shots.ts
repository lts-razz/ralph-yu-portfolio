export interface Shot {
  /** Path under /public. Spaces are encoded when rendered. */
  src: string;
  alt: string;
  caption: string;
  /** Show the whole image instead of cropping it to a thumbnail. */
  natural?: boolean;
  /** Show the whole image across the full width of its gallery. */
  lead?: boolean;
}

export const shotsIn =
  (dir: string) =>
  (file: string, caption: string, alt: string, fit: boolean | "lead" = false): Shot => ({
    src: `${dir}/${file}`,
    alt,
    caption,
    natural: fit !== false,
    lead: fit === "lead",
  });
