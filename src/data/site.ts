export interface NavLink {
  label: string;
  href: string;
}

export interface TrustPoint {
  id: string;
  title: string;
  description: string;
}

export const siteConfig = {
  name: "Arch Sthira",
  nameUpper: "ARCH STHIRA",
  /** TODO: Replace placeholder URL once the production domain is purchased. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://archsthira.example.com",
  tagline: "Real Estate & Construction Built for Enduring Value.",
  positioning: "Land to Handover",
  description:
    "Boutique real estate, turnkey residential & commercial construction, interiors, and land advisory in Mysore, Karnataka.",
  location: {
    city: "Mysore",
    state: "Karnataka",
    country: "India",
    serviceAreas: [
      "Chamundi",
      "Jayalakshmipuram",
      "Hinkal / Ring Road",
      "Vijayanagar",
      "Gokulam",
    ],
  },
  contact: {
    phoneDisplay: "+91 9180472316",
    phoneHref: "tel:+919180472316",
    email: "Adithyalsgowda@gmail.com",
    emailHref: "mailto:Adithyalsgowda@gmail.com",
    hours: "Mon–Sat 9:30 AM–6:30 PM IST",
    /** Street address intentionally omitted until provided. */
    address: null as string | null,
  },
  copyrightYear: 2026,
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Process & Experience", href: "/process-experience" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],
  /** Replace with verified client statistics when provided. */
  trustPoints: [
    {
      id: "boutique-rooted",
      title: "Boutique and locally rooted",
      description: "Focused boutique practice rooted in Mysore's neighbourhoods.",
    },
    {
      id: "local-roots",
      title: "Local roots in Mysore",
      description: "Serving Chamundi, Jayalakshmipuram, Ring Road, Vijayanagar & Gokulam.",
    },
    {
      id: "land-to-handover",
      title: "Land to Handover turnkey",
      description: "Single-team delivery from land evaluation to key handover.",
    },
    {
      id: "hands-on-leadership",
      title: "Hands-on leadership",
      description: "Leadership stays directly involved, from land evaluation to key handover.",
    },
  ] satisfies TrustPoint[],
} as const;
