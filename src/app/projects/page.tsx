import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected real estate, construction, and interior projects across Mysore.",
};

export default function ProjectsPage() {
  return (
    <main className="flex-1 pt-28 pb-16">
      <Container className="space-y-4">
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-forest">
          Projects
        </h1>
        <p className="text-charcoal-muted max-w-2xl">
          Explore our real estate, construction, and interior portfolio across
          Mysore.
        </p>
      </Container>
    </main>
  );
}
