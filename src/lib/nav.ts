export type NavItem = { href: string; label: string };

/**
 * Main navigation (header, mobile menu, 404): short and plain. Plans, guides
 * and the rest are in the footer.
 */
export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Service areas" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact & estimate" },
];
