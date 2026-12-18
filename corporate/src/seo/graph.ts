import { site } from "../config/site.ts";
import { pageList, pages, type PageMeta } from "../content/pages.ts";

export const organizationId = `${site.origin}/#organization`;
export const websiteId = `${site.origin}/#website`;
export const socialImage = {
  url: `${site.origin}/og.jpg`,
  width: 1200,
  height: 630,
  alt: "HDA Innovations",
} as const;

const salonUrl = `${site.origin}${site.product.previewPath}`;
const salonId = `${salonUrl}#software`;

export const serviceFacts = [
  {
    id: "custom-software",
    name: "Custom Software Development",
    serviceType: "Software development",
    description:
      "Software tailored to the way a business operates, from internal tools and customer applications to replacements for fragmented manual processes.",
  },
  {
    id: "ai-automation",
    name: "Artificial Intelligence & Automation",
    serviceType: "AI and automation",
    description:
      "Artificial intelligence and automation that simplify repetitive tasks, improve efficiency, and help a business use its information.",
  },
  {
    id: "cloud",
    name: "Cloud Solutions",
    serviceType: "Cloud solutions",
    description:
      "Cloud-based solutions that balance scalability, security, reliability, and cost while staying straightforward to operate.",
  },
  {
    id: "consulting",
    name: "Business Process Improvement",
    serviceType: "Business process improvement",
    description:
      "Help identifying operational inefficiencies, simplifying workflows, and applying technology where it delivers a meaningful improvement.",
  },
] as const;

export function canonicalUrl(path: string): string {
  if (path === "/") {
    return `${site.origin}/`;
  }
  return `${site.origin}${path}`;
}

function organization() {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: site.brandName,
    legalName: site.legalEntityName,
    url: site.origin,
    email: site.email,
    description: pages.home.description,
    logo: {
      "@type": "ImageObject",
      url: `${site.origin}/favicon.svg`,
    },
    image: socialImage.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.regionCode,
      addressCountry: "US",
    },
    knowsAbout: [
      "Software development",
      "Cloud solutions",
      "AI and automation",
      "Business process improvement",
      "Technology consulting",
    ],
  };
}

function website() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: site.brandName,
    url: site.origin,
    publisher: { "@id": organizationId },
    inLanguage: "en-US",
  };
}

function webPage(page: PageMeta) {
  const url = canonicalUrl(page.path);
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
    primaryImageOfPage: socialImage.url,
    inLanguage: "en-US",
  };
}

function services() {
  return serviceFacts.map((service) => ({
    "@type": "Service",
    "@id": `${canonicalUrl(pages.services.path)}#${service.id}`,
    name: service.name,
    serviceType: service.serviceType,
    description: service.description,
    url: `${canonicalUrl(pages.services.path)}#${service.id}`,
    provider: { "@id": organizationId },
    areaServed: {
      "@type": "City",
      name: site.city,
    },
  }));
}

function simpleSalon() {
  return {
    "@type": "SoftwareApplication",
    "@id": salonId,
    name: site.product.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: salonUrl,
    description:
      "Simple Salon simplifies appointment scheduling and client management for independent hair stylists, with automated appointment reminders and confirmations under development.",
    creativeWorkStatus: site.product.status,
    browserRequirements:
      "Requires a modern web browser. Designed as a mobile-friendly web application.",
    image: `${salonUrl}og.jpg`,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
  };
}

export function pageGraph(path: string) {
  const page = pageList.find((entry) => entry.path === path);
  const graph: Record<string, unknown>[] = [organization(), website()];
  if (page) {
    graph.push(webPage(page));
  }
  if (path === pages.services.path) {
    graph.push(...services());
  }
  if (path === pages.products.path) {
    graph.push(simpleSalon());
  }
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export type StaticDocument = {
  path: string;
  title: string;
  description: string;
  canonical: string;
  robots: string;
  siteName: string;
  image: string;
  imageAlt: string;
  themeColor: string;
  jsonLd: ReturnType<typeof pageGraph>;
  noscript: string;
};

export function staticRoutes(): StaticDocument[] {
  return pageList.map((page) => ({
    path: page.path,
    title: page.title,
    description: page.description,
    canonical: canonicalUrl(page.path),
    robots: "index, follow",
    siteName: site.brandName,
    image: socialImage.url,
    imageAlt: socialImage.alt,
    themeColor: "#0d1c2b",
    jsonLd: pageGraph(page.path),
    noscript: `${page.title}. ${page.description}`,
  }));
}
