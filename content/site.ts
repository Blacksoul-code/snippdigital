// Single source of truth for brand + nav. Edit here, the whole site updates.
export const site = {
  name: "snippdigital",
  tagline: "Digital growth studio",
  description:
    "snippdigital combines creative strategy, branding, social media marketing, performance ads, SEO and web development to turn ambitious brands into market leaders.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://snippdigital.com",
  email: "hello@snippdigital.com", // PLACEHOLDER: replace with real address
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
] as const;
