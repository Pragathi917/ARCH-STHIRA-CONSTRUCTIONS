import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProcessTimeline } from "@/sections/process-experience/ProcessTimeline";
import { ProjectFilterGrid } from "@/sections/projects/ProjectFilterGrid";
import { getProjectCategories, getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Process & Experience",
  description:
    "How Arch Sthira delivers from Land to Handover, with residential, commercial, interior, and renovation experience across Mysore and Mandya.",
  alternates: {
    canonical: "/process-experience",
  },
  openGraph: {
    title: "Process & Experience | ARCH STHIRA",
    description:
      "How Arch Sthira delivers from Land to Handover, with residential, commercial, interior, and renovation experience across Mysore and Mandya.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Process & Experience | ARCH STHIRA",
    description:
      "How Arch Sthira delivers from Land to Handover, with residential, commercial, interior, and renovation experience across Mysore and Mandya.",
  },
};

export default async function ProcessExperiencePage() {
  const [projects, categories] = await Promise.all([
    getProjects(),
    getProjectCategories(),
  ]);

  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="How We Deliver"
        title="Process & Experience"
        description="A structured Land to Handover workflow paired with representative work across Mysore and Mandya."
      />

      <ProcessTimeline id="process" />

      <ProjectFilterGrid
        id="experience"
        projects={projects}
        categories={categories}
      />
    </main>
  );
}
