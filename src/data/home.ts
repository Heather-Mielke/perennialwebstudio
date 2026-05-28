export type PositioningIcon = "build" | "speed" | "leads" | "scope";

export type PositioningPillar = {
  title: string;
  description: string;
  icon: PositioningIcon;
};

export const positioningPillars: PositioningPillar[] = [
  {
    title: "Developer-built",
    description: "Custom layouts from our studio components—not a generic template with your logo dropped in.",
    icon: "build",
  },
  {
    title: "Fast & easy to maintain",
    description: "Mobile-friendly static sites that load quickly and stay simple to update after launch.",
    icon: "speed",
  },
  {
    title: "Built for local leads",
    description: "Clear messaging, trust signals, and contact paths so visitors know how to reach you.",
    icon: "leads",
  },
  {
    title: "Clear pricing & scope",
    description: "Straightforward packages with honest limits—no surprise platforms or mystery retainers.",
    icon: "scope",
  },
];

export const fitBestFor = [
  "Local service businesses",
  "Contractors & trades",
  "Creatives & consultants",
  "Small businesses needing a credible online presence",
  "Brochure, landing page, and simple multi-page websites",
];

export const fitNotBestFor = [
  "Large ecommerce stores",
  "Custom web apps & dashboards",
  "Marketplaces",
  "Complex logins or customer portals",
  "Enterprise software builds",
];

export const processSteps = [
  {
    title: "Discovery",
    desc: "Tell us about your business, customers, and goals—we’ll align on pages, content, and what success looks like.",
  },
  {
    title: "Design & Build",
    desc: "We create a clean, on-brand site from proven sections, then revise layout and copy with you until it feels right.",
  },
  {
    title: "Launch & Support",
    desc: "Your site goes live fast and mobile-ready. Add a care plan later if you want help with updates and maintenance.",
  },
];

export type PortfolioPreviewItem = {
  title: string;
  businessType: string;
  benefit: string;
  href?: string;
  cta: string;
  image?: string;
  comingSoon?: boolean;
  /** Shown on demo/example builds — not implied client work */
  isDemo?: boolean;
};

export const portfolioPreviewItems: PortfolioPreviewItem[] = [
  {
    title: "Dough & Co.",
    businessType: "Local service business",
    benefit: "Hours, menu highlights, and a clear reason to visit—built to turn browsers into customers.",
    href: "https://dough-and-co.vercel.app/",
    cta: "View example",
    image: "/portfolio-dough-and-co.png",
    isDemo: true,
  },
  {
    title: "Beje's Transport Belize",
    businessType: "Contractor / transport",
    benefit: "Services, routes, and booking paths so travelers and locals can inquire quickly.",
    href: "https://bejestransport.netlify.app/",
    cta: "View example",
    image: "/portfolio-bejes-transport.png",
    isDemo: true,
  },
  {
    title: "The Golden Tortilla",
    businessType: "Small business landing page",
    benefit: "Menu favorites, story, and strong calls to action for orders and directions.",
    href: "https://golden-tortilla.vercel.app/",
    cta: "View example",
    image: "/portfolio-golden-tortilla.png",
    isDemo: true,
  },
  {
    title: "Studio brochure sample",
    businessType: "Creative / professional brochure site",
    benefit: "Polished multi-section layout for services, about, and contact—ideal for trust-first businesses.",
    cta: "Coming soon",
    comingSoon: true,
  },
];
