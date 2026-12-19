import type { Metadata } from "next";
import { absoluteUrl, site } from "@/lib/site";

export const defaultTitle =
  "Amit Garga — AI Expert and 33 Years in Sales, Marketing and Operations";

export const defaultDescription =
  "Amit Garga is an AI expert with RPA and technology, and brings 33 years in sales and marketing, digital marketing, process re-engineering and operations.";

export const ogImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Amit Garga, seated in a navy blazer, beside the words AI expert and 33 years in the work",
  type: "image/jpeg",
} as const;

export const keywords = [
  "Amit Garga",
  "AI expert",
  "RPA",
  "technology",
  "sales and marketing",
  "digital marketing",
  "process re-engineering",
  "operations",
  "Mumbai",
];

export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const canonical = path === "/" ? "/" : `${path.replace(/\/$/, "")}/`;
  const socialTitle = title ? `${title} · ${site.name}` : defaultTitle;

  return {
    title: title ?? { absolute: defaultTitle },
    description,
    alternates: { canonical },
    openGraph:
      path === "/"
        ? {
            type: "profile",
            locale: site.locale,
            url: absoluteUrl(path),
            siteName: site.name,
            title: socialTitle,
            description,
            firstName: "Amit",
            lastName: "Garga",
            images: [ogImage],
          }
        : {
            type: "website",
            locale: site.locale,
            url: absoluteUrl(path),
            siteName: site.name,
            title: socialTitle,
            description,
            images: [ogImage],
          },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage],
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: `${site.url}/`,
        name: site.name,
        description: defaultDescription,
        inLanguage: "en-IN",
        publisher: { "@id": `${site.url}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        url: `${site.url}/`,
        image: `${site.url}/amit-garga.jpg`,
        jobTitle: "Head of Operations",
        worksFor: {
          "@type": "Organization",
          name: "Bharati Defence And Infrastructure Limited",
        },
        telephone: site.phoneTel,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Mumbai",
          addressCountry: "IN",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "MACT (REC), Bhopal",
        },
        knowsAbout: [
          "Artificial intelligence",
          "Robotic process automation",
          "Technology",
          "Sales and marketing",
          "Digital marketing",
          "Process re-engineering",
          "Operations",
        ],
        sameAs: [site.linkedin, site.instagram, site.facebook],
      },
    ],
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
