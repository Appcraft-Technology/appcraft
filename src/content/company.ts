/**
 * Public business details, shown in the footer, the contact section, the legal
 * pages and the structured data. Keep these strings exactly as they are: they
 * must match what AppCraft Technology publishes elsewhere (Meta business
 * verification checks the website against them).
 */
export const company = {
  name: "AppCraft Technology",
  address: "Mohan Garden, Uttam Nagar, New Delhi, Delhi 110059, India",
  phone: "+91 78274 78080",
  phoneHref: "tel:+917827478080",
  email: "hello@appcraft.in",
  emailHref: "mailto:hello@appcraft.in",
} as const;

/** Legal pages, linked from the footer and listed in the sitemap. */
export const legalPages = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Data Deletion", href: "/data-deletion" },
] as const;

/** Date shown as "Last updated" on the legal pages (ISO, like the blog dates). */
export const legalLastUpdated = "2026-12-19";
