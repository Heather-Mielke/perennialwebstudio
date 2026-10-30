import doughAndCo from "../assets/demos/dough-and-co.png";
import bejesTransport from "../assets/demos/bejes-transport.png";
import goldenTortilla from "../assets/demos/golden-tortilla.png";
import evergreenTreeCare from "../assets/concepts/evergreen-tree-care.png";
import luxeHairCo from "../assets/concepts/luxe-hair-co.png";
import summitHvac from "../assets/concepts/summit-hvac.png";
import audioform from "../assets/concepts/audioform.png";
import reveriePhotography from "../assets/concepts/reverie-photography.png";

/** A fully functioning website built by Perennial Web Studio as a sample project (not client work). */
export type DemoProject = {
  name: string;
  category: string;
  description: string;
  url: string;
  image: ImageMetadata;
  imageAlt: string;
};

/** A static visual mockup showing a style or layout direction. Not a live website. */
export type DesignConcept = {
  name: string;
  category: string;
  image: ImageMetadata;
  imageAlt: string;
};

/** Real, paid client work. Add entries here once published with the client's permission. */
export type ClientProject = {
  name: string;
  category: string;
  description: string;
  url?: string;
  image: ImageMetadata;
  imageAlt: string;
};

export const demoProjects: DemoProject[] = [
  {
    name: "Dough & Co.",
    category: "Bakery",
    description:
      "An interactive bakery website featuring a modern design, menu highlights, and clear calls to action.",
    url: "https://dough-and-co.vercel.app",
    image: doughAndCo,
    imageAlt: "Homepage of the Dough & Co. bakery demo website",
  },
  {
    name: "Beje's Transport Belize",
    category: "Transportation",
    description:
      "A transportation website showcasing shuttle services, routes, booking information, and customer contact options.",
    url: "https://bejestransport.netlify.app",
    image: bejesTransport,
    imageAlt: "Homepage of the Beje's Transport Belize shuttle demo website",
  },
  {
    name: "The Golden Tortilla",
    category: "Restaurant",
    description:
      "A restaurant website featuring menu highlights, brand storytelling, and easy access to ordering information.",
    url: "https://golden-tortilla.vercel.app",
    image: goldenTortilla,
    imageAlt: "Homepage of The Golden Tortilla restaurant demo website",
  },
];

export const designConcepts: DesignConcept[] = [
  {
    name: "Evergreen Tree Care",
    category: "Tree service",
    image: evergreenTreeCare,
    imageAlt: "Design concept for a tree service website homepage",
  },
  {
    name: "Luxe Hair Co.",
    category: "Hair salon",
    image: luxeHairCo,
    imageAlt: "Design concept for a hair salon website homepage",
  },
  {
    name: "Summit HVAC",
    category: "HVAC services",
    image: summitHvac,
    imageAlt: "Design concept for an HVAC company website homepage",
  },
  {
    name: "Audioform",
    category: "DJ services",
    image: audioform,
    imageAlt: "Design concept for a DJ services website homepage",
  },
  {
    name: "Reverie Photography",
    category: "Photography",
    image: reveriePhotography,
    imageAlt: "Design concept for a photography studio website homepage",
  },
];

export const clientProjects: ClientProject[] = [];
