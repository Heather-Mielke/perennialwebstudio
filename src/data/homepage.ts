export type IndustrySample = {
  name: string;
  industry: string;
  accent: "olive" | "lime" | "blue" | "orange" | "purple";
  icon: "tree" | "scissors" | "snowflake" | "music" | "camera";
  image: string;
};

export const heroMockups: IndustrySample[] = [
  {
    name: "Evergreen Tree Care",
    industry: "Tree service",
    accent: "olive",
    icon: "tree",
    image: "/evergreenTreeCare.png",
  },
  {
    name: "Luxe Hair Co.",
    industry: "Hair salon",
    accent: "purple",
    icon: "scissors",
    image: "/luxeHairCo.png",
  },
  {
    name: "Summit HVAC",
    industry: "HVAC services",
    accent: "blue",
    icon: "snowflake",
    image: "/summitHVAC.png",
  },
  {
    name: "Audioform",
    industry: "DJ services",
    accent: "orange",
    icon: "music",
    image: "/audioform.png",
  },
  {
    name: "Reverie Photography",
    industry: "Photography",
    accent: "lime",
    icon: "camera",
    image: "/reverie.png",
  },
];

export const featuredWork = heroMockups;

export const whatWeDoCards = [
  {
    title: "Website Packages",
    description: "Straightforward brochure and marketing sites with clear scope—built to earn trust and generate inquiries.",
    href: "/#pricing",
    icon: "monitor" as const,
    accent: "olive" as const,
  },
  {
    title: "Website Refresh",
    description: "Update layout, messaging, and mobile experience when your current site feels dated or unclear.",
    href: "/#contact",
    icon: "refresh" as const,
    accent: "blue" as const,
  },
  {
    title: "SEO & Strategy",
    description: "On-page SEO basics and clear structure so local customers can find and understand your business.",
    href: "/#contact",
    icon: "trending" as const,
    accent: "orange" as const,
  },
  {
    title: "Ongoing Support",
    description: "Care plans for small updates, maintenance, and peace of mind after your site goes live.",
    href: "/#care-plans",
    icon: "headphones" as const,
    accent: "purple" as const,
  },
];

export const processHighlights = [
  {
    title: "Strategic Approach",
    description: "We focus on trust, clarity, and contact paths—not flashy effects with no business goal.",
    icon: "target" as const,
    accent: "lime" as const,
  },
  {
    title: "Industry Versatile",
    description: "From salons and contractors to photographers and restaurants—layouts adapt to your trade.",
    icon: "grid" as const,
    accent: "blue" as const,
  },
  {
    title: "Focused on Results",
    description: "Sites built to help small businesses look credible online and turn visitors into inquiries.",
    icon: "rocket" as const,
    accent: "orange" as const,
  },
  {
    title: "Collaborative Process",
    description: "Simple milestones, honest scope, and revisions until the site feels right for your business.",
    icon: "users" as const,
    accent: "purple" as const,
  },
];
