import headshot from "../assets/headshot.png";

/** Business facts used across the site, SEO metadata, and structured data. Keep these factual. */
export const site = {
  name: "Perennial Web Studio",
  url: "https://www.perennialwebstudio.com",
  email: "perennialwebstudio@gmail.com",
  location: "Minnesota, USA",
  locationRegion: "MN",
  serviceArea: "Remote projects welcome nationwide",
  /** Shown wherever inquiry response times are promised. */
  inquiryResponse: "typically within two business days",
  defaultDescription:
    "Perennial Web Studio builds fast, mobile-friendly brochure websites, landing pages, and multi-page marketing sites for small businesses. Transparent pricing starting at $500.",
  ogImage: "/og-image.jpg",
  social: {
    instagram: "https://www.instagram.com/perennialwebstudio/",
    facebook: "https://www.facebook.com/share/14tmfGh1Udf/?mibextid=wwXIfr",
  },
  owner: {
    name: "Heather Bejerano",
    role: "Founder and web developer",
    /** Shown on the About page. Set to null to fall back to an initials monogram. */
    photo: headshot as ImageMetadata | null,
  },
} as const;
