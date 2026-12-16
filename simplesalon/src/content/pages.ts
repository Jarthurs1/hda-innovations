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
    label: "Overview",
    title: "Simple Salon | Scheduling for independent stylists",
    description:
      "Simple Salon is scheduling and appointment management for independent hair stylists, developed by HDA Innovations. The application is under development.",
    nav: true,
    sitemap: true,
  },
  sms: {
    path: "/sms",
    label: "SMS program",
    title: "SMS program | Simple Salon",
    description:
      "Planned Simple Salon appointment reminder program for a future toll-free SMS registration. Messaging is not operational and carrier approval has not been obtained.",
    nav: true,
    sitemap: true,
  },
  smsConsent: {
    path: "/sms-consent",
    label: "SMS consent",
    title: "SMS consent demonstration | Simple Salon",
    description:
      "Demonstration of the optional, unchecked SMS consent language planned for Simple Salon. The demonstration does not collect or transmit personal information.",
    nav: false,
    sitemap: true,
  },
  smsPrivacy: {
    path: "/sms-privacy",
    label: "SMS privacy",
    title: "SMS privacy policy | Simple Salon",
    description:
      "Working draft SMS privacy policy for the planned Simple Salon appointment messaging program. Mobile opt-in information is not shared for third-party marketing.",
    nav: false,
    sitemap: true,
  },
  smsTerms: {
    path: "/sms-terms",
    label: "SMS terms",
    title: "SMS terms | Simple Salon",
    description:
      "Working draft terms for the planned Simple Salon appointment text-message program, including STOP, HELP, and message frequency.",
    nav: false,
    sitemap: true,
  },
  privacy: {
    path: "/privacy",
    label: "Privacy",
    title: "Privacy policy | Simple Salon",
    description:
      "Working draft privacy policy for the Simple Salon product website and the planned appointment messaging program.",
    nav: false,
    sitemap: true,
  },
  terms: {
    path: "/terms",
    label: "Terms",
    title: "Terms of use | Simple Salon",
    description:
      "Working draft terms for the Simple Salon product website. The scheduling application is under development.",
    nav: false,
    sitemap: true,
  },
} as const satisfies Record<string, PageMeta>;

export const pageList: readonly PageMeta[] = Object.values(pages);

export const sitemapPages = pageList.filter((page) => page.sitemap);

export const primaryNav = [
  { to: "/", label: "Overview", end: true },
  { to: "/#how-it-works", label: "How it works", end: false },
  { to: "/#questions", label: "Questions", end: false },
  { to: pages.sms.path, label: "SMS", end: true },
  { to: "/#support", label: "Support", end: false },
] as const;
