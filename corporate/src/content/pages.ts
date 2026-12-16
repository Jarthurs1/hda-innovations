import { site } from "../config/site.ts";

export type PageMeta = {
  path: string;
  label: string;
  title: string;
  description: string;
  nav: boolean;
  sitemap: boolean;
};

export const pages = {
  home: {
    path: "/",
    label: "Home",
    title: `${site.brandName} | Building software. Simplifying business.`,
    description:
      "HDA Innovations is an independent software and technology company in Atlanta. Intelligent software, cloud technology, and automation for everyday business challenges.",
    nav: true,
    sitemap: true,
  },
  services: {
    path: "/services",
    label: "Services",
    title: `Services | ${site.brandName}`,
    description:
      "Custom software, artificial intelligence and automation, cloud solutions, and technology consulting from HDA Innovations in Atlanta.",
    nav: true,
    sitemap: true,
  },
  products: {
    path: "/products",
    label: "Products",
    title: `Products | ${site.brandName}`,
    description:
      "Simple Salon is the first HDA Innovations product, a scheduling application for independent hair stylists, currently under development.",
    nav: true,
    sitemap: true,
  },
  about: {
    path: "/about",
    label: "About",
    title: `About | ${site.brandName}`,
    description:
      "HDA Innovations is an independent, Atlanta-based software development and technology consulting company.",
    nav: true,
    sitemap: true,
  },
  contact: {
    path: "/contact",
    label: "Contact",
    title: `Contact | ${site.brandName}`,
    description:
      "Contact HDA Innovations in Atlanta. The public mailbox requires domain and email configuration before it can receive inquiries.",
    nav: true,
    sitemap: true,
  },
  privacy: {
    path: "/privacy",
    label: "Privacy policy",
    title: `Privacy policy | ${site.brandName}`,
    description:
      "Working draft privacy policy for the HDA Innovations website. This static site does not use a contact form or analytics.",
    nav: false,
    sitemap: true,
  },
  terms: {
    path: "/terms",
    label: "Terms",
    title: `Terms of use | ${site.brandName}`,
    description:
      "Working draft terms of use for the HDA Innovations website. Review the registered legal entity name before publication.",
    nav: false,
    sitemap: true,
  },
} as const satisfies Record<string, PageMeta>;

export const pageList: readonly PageMeta[] = Object.values(pages);

export const navPages = pageList.filter((page) => page.nav);

export const sitemapPages = pageList.filter((page) => page.sitemap);
