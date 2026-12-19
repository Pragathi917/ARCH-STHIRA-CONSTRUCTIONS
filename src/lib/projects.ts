import { seedProjects } from "@/data/projects";
import { sanityClient } from "@/lib/sanity/client";
import { hasSanityEnv } from "@/lib/sanity/env";
import { urlFor } from "@/lib/sanity/image";
import { PROJECTS_QUERY } from "@/lib/sanity/queries";

/**
 * Project categories follow the core services.
 * Provisional pending client confirmation.
 */
export const PROJECT_CATEGORIES = [
  "Residential",
  "Commercial",
  "Interiors",
  "Renovation",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
  caption?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  /** Categories are provisional pending client confirmation. */
  category: ProjectCategory;
  location: string;
  year?: number | string;
  summary: string;
  status?: string;
  featured: boolean;
  displayOrder?: number;
  coverImage?: ProjectImage;
  gallery?: ProjectImage[];
}

interface SanityImageAsset {
  _id?: string;
  url?: string;
  metadata?: {
    dimensions?: {
      width?: number;
      height?: number;
    };
    lqip?: string;
  };
}

interface SanityProjectImageField {
  asset?: SanityImageAsset | null;
  hotspot?: unknown;
  crop?: unknown;
  alt?: string | null;
  caption?: string | null;
}

interface SanityProjectDoc {
  id: string;
  slug?: string | null;
  title?: string | null;
  category?: string | null;
  location?: string | null;
  year?: number | null;
  status?: string | null;
  summary?: string | null;
  featured?: boolean | null;
  displayOrder?: number | null;
  coverImage?: SanityProjectImageField | null;
  gallery?: SanityProjectImageField[] | null;
}

function isValidCategory(value: unknown): value is ProjectCategory {
  return (
    typeof value === "string" &&
    (PROJECT_CATEGORIES as readonly string[]).includes(value)
  );
}

function mapSanityImage(
  field: SanityProjectImageField | null | undefined,
  width: number,
  fallbackAlt: string
): ProjectImage | undefined {
  if (!field?.asset?._id) return undefined;
  const src = urlFor(field as Parameters<typeof urlFor>[0], width);
  if (!src) return undefined;

  const dims = field.asset.metadata?.dimensions;
  return {
    src,
    alt: field.alt?.trim() || fallbackAlt,
    width: dims?.width ?? width,
    height: dims?.height ?? Math.round(width * 0.625),
    blurDataURL: field.asset.metadata?.lqip ?? undefined,
    caption: field.caption ?? undefined,
  };
}

function mapSanityDocToProject(doc: SanityProjectDoc): Project {
  const title = doc.title?.trim() || "Untitled Project";
  const category: ProjectCategory = isValidCategory(doc.category)
    ? doc.category
    : "Residential";

  const gallery = (doc.gallery ?? [])
    .map((item) => mapSanityImage(item, 1600, title))
    .filter((img): img is ProjectImage => Boolean(img));

  return {
    id: doc.id,
    slug: doc.slug?.trim() || doc.id,
    title,
    category,
    location: doc.location?.trim() || "Mysore",
    year: doc.year ?? undefined,
    summary: doc.summary?.trim() || "",
    status: doc.status ?? undefined,
    featured: Boolean(doc.featured),
    displayOrder: doc.displayOrder ?? undefined,
    coverImage: mapSanityImage(doc.coverImage, 1200, title),
    gallery: gallery.length > 0 ? gallery : undefined,
  };
}

function isProductionEnv(): boolean {
  return process.env.NODE_ENV === "production";
}

function shouldUseSeedDataInDev(): boolean {
  if (isProductionEnv()) return false;
  return process.env.USE_SEED_PROJECTS === "true" || !hasSanityEnv();
}

/**
 * Returns all projects from Sanity.
 * - In development: uses local seed data when USE_SEED_PROJECTS=true, env vars
 *   are missing, or Sanity fetch fails.
 * - In production: ignores USE_SEED_PROJECTS, requires Sanity env vars, and
 *   re-throws fetch errors so Next.js keeps serving the last good ISR page or
 *   fails the initial build loudly instead of publishing placeholders.
 */
export async function getProjects(): Promise<Project[]> {
  if (shouldUseSeedDataInDev()) {
    return seedProjects;
  }

  if (!hasSanityEnv() || !sanityClient) {
    throw new Error(
      "Sanity environment variables (NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET) are required in production."
    );
  }

  try {
    const docs = await sanityClient.fetch<SanityProjectDoc[]>(
      PROJECTS_QUERY,
      {},
      {
        next: {
          revalidate: 60,
          tags: ["project"],
        },
      }
    );

    if (!Array.isArray(docs) || docs.length === 0) {
      return [];
    }

    return docs.map(mapSanityDocToProject);
  } catch (error) {
    console.error("Failed to fetch projects from Sanity:", error);
    if (isProductionEnv()) {
      throw error;
    }
    return seedProjects;
  }
}

/**
 * Returns up to `n` featured projects.
 */
export async function getFeaturedProjects(n = 3): Promise<Project[]> {
  const all = await getProjects();
  return all.filter((project) => project.featured).slice(0, n);
}

/**
 * Returns only categories that have at least one project, in canonical order.
 */
export async function getProjectCategories(): Promise<readonly ProjectCategory[]> {
  const all = await getProjects();
  const present = new Set<ProjectCategory>(all.map((p) => p.category));
  return PROJECT_CATEGORIES.filter((cat) => present.has(cat));
}
