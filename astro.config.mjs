// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import react from "@astrojs/react";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()],
  },

  fonts: [
    {
      provider: fontProviders.google(),
      name: "Barlow",
      cssVariable: "--font-barlow",
      weights: [500, 700],
      styles: ["normal"]
    },
    {
      provider: fontProviders.local(),
      name: "方正兰亭黑",
      cssVariable: "--font-fzlthei",
      options: {
        variants: [
          {
            src: ["src/assets/fonts/方正兰亭纤黑_GBK.TTF"],
            weight: 100,
            display: "swap",
          },
          {
            src: ["src/assets/fonts/方正兰亭细黑_GBK_M.TTF"],
            weight: 300,
            display: "swap",
          },
          {
            src: ["src/assets/fonts/方正兰亭黑.ttf"],
            weight: 400,
            display: "swap",
          },
          {
            src: ["src/assets/fonts/方正兰亭中黑_GBK.TTF"],
            weight: 500,
            display: "swap",
          },
          {
            src: ["src/assets/fonts/方正兰亭粗黑_GBK.TTF"],
            weight: 700,
            display: "swap",
          },
          {
            src: ["src/assets/fonts/方正兰亭大黑_GBK.ttf"],
            weight: 800,
            display: "swap",
          },
          {
            src: ["src/assets/fonts/方正兰亭特黑_GBK.TTF"],
            weight: 900,
            display: "swap",
          },
        ],
      },
    },
  ],
});
