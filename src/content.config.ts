import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

// Content lives in /content so TinaCMS and Astro read the same files.
export const collections = {
  pages: defineCollection({
    loader: glob({ pattern: "*.json", base: "./content/pages" }),
  }),
  settings: defineCollection({
    loader: glob({ pattern: "*.json", base: "./content/settings" }),
  }),
};
