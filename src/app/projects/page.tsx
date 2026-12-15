import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectFilterGrid } from "@/sections/projects/ProjectFilterGrid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected real estate, construction, and interior projects across Mysore — Chamundi, Jayalakshmipuram, Ring Road, Vijayanagar, and Gokulam.",
};

export default function ProjectsPage() {
  return (
    <main className="flex-1">
      <PageHeader
        eyebrow="Portfolio"
        title="Selected Projects"
        description="A representative overview of residential, commercial, and interior work across Mysore. Project photography and full specifications are pending client confirmation."
      />

      <ProjectFilterGrid />
    </main>
  );
}
