import type { ImageMetadata } from "astro";

const itemImages = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/**/*.{webp,png}",
  { eager: true },
);

export const getItemImage = (url: string): ImageMetadata | undefined =>
  itemImages[url]?.default ??
  itemImages[`${url}.png`]?.default ??
  itemImages[`${url}.webp`]?.default;
