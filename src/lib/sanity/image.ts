import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";
import { sanityDataset, sanityProjectId } from "@/lib/sanity/env";

const builder =
  sanityProjectId && sanityDataset
    ? createImageUrlBuilder({
        projectId: sanityProjectId,
        dataset: sanityDataset,
      })
    : null;

/**
 * Generates an auto-formatted Sanity CDN image URL with an explicit width.
 */
export function urlFor(source: SanityImageSource, width: number): string {
  if (!builder) return "";
  return builder.image(source).auto("format").width(width).fit("max").url();
}
