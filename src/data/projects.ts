import type { Project } from "@/lib/projects";

// Categories are provisional pending client confirmation.
export const seedProjects: Project[] = [
  {
    id: "chamundi-crest-villas",
    slug: "chamundi-crest-villas",
    title: "Chamundi Crest Villas",
    category: "Residential",
    location: "Chamundi, Mysore",
    summary:
      "Placeholder details: Residential villa development planned with clean architectural proportions and natural ventilation.",
    status: "Placeholder",
    featured: true,
  },
  {
    id: "kaveri-commercial-arcade",
    slug: "kaveri-commercial-arcade",
    title: "Kaveri Commercial Arcade",
    category: "Commercial",
    location: "Mysore",
    summary:
      "Placeholder details: Commercial retail and business arcade conceived for accessible street-front visibility.",
    status: "Placeholder",
    featured: true,
  },
  {
    id: "gokulam-studio",
    slug: "gokulam-studio",
    title: "Gokulam Studio",
    category: "Interiors",
    location: "Gokulam, Mysore",
    summary:
      "Placeholder details: Interior fit-out featuring custom woodwork, modular storage, and architectural lighting.",
    status: "Placeholder",
    featured: true,
  },
  {
    id: "jayalakshmipuram-residence",
    slug: "jayalakshmipuram-residence",
    title: "Jayalakshmipuram Residence",
    category: "Residential",
    location: "Jayalakshmipuram, Mysore",
    summary:
      "Placeholder details: Turnkey modern residence designed around quiet residential living and enduring materials.",
    status: "Placeholder",
    featured: false,
  },
  {
    id: "ring-road-commercial-hub",
    slug: "ring-road-commercial-hub",
    title: "Ring Road Commercial Hub",
    category: "Commercial",
    location: "Hinkal / Ring Road, Mysore",
    summary:
      "Placeholder details: Commercial development positioned along the Ring Road corridor for office and retail use.",
    status: "Placeholder",
    featured: false,
  },
  {
    id: "vijayanagar-duplex",
    slug: "vijayanagar-duplex",
    title: "Vijayanagar Duplex",
    category: "Renovation",
    location: "Vijayanagar, Mysore",
    summary:
      "Placeholder details: Structural remodeling and extension balancing plot efficiency with open living volumes.",
    status: "Placeholder",
    featured: false,
  },
  ...Array.from({ length: 6 }, (_, idx) => ({
    id: `temp-seed-${idx + 7}`,
    slug: `temp-seed-${idx + 7}`,
    title: `Placeholder Project ${idx + 7}`,
    category: (["Residential", "Commercial", "Interiors", "Renovation"] as const)[idx % 4],
    location: "Mysore",
    summary: "Placeholder details: Temporary seed item for 12-project pagination verification.",
    status: "Placeholder",
    featured: false,
  })),
];
