import { z } from "astro/zod";

import { blockSchemas } from "./registry";

// z.discriminatedUnion takes a non-empty tuple: take the first schema, spread the rest.
const [firstSchema, ...otherSchemas] = Object.values(blockSchemas);

if (!firstSchema) {
  throw new Error("src/blocks/registry.ts registers no block schemas.");
}

const blockSchema = z.discriminatedUnion("type", [
  firstSchema,
  ...otherSchemas,
]);

export function buildBlocksField(): z.ZodOptional<
  z.ZodArray<typeof blockSchema>
> {
  return z
    .array(blockSchema)
    .min(1, {
      message:
        "`blocks` is empty. Either remove the `blocks:` line, or add at least one block entry, e.g. `- type: hero`.",
    })
    .optional();
}
