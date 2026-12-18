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
    title: "Simple Salon | Scheduling Software for Independent Hair Stylists",
    description:
      "Simple Salon simplifies appointment scheduling and client management for independent hair stylists, with automated appointment reminders and confirmations under development.",
    nav: true,
    sitemap: true,
  },
  howItWorks: {
    path: "/how-it-works",
    label: "How It Works",
    title: "How It Works | Simple Salon",
    description:
      "Walk through the Simple Salon stylist calendar with fictional appointments and clients. The walkthrough stays in your browser and does not send messages.",
    nav: false,
    sitemap: true,
  },
  sms: {
    path: "/sms",
    label: "SMS Program",
    title: "Appointment Messaging | Simple Salon",
    description:
      "Simple Salon appointment messaging is under development. Planned messages are limited to appointment reminders, confirmations, and scheduling updates.",
    nav: true,
    sitemap: true,
  },
  smsConsent: {
    path: "/sms-consent",
    label: "SMS Consent",
    title: "SMS Consent | Simple Salon",
    description:
      "Demonstration of the optional, unchecked SMS consent language planned for Simple Salon. The demonstration does not collect personal information or send text messages.",
    nav: false,
    sitemap: true,
  },
  smsPrivacy: {
    path: "/sms-privacy",
    label: "SMS Privacy Policy",
    title: "SMS Privacy Policy | Simple Salon",
    description:
      "SMS privacy policy for the planned Simple Salon appointment messaging program. Mobile opt-in information and SMS consent are not sold or shared for third-party marketing.",
    nav: false,
    sitemap: true,
  },
  smsTerms: {
    path: "/sms-terms",
    label: "SMS Terms & Conditions",
    title: "SMS Terms & Conditions | Simple Salon",
    description:
      "Terms for the planned Simple Salon appointment text-message program, including message frequency, STOP, HELP, and optional consent.",
    nav: false,
    sitemap: true,
  },
  privacy: {
    path: "/privacy",
    label: "Privacy",
    title: "Privacy policy | Simple Salon",
    description:
      "The Simple Salon website uses the HDA Innovations LLC privacy policy. Appointment messaging has a separate SMS privacy policy.",
    nav: false,
    sitemap: true,
  },
  terms: {
    path: "/terms",
    label: "Terms",
    title: "Terms of use | Simple Salon",
    description:
      "The Simple Salon website uses the HDA Innovations LLC terms. Appointment messaging has separate SMS terms and conditions.",
    nav: false,
    sitemap: true,
  },
} as const satisfies Record<string, PageMeta>;

export const pageList: readonly PageMeta[] = Object.values(pages);

export const sitemapPages = pageList.filter((page) => page.sitemap);

export const primaryNav = [
  { to: "/", label: "Overview", end: true },
  { to: pages.sms.path, label: "SMS Policy", end: true },
] as const;
