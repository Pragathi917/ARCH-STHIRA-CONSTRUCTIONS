export interface NavLink {
  label: string;
  href: string;
}

export interface TrustPoint {
  id: string;
  title: string;
  description: string;
}

export interface PhoneNumber {
  display: string;
  href: string;
}

export interface PostalAddressConfig {
  streetAddress?: string;
  addressLocality?: string;
  addressRegion?: string;
  postalCode?: string;
  addressCountry?: string;
}

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://archsthira.in";
const normalizedSiteUrl = rawSiteUrl.replace(/\/+$/, "").replace("://www.", "://");

export const siteConfig = {
  name: "Arch Sthira",
  nameUpper: "ARCH STHIRA",
  siteUrl: normalizedSiteUrl,
  sameAs: [] as string[],
  tagline: "Real Estate & Construction Built for Enduring Value.",
  positioning: "Land to Handover",
  description:
    "Boutique real estate, turnkey residential & commercial construction, interiors, and land advisory in Mysore & Mandya, Karnataka.",
  location: {
    city: "Mysore, Mandya",
    state: "Karnataka",
    country: "India",
    serviceAreas: [
      "Chamundi",
      "Jayalakshmipuram",
      "Hinkal / Ring Road",
      "Vijayanagar",
      "Gokulam",
      "Mandya",
    ],
  },
  contact: {
    phones: [
      { display: "+91 82772 35796", href: "tel:+918277235796" },
      { display: "+91 63611 41714", href: "tel:+916361141714" },
      { display: "+91 93535 28033", href: "tel:+919353528033" },
    ] satisfies PhoneNumber[],
    email: "archsthira@gmail.com",
    emailHref: "mailto:archsthira@gmail.com",
    hours: "Mon–Sat 9:30 AM–6:30 PM IST",
    /** Street address intentionally omitted until provided. */
    address: null as PostalAddressConfig | null,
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
      id: "transparent-documentation",
      title: "Transparent documentation",
      description:
        "Clear paperwork, feasibility and valuation before you commit.",
    },
    {
      id: "local-roots",
      title: "Local roots in Mysore & Mandya",
      description:
        "Serving Chamundi, Jayalakshmipuram, Ring Road, Vijayanagar, Gokulam & Mandya.",
    },
    {
      id: "land-to-handover",
      title: "Land to Handover turnkey",
      description: "Single-team delivery from land evaluation to key handover.",
    },
    {
      id: "hands-on-leadership",
      title: "Hands-on leadership",
      description:
        "Leadership stays directly involved, from land evaluation to key handover.",
    },
  ] satisfies TrustPoint[],
} as const;
