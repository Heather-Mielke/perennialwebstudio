/** Header: Contact lives in the header CTA button; /components (Examples) is footer only. */
export const headerNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Care Plans", href: "/care-plans" },
] as const;

export const footerNav = [
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Care Plans", href: "/care-plans" },
  { label: "Contact", href: "/contact" },
  { label: "Examples", href: "/components" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
] as const;
