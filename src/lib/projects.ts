import { seedProjects } from "@/data/projects";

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
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  /** Categories are provisional pending client confirmation. */
  category: ProjectCategory;
  location: string;
  year?: string;
  summary: string;
  status?: string;
  featured: boolean;
  coverImage?: ProjectImage;
  gallery?: ProjectImage[];
}

/**
 * Returns all projects. Designed as an async data-access boundary so a CMS
 * can replace the seed data later without changing callers.
 */
export async function getProjects(): Promise<Project[]> {
  return seedProjects;
}

/**
 * Returns up to `n` featured projects.
 */
export async function getFeaturedProjects(n = 3): Promise<Project[]> {
  const all = await getProjects();
  return all.filter((project) => project.featured).slice(0, n);
}

/**
 * Returns the ordered list of project categories.
 */
export async function getProjectCategories(): Promise<readonly ProjectCategory[]> {
  return PROJECT_CATEGORIES;
}
