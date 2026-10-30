export type WebsitePlan = {
  name: string;
  /** Strikethrough list price. Only set for a genuine, time-limited, documented promotion. */
  priceWas?: string;
  /** Published starting price */
  price: string;
  /** Who this package is best for (shown under the title) */
  bestFor: string;
  /** Short intro (grey body) above the feature list */
  description: string;
  items: string[];
  revisionRounds: number;
  featured?: boolean;
  badge?: string;
};

export type CarePlan = {
  name: string;
  /** Strikethrough amount. Only set for a genuine, time-limited, documented promotion. */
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
  /** Short list for homepage previews */
  highlights: string[];
  featured?: boolean;
  badge?: string;
};

export const websitePlans: WebsitePlan[] = [
  {
    name: "Seedling",
    price: "$500",
    bestFor: "Best for simple one-page websites.",
    description:
      "Establish credibility quickly with one focused page that covers your services, contact details, hours, and location.",
    items: [
      "One landing-style page",
      "Mobile-friendly layout built for speed",
      "Contact form and inquiry setup",
      "Basic on-page SEO setup",
      "1 revision round",
    ],
    revisionRounds: 1,
  },
  {
    name: "Evergreen",
    price: "$950",
    bestFor: "Best for established businesses that need a polished multi-page site.",
    description:
      "A fuller site with room for trust-building content, ideal when customers compare options before they call.",
    items: [
      "Up to 5 pages (Home, About, Services, Contact, plus 1)",
      "Tailored layout for credibility and leads",
      "SEO basics across all included pages",
      "Launch support and contact form setup",
      "2 revision rounds",
    ],
    revisionRounds: 2,
    featured: true,
    badge: "Most popular",
  },
  {
    name: "Canopy",
    price: "$1,250",
    bestFor: "Best for businesses with multiple services, galleries, FAQs, or location pages.",
    description:
      "More room for offerings, galleries, and FAQs while keeping your site a fast, static marketing website.",
    items: [
      "Up to 7 pages for services, FAQs, gallery, or locations",
      "Structured navigation for multiple offerings",
      "Basic analytics setup",
      "Launch support and SEO basics across the site",
      "2 revision rounds",
    ],
    revisionRounds: 2,
  },
];

export const pricingScopeNote =
  "Prices shown are starting prices. Your final quote depends on project scope, page count, content needs, and any special requirements, and is confirmed in writing before work begins.";

export const revisionNote =
  "Each package includes a defined number of revision rounds to keep your project organized and on schedule. Additional revisions or new requests can be quoted separately.";

export const carePlans: CarePlan[] = [
  {
    name: "Sprout Care",
    priceAmount: "$75",
    pricePeriod: "/month",
    tagline: "Essential upkeep",
    description:
      "Practical monthly upkeep for a static marketing website, so your site stays online, your contact form keeps working, and small updates get handled.",
    items: [
      "Uptime monitoring",
      "Contact form functionality checks",
      "Routine website health and security checks",
      "Up to 30 minutes of small text or image updates per month",
      "Email support with a response target of two business days",
    ],
    highlights: [
      "Uptime monitoring and contact form checks",
      "Up to 30 minutes of small updates per month",
      "Email support, two business day response target",
    ],
  },
  {
    name: "Growth Care",
    priceAmount: "$125",
    pricePeriod: "/month",
    tagline: "Hands-on growth support",
    description:
      "Everything in Sprout Care, plus more update time, a simple monthly analytics summary, and recommendations to help your site keep improving.",
    items: [
      "Everything included in Sprout Care",
      "Up to 60 minutes of small content updates per month, total",
      "Basic analytics summary",
      "SEO and content improvement recommendations",
      "Priority email support with a response target of one business day",
    ],
    highlights: [
      "Everything in Sprout Care",
      "Up to 60 minutes of small updates per month",
      "Analytics summary and improvement recommendations",
    ],
    featured: true,
    badge: "Recommended",
  },
];

/** Plain-language care plan terms shown with the plans. */
export const carePlanTerms = [
  "Response targets describe how quickly I reply to your request. They are not guaranteed times to resolve an issue.",
  "Monthly update time does not roll over to the next month.",
  "New pages, major redesigns, new features, and substantial content creation are quoted separately.",
  "Care plans do not include advanced SEO services, guaranteed search rankings, unlimited updates, or custom application development.",
];

/** Hosting and domain facts. Update here if hosting bundles are introduced later. */
export const hostingInfo = {
  summary:
    "Care plans cover maintenance and support for your website. Domain registration, hosting, and third-party services are separate unless they are included in your written quote.",
  points: [
    {
      title: "What the care plan fee covers",
      body: "Monitoring, routine checks, small updates within your monthly time, and email support, as listed in your plan.",
    },
    {
      title: "Hosting and third-party costs",
      body: "Hosting, domain renewal, and any paid third-party tools are billed by those providers, not included in the care plan fee.",
    },
    {
      title: "Using your own domain",
      body: "Yes. You can keep a domain you already own, or register a new one in your name so you always stay in control of it.",
    },
    {
      title: "Hosting bundles",
      body: "If you would like hosting handled as part of your project, it must be explicitly quoted in writing before it is included.",
    },
  ],
};

/** Contact form "Interested in" dropdown (derived from package and care plan prices). */
export const contactInterestedOptions = [
  ...websitePlans.map((p) => `${p.name} website (starting at ${p.price})`),
  ...carePlans.map((p) => `${p.name} (${p.priceAmount}/month)`),
  "Website refresh",
  "Not sure yet",
];

/** Cell: true = check, false = not included, string = show text */
export type CompareCell = boolean | string;

export type BuildComparisonRow = {
  feature: string;
  seedling: CompareCell;
  evergreen: CompareCell;
  canopy: CompareCell;
};

export const buildComparisonRows: BuildComparisonRow[] = [
  {
    feature: "Starting price",
    seedling: "$500",
    evergreen: "$950",
    canopy: "$1,250",
  },
  {
    feature: "Pages included",
    seedling: "1 landing page",
    evergreen: "Up to 5",
    canopy: "Up to 7",
  },
  {
    feature: "Revision rounds after first review",
    seedling: "1",
    evergreen: "2",
    canopy: "2",
  },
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
    feature: "Launch and form setup support",
    seedling: true,
    evergreen: true,
    canopy: true,
  },
  {
    feature: "Basic analytics setup",
    seedling: false,
    evergreen: false,
    canopy: true,
  },
  {
    feature: "Static marketing site (no storefront or logins)",
    seedling: true,
    evergreen: true,
    canopy: true,
  },
];
