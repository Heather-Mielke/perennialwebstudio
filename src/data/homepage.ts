import { carePlans, websitePlans } from "./pricing.ts";

const lowestPackagePrice = websitePlans[0]?.price ?? "";
const lowestCarePrice = carePlans[0]?.priceAmount ?? "";

export const serviceCards = [
  {
    title: "Website Packages",
    description:
      "One-page sites and multi-page marketing websites with a clear scope, built to earn trust and bring in inquiries.",
    price: `Starting at ${lowestPackagePrice}`,
    href: "/pricing",
    linkLabel: "View packages",
    icon: "monitor" as const,
    accent: "olive" as const,
  },
  {
    title: "Website Refresh",
    description:
      "Update the layout, messaging, and mobile experience when your current site feels dated or unclear.",
    price: "Quoted by scope",
    href: "/contact",
    linkLabel: "Request a quote",
    icon: "refresh" as const,
    accent: "blue" as const,
  },
  {
    title: "SEO Basics",
    description:
      "Clear page titles, descriptions, and structure so local customers can find and understand your business.",
    price: "Included in every package",
    href: "/pricing",
    linkLabel: "See what's included",
    icon: "trending" as const,
    accent: "orange" as const,
  },
  {
    title: "Ongoing Care",
    description:
      "Monthly care plans for monitoring, small updates, and support after your site goes live.",
    price: `From ${lowestCarePrice}/month`,
    href: "/care-plans",
    linkLabel: "View care plans",
    icon: "headphones" as const,
    accent: "purple" as const,
  },
];

/** Factual reasons to work with the studio. Shown on the homepage and About page. */
export const developerHighlights = [
  {
    title: "Professional Developer",
    description: "Every site is designed and built by a working web developer.",
    icon: "code" as const,
    accent: "lime" as const,
  },
  {
    title: "Direct Communication",
    description: "You work with me directly from first message to launch.",
    icon: "message" as const,
    accent: "blue" as const,
  },
  {
    title: "Transparent Pricing",
    description: "Published starting prices and a written quote before work begins.",
    icon: "tag" as const,
    accent: "orange" as const,
  },
  {
    title: "Fast, Mobile-Friendly Sites",
    description: "Lightweight sites that load quickly and work well on phones.",
    icon: "smartphone" as const,
    accent: "purple" as const,
  },
];

export const processSteps = [
  {
    title: "Plan Your Site",
    description:
      "Tell me about your business and goals. I'll recommend a package and send a written quote with a clear scope.",
    icon: "target" as const,
    accent: "lime" as const,
  },
  {
    title: "Design and Build",
    description:
      "I design and build your site, then share it for your feedback within your included revision rounds.",
    icon: "grid" as const,
    accent: "blue" as const,
  },
  {
    title: "Launch and Support",
    description:
      "Your site goes live with the contact form tested. An optional care plan keeps it maintained afterward.",
    icon: "rocket" as const,
    accent: "orange" as const,
  },
];
