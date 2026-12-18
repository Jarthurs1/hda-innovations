export const site = {
  brandName: "HDA Innovations",
  legalEntityName: "HDA Innovations LLC",
  city: "Atlanta",
  region: "Georgia",
  regionCode: "GA",
  country: "United States",
  email: "john@hdainnovations.com",
  emailConfigured: true,
  domain: "hdainnovations.com",
  origin: "https://hdainnovations.com",
  headline: "Building software. Simplifying business.",
  supporting:
    "Intelligent software, cloud technology and AI-powered automation designed to solve everyday business challenges.",
  product: {
    name: "Simple Salon",
    previewPath: "/simplesalon/",
    status: "Under development",
  },
} as const;

export const locationLabel = `${site.city}, ${site.region}`;
