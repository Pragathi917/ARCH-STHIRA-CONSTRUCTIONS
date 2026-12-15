export const PROJECT_CATEGORIES = [
  "Real Estate",
  "Construction",
  "Interiors",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface ProjectItem {
  id: string;
  title: string;
  /** Categories are provisional pending client confirmation. */
  category: ProjectCategory;
  location: string;
  summary: string;
  /** Swap in a real image path when project photography is provided. */
  image?: string;
  isPlaceholder: true;
}

// Categories are provisional pending client confirmation.
export const projects: ProjectItem[] = [
  {
    id: "chamundi-crest-villas",
    title: "Chamundi Crest Villas",
    category: "Construction",
    location: "Chamundi, Mysore",
    summary:
      "Placeholder details: Residential villa development planned with clean architectural proportions and natural ventilation.",
    isPlaceholder: true,
  },
  {
    id: "kaveri-commercial-arcade",
    title: "Kaveri Commercial Arcade",
    category: "Real Estate",
    location: "Mysore",
    summary:
      "Placeholder details: Commercial retail and business arcade conceived for accessible street-front visibility.",
    isPlaceholder: true,
  },
  {
    id: "jayalakshmipuram-residence",
    title: "Jayalakshmipuram Residence",
    category: "Construction",
    location: "Jayalakshmipuram, Mysore",
    summary:
      "Placeholder details: Turnkey modern residence designed around quiet residential living and enduring materials.",
    isPlaceholder: true,
  },
  {
    id: "ring-road-commercial-hub",
    title: "Ring Road Commercial Hub",
    category: "Real Estate",
    location: "Hinkal / Ring Road, Mysore",
    summary:
      "Placeholder details: Commercial development positioned along the Ring Road corridor for office and retail use.",
    isPlaceholder: true,
  },
  {
    id: "vijayanagar-duplex",
    title: "Vijayanagar Duplex",
    category: "Construction",
    location: "Vijayanagar, Mysore",
    summary:
      "Placeholder details: Turnkey duplex home balancing compact plot efficiency with open living volumes.",
    isPlaceholder: true,
  },
  {
    id: "gokulam-studio",
    title: "Gokulam Studio",
    category: "Interiors",
    location: "Gokulam, Mysore",
    summary:
      "Placeholder details: Interior fit-out featuring custom woodwork, modular storage, and architectural lighting.",
    isPlaceholder: true,
  },
];
