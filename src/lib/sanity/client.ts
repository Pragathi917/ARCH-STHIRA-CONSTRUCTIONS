import { createClient, type SanityClient } from "next-sanity";
import {
  hasSanityEnv,
  sanityApiVersion,
  sanityDataset,
  sanityProjectId,
} from "@/lib/sanity/env";

export const sanityClient: SanityClient | null = hasSanityEnv()
  ? createClient({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: sanityApiVersion,
      useCdn: false,
      perspective: "published",
    })
  : null;
