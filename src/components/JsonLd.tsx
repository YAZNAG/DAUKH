/**
 * JSON-LD Structured Data component for SEO
 * Renders schema.org structured data in the page head
 */

interface JsonLdProps {
  data: Record<string, unknown>;
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// ─── Pre-built schemas ───

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "GovernmentOrganization",
  name: "Agence Urbaine de Dakhla - Oued Eddahab",
  alternateName: [
    "AU Dakhla",
    "AUOEA",
    "الوكالة الحضرية للداخلة - وادي الذهب",
  ],
  url: "https://www.audakhla.ma",
  logo: "https://www.audakhla.ma/images/au_dakhla_logo.png",
  description:
    "Agence Urbaine de Dakhla - Oued Eddahab: Gestion urbaine, planification, services en ligne et actualités pour la région Dakhla-Oued Ed-Dahab.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dakhla",
    addressRegion: "Dakhla-Oued Ed-Dahab",
    addressCountry: "MA",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+212-528-937517",
    email: "contact@audakhla.ma",
    contactType: "customer service",
    availableLanguage: ["French", "Arabic"],
  },
  sameAs: [],
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Dakhla-Oued Ed-Dahab",
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Agence Urbaine de Dakhla - Oued Eddahab",
  url: "https://www.audakhla.ma",
  inLanguage: ["fr-MA", "ar-MA"],
  publisher: {
    "@type": "GovernmentOrganization",
    name: "Agence Urbaine de Dakhla - Oued Eddahab",
    logo: {
      "@type": "ImageObject",
      url: "https://www.audakhla.ma/images/au_dakhla_logo.png",
    },
  },
};

export function articleSchema(article: {
  title: string;
  description: string;
  slug: string;
  imageUrl?: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.description,
    url: `https://www.audakhla.ma/article/${article.slug}`,
    image: article.imageUrl || "https://www.audakhla.ma/images/au_dakhla_logo.png",
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    author: {
      "@type": "GovernmentOrganization",
      name: "Agence Urbaine de Dakhla - Oued Eddahab",
    },
    publisher: {
      "@type": "GovernmentOrganization",
      name: "Agence Urbaine de Dakhla - Oued Eddahab",
      logo: {
        "@type": "ImageObject",
        url: "https://www.audakhla.ma/images/au_dakhla_logo.png",
      },
    },
    inLanguage: "fr-MA",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.audakhla.ma/article/${article.slug}`,
    },
  };
}
