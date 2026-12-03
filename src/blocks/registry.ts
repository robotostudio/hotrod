import CardGridComponent from "./card-grid/index.astro";
import { cardGridSchema } from "./card-grid/schema";
import CtaBannerComponent from "./cta-banner/index.astro";
import { ctaBannerSchema } from "./cta-banner/schema";
import FeatureStripComponent from "./feature-strip/index.astro";
import { featureStripSchema } from "./feature-strip/schema";
import FiguresComponent from "./figures/index.astro";
import { figuresSchema } from "./figures/schema";
import HeroComponent from "./hero/index.astro";
import { heroSchema } from "./hero/schema";
import ImageFeatureComponent from "./image-feature/index.astro";
import { imageFeatureSchema } from "./image-feature/schema";
import PricingComponent from "./pricing/index.astro";
import { pricingSchema } from "./pricing/schema";
import VideoFeatureComponent from "./video-feature/index.astro";
import { videoFeatureSchema } from "./video-feature/schema";

export const blockSchemas = {
  hero: heroSchema,
  figures: figuresSchema,
  "card-grid": cardGridSchema,
  "feature-strip": featureStripSchema,
  pricing: pricingSchema,
  "cta-banner": ctaBannerSchema,
  "image-feature": imageFeatureSchema,
  "video-feature": videoFeatureSchema,
} as const;

export const blockComponents = {
  hero: HeroComponent,
  figures: FiguresComponent,
  "card-grid": CardGridComponent,
  "feature-strip": FeatureStripComponent,
  pricing: PricingComponent,
  "cta-banner": CtaBannerComponent,
  "image-feature": ImageFeatureComponent,
  "video-feature": VideoFeatureComponent,
  // oxlint-disable-next-line roboto/no-unsafe-dictionary-type -- config false positive: `satisfies` only checks every block has a component; blockComponents keeps its own type. tsgolint types .astro imports as errors, so a component type here fails no-unsafe-assignment.
} satisfies Record<keyof typeof blockSchemas, unknown>;

export type BlockType = keyof typeof blockSchemas;
