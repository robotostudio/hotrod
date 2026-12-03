import roboto from "@robotostudio/oxc-config/oxfmt";
import { defineConfig } from "oxfmt";

export default defineConfig({
  ...roboto,
  sortTailwindcss: {
    ...roboto.sortTailwindcss,
    stylesheet: "./src/styles/global.css",
  },
  // Most of hotrod's code is in .astro files. Formatting them needs @astrojs/compiler-rs.
  // "html" mirrors Astro's default `compressHTML: true`. oxfmt's own default ("jsx") assumes the compiler drops
  // whitespace around inline text, so it moves `<a>Text</a>` onto 3 lines and the built HTML gains spaces.
  astro: { compressHTML: "html" },
  overrides: [
    {
      // A post's code sample is content: readers see it as written, so the formatter leaves code fences alone.
      files: ["src/content/**"],
      options: { embeddedLanguageFormatting: "off" },
    },
  ],
});
