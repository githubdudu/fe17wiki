import type { ImageMetadata } from "astro";

const itemImages = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/items/*.png",
  { eager: true },
);

export const getItemImage = (icon: string): ImageMetadata | undefined =>
  itemImages[`/src/assets/items/${icon}.png`]?.default;
