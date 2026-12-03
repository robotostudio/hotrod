import roboto from "@robotostudio/oxc-config/oxlint";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [roboto],
  options: { typeAware: true, reportUnusedDisableDirectives: "error" },
  // oxlint's `extends` does not carry ignorePatterns: repeat them. `src/generated/` is written by the build.
  ignorePatterns: [...roboto.ignorePatterns, "src/generated/**", ".astro/**"],
  // A repo override needs a written reason in its PR.
});
