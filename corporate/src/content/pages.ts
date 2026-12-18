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
    title: `${site.brandName} | Software, AI & Cloud Solutions`,
    description:
      "HDA Innovations is an independent Atlanta technology consulting and software development business focused on software, cloud solutions, and AI automation.",
    nav: true,
    sitemap: true,
  },
  services: {
    path: "/services",
    label: "Services",
    title: `Technology Services | ${site.brandName}`,
    description:
      "Custom software development, cloud solutions, AI automation, and business process improvement from HDA Innovations in Atlanta.",
    nav: true,
    sitemap: true,
  },
  products: {
    path: "/products",
    label: "Products",
    title: `Software Products | ${site.brandName}`,
    description:
      "Software products from HDA Innovations, including Simple Salon, scheduling software for independent hair stylists. Simple Salon is under development.",
    nav: true,
    sitemap: true,
  },
  about: {
    path: "/about",
    label: "About",
    title: `About ${site.brandName} | Atlanta Technology Company`,
    description:
      "HDA Innovations is an Atlanta technology company focused on software development, cloud solutions, AI automation, and technology consulting.",
    nav: true,
    sitemap: true,
  },
  contact: {
    path: "/contact",
    label: "Contact",
    title: `Contact ${site.brandName}`,
    description:
      "Contact HDA Innovations in Atlanta about software development, cloud solutions, AI automation, or technology consulting.",
    nav: true,
    sitemap: true,
  },
  privacy: {
    path: "/privacy",
    label: "Privacy policy",
    title: `Privacy policy | ${site.brandName}`,
    description:
      "Privacy policy for the HDA Innovations website, including the contact inquiry form.",
    nav: false,
    sitemap: true,
  },
  terms: {
    path: "/terms",
    label: "Terms",
    title: `Terms of use | ${site.brandName}`,
    description:
      "Terms of use for the HDA Innovations website.",
    nav: false,
    sitemap: true,
  },
} as const satisfies Record<string, PageMeta>;

export const pageList: readonly PageMeta[] = Object.values(pages);

export const navPages = pageList.filter((page) => page.nav);

export const sitemapPages = pageList.filter((page) => page.sitemap);
