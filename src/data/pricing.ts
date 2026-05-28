export type WebsitePlan = {
  name: string;
  /** Strikethrough “list” price shown before the sale price */
  priceWas?: string;
  /** Current (sale) price */
  price: string;
  /** Who this package is best for (shown under the title) */
  bestFor: string;
  /** Short intro (grey body) above the feature list */
  description: string;
  items: string[];
  featured?: boolean;
  badge?: string;
};

export type CarePlan = {
  name: string;
  /** Strikethrough amount before sale, e.g. "$120" */
  priceAmountWas?: string;
  /** Large amount only, e.g. "$75" */
  priceAmount: string;
  /** e.g. "/month" */
  pricePeriod: string;
  /** Short grey line under the title */
  tagline: string;
  /** Intro paragraph above the feature list */
  description: string;
  items: string[];
  featured?: boolean;
  badge?: string;
};

export const websitePlans: WebsitePlan[] = [
  {
    name: "Seedling",
    priceWas: "$1,500",
    price: "$999",
    bestFor: "Best for simple one-page websites.",
    description:
      "Establish credibility fast with one focused page—services, contact, hours, and location in one place.",
    items: [
      "One landing-style page",
      "Mobile-friendly layout built for speed",
      "Contact form & inquiry setup",
      "Basic on-page SEO setup",
    ],
  },
  {
    name: "Evergreen",
    priceWas: "$2,500",
    price: "$1,799",
    bestFor: "Best for established businesses that need a polished multi-page site.",
    description:
      "A fuller site with room for trust-building content—ideal when customers compare you before they call.",
    items: [
      "Up to 5 pages (Home, About, Services, Contact, +1)",
      "Tailored layout for credibility & leads",
      "SEO basics across all included pages",
      "Launch support & contact form setup",
    ],
    featured: true,
    badge: "Most popular",
  },
  {
    name: "Canopy",
    priceWas: "$3,400",
    price: "$2,499",
    bestFor: "Best for businesses with multiple services, galleries, FAQs, or location pages.",
    description:
      "More room for offerings, galleries, and FAQs—without turning your site into a complex app.",
    items: [
      "Up to 7 pages for services, FAQs, gallery, or locations",
      "Structured navigation for multiple offerings",
      "Analytics setup included",
      "Launch support & SEO across the site",
    ],
  },
];

export const carePlans: CarePlan[] = [
  {
    name: "Sprout Care",
    priceAmountWas: "$120",
    priceAmount: "$75",
    pricePeriod: "/month",
    tagline: "Essential upkeep",
    description:
      "Keep your site healthy with small updates, security patches, and a quick monthly check-in—about 30 minutes of hands-on help.",
    items: [
      "Small text & image updates",
      "Monthly maintenance & security updates",
      "Uptime monitoring",
      "Monthly site health check",
      "Email support (48hr response)",
    ],
  },
  {
    name: "Growth Care",
    priceAmountWas: "$199",
    priceAmount: "$125",
    pricePeriod: "/month",
    tagline: "Hands-on growth support",
    description:
      "More monthly help for content, SEO ideas, and priority support when you want your site working harder for leads.",
    items: [
      "Everything in Sprout Care",
      "More content updates each month",
      "SEO & content recommendations",
      "Priority support (24hr response)",
      "Monthly analytics snapshot",
    ],
    featured: true,
    badge: "Recommended",
  },
];

/** Contact form — “Interested in” dropdown (matches site packages & care plans). */
export const contactInterestedOptions = [
  "Seedling – From $999",
  "Evergreen – From $1,799",
  "Canopy – From $2,499",
  "Sprout Care – $75/mo",
  "Growth Care – $125/mo",
  "Not Sure",
] as const;

/** Cell: true = check, false = —, string = show text */
export type CompareCell = boolean | string;

export type BuildComparisonRow = {
  feature: string;
  seedling: CompareCell;
  evergreen: CompareCell;
  canopy: CompareCell;
};

export const buildComparisonRows: BuildComparisonRow[] = [
  {
    feature: "Custom responsive layout",
    seedling: true,
    evergreen: true,
    canopy: true,
  },
  {
    feature: "Mobile-friendly design",
    seedling: true,
    evergreen: true,
    canopy: true,
  },
  {
    feature: "Contact form",
    seedling: true,
    evergreen: true,
    canopy: true,
  },
  {
    feature: "Basic on-page SEO setup",
    seedling: true,
    evergreen: true,
    canopy: true,
  },
  {
    feature: "Pages included",
    seedling: "1 landing page",
    evergreen: "Up to 5",
    canopy: "Up to 7",
  },
  {
    feature: "Component-based studio layout",
    seedling: true,
    evergreen: true,
    canopy: true,
  },
  {
    feature: "Launch & form setup support",
    seedling: true,
    evergreen: true,
    canopy: true,
  },
  {
    feature: "Revision rounds after first review",
    seedling: "1",
    evergreen: "2",
    canopy: "2",
  },
  {
    feature: "Basic analytics setup",
    seedling: false,
    evergreen: false,
    canopy: true,
  },
  {
    feature: "Static marketing site (no storefront / logins)",
    seedling: true,
    evergreen: true,
    canopy: true,
  },
];
