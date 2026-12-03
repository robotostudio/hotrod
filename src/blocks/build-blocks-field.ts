import { z } from "astro/zod";

import { blockSchemas } from "./registry";

// z.discriminatedUnion takes a non-empty tuple: name one schema, spread the rest.
const { hero, ...otherSchemas } = blockSchemas;

const blockSchema = z.discriminatedUnion("type", [
  hero,
  ...Object.values(otherSchemas),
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
