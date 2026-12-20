export interface ServiceItem {
  id: string;
  title: string;
  shortSummary: string;
  summary: string;
  deliverables: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const services: ServiceItem[] = [
  {
    id: "residential",
    title: "Residential Construction",
    shortSummary:
      "Custom villas, duplexes, and modern homes built in Mysore & Mandya.",
    summary:
      "End-to-end residential building tailored for homeowners and plot owners in Mysore and Mandya.",
    deliverables: [
      "Custom villas",
      "Housing projects",
      "Turnkey duplexes",
      "Modern homes",
    ],
  },
  {
    id: "commercial",
    title: "Commercial Construction",
    shortSummary:
      "Retail arcades and office spaces built for businesses and investors.",
    summary:
      "Functional, enduring commercial spaces built for investors and growing businesses.",
    deliverables: [
      "Retail arcades",
      "Office towers",
      "Commercial development",
      "Steel structure construction",
    ],
  },
  {
    id: "interiors",
    title: "Interiors",
    shortSummary:
      "Residential and workplace interiors designed and built under one roof.",
    summary:
      "Cohesive residential and workplace interiors designed and executed under one roof.",
    deliverables: [
      "Residential and office fit-outs",
      "Modular kitchens and wardrobes",
      "Custom woodwork",
      "3D layouts",
      "Architectural lighting",
    ],
  },
  {
    id: "renovation",
    title: "Renovation & Civil Contracting",
    shortSummary:
      "Building extensions, remodeling, and reliable civil contracting.",
    summary:
      "Thoughtful upgrades, structural extensions, and reliable civil execution for existing properties.",
    deliverables: [
      "Building extensions",
      "Structural and space remodeling",
      "Civil contracting",
    ],
  },
  {
    id: "real-estate",
    title: "Real Estate & Land Advisory",
    shortSummary:
      "Site feasibility, documentation, and valuation guidance in Mysore & Mandya.",
    summary:
      "Clear, grounded guidance before you acquire, develop, or value land in Mysore and Mandya.",
    deliverables: [
      "Site and project feasibility",
      "Property documentation support",
      "Valuation guidance",
    ],
  },
  {
    id: "compound",
    title: "Precast Compound Construction",
    shortSummary:
      "Precast compound boundaries, farmhouses, brick compound walls, and pillars.",
    summary:
      "Precast compound boundary, precast compound farmhouse, and precast materials, brick compound walls and pillars.",
    deliverables: [
      "Precast compound boundary",
      "Precast compound farmhouse",
      "Precast materials, brick compound walls and pillars",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Land Evaluation",
    description:
      "Site assessment, feasibility review, and documentation checks before committing to a build.",
  },
  {
    step: "02",
    title: "Design & Approvals",
    description:
      "Architectural planning, 3D layouts, and coordination for required local approvals.",
  },
  {
    step: "03",
    title: "Construction",
    description:
      "Civil execution, structural work, and regular on-site oversight from foundation to finish.",
  },
  {
    step: "04",
    title: "Interiors",
    description:
      "Modular kitchens, wardrobes, custom woodwork, and architectural lighting fit-outs.",
  },
  {
    step: "05",
    title: "Handover",
    description:
      "Final walkthrough, quality checks, and turnkey key handover ready for occupancy.",
  },
];
