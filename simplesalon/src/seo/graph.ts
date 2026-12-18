import { canonicalUrl, site } from "../config/site.ts";
import { pageList, pages, type PageMeta } from "../content/pages.ts";

export const organizationId = `${site.corporateOrigin}/#organization`;
export const websiteId = `${canonicalUrl("/")}#website`;
export const softwareId = `${canonicalUrl("/")}#software`;
export const socialImage = {
  url: `${canonicalUrl("/")}og.jpg`,
  width: 1200,
  height: 630,
  alt: "Simple Salon scheduling software",
} as const;

function organization() {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: site.developerName,
    legalName: site.legalEntityName,
    url: site.corporateOrigin,
    email: "john@hdainnovations.com",
    logo: {
      "@type": "ImageObject",
      url: `${site.corporateOrigin}/favicon.svg`,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.regionCode,
      addressCountry: "US",
    },
  };
}

function website() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: site.productName,
    url: canonicalUrl("/"),
    publisher: { "@id": organizationId },
    inLanguage: "en-US",
  };
}

function software() {
  return {
    "@type": "SoftwareApplication",
    "@id": softwareId,
    name: site.productName,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: canonicalUrl("/"),
    description: pages.home.description,
    creativeWorkStatus: "Under development",
    browserRequirements:
      "Requires a modern web browser. Designed as a mobile-friendly web application.",
    image: socialImage.url,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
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
    about: { "@id": softwareId },
    primaryImageOfPage: socialImage.url,
    inLanguage: "en-US",
  };
}

export function pageGraph(path: string) {
  const page = pageList.find((entry) => entry.path === path);
  const graph: Record<string, unknown>[] = [software(), organization(), website()];
  if (page) {
    graph.push(webPage(page));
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

function toDocument(page: PageMeta): StaticDocument {
  return {
    path: page.path,
    title: page.title,
    description: page.description,
    canonical: canonicalUrl(page.path),
    robots: "index, follow",
    siteName: site.productName,
    image: socialImage.url,
    imageAlt: socialImage.alt,
    themeColor: "#3f5344",
    jsonLd: pageGraph(page.path),
    noscript: `${page.title}. ${page.description}`,
  };
}

const separateApplications = new Set(["/how-it-works"]);

export function staticRoutes(): StaticDocument[] {
  return pageList.filter((page) => !separateApplications.has(page.path)).map(toDocument);
}

export function walkthroughRoute(): StaticDocument {
  const page = pageList.find((entry) => entry.path === "/how-it-works");
  if (!page) {
    throw new Error("Missing How It Works metadata");
  }
  return toDocument(page);
}
