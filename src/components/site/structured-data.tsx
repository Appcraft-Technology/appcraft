import { company } from "@/content/company";

const siteUrl = "https://appcraft.in";

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#organization`,
      name: company.name,
      url: siteUrl,
      logo: `${siteUrl}/assets/appcraft-lockup-transparent.png`,
      description: "Product engineering company building iOS, Android, and web products.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Mohan Garden, Uttam Nagar",
        addressLocality: "New Delhi",
        addressRegion: "Delhi",
        postalCode: "110059",
        addressCountry: "IN",
      },
      telephone: company.phone,
      email: company.email,
      sameAs: ["https://www.linkedin.com/company/appcraft-technology", "https://x.com/appcraft_tweets"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "AppCraft Technology",
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />;
}
