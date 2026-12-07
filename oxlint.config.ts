import roboto from "@robotostudio/oxc-config/oxlint";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [roboto],
  options: { typeAware: true, reportUnusedDisableDirectives: "error" },
  // oxlint's `extends` does not carry ignorePatterns: repeat them. `src/generated/` is written by the build.
  ignorePatterns: [...roboto.ignorePatterns, "src/generated/**", ".astro/**"],
  // A repo override needs a written reason in its PR.
  overrides: [
    {
      // Astro compiles every .astro file to an ES module, so a frontmatter with no import or export is never a script.
      files: ["**/*.astro"],
      rules: { "import/unambiguous": "off" },
    },
    {
      // The block registry imports one schema and one component per block, by design: it grows with every block.
      files: ["src/blocks/registry.ts"],
      rules: { "import/max-dependencies": "off" },
    },
  ],
});
