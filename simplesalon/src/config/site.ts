/**
 * Public product-site configuration.
 * The public brand is HDA Innovations. The registered entity is HDA Innovations LLC.
 * Set supportEmailConfigured only after the mailbox receives mail.
 * Do not add a street address or an EIN.
 */
export const site = {
  productName: "Simple Salon",
  developerName: "HDA Innovations",
  legalEntityName: "HDA Innovations LLC",
  legalEntityPending: false,
  city: "Atlanta",
  region: "Georgia",
  regionCode: "GA",
  supportEmail: "john@hdainnovations.com",
  supportEmailConfigured: true,
  origin: "https://hdainnovations.com/simplesalon",
  host: "hdainnovations.com",
  corporateHost: "hdainnovations.com",
  corporateOrigin: "https://hdainnovations.com",
  corporateSiteLive: false,
  positioning: "Simple scheduling. Less administration. More time with your clients.",
  summary:
    "Simple Salon is a software platform designed to help participating independent stylists manage appointments and send appointment-related communications to consenting clients.",
  smsOperational: false,
  carrierApprovalObtained: false,
  participatingSalonsEnrolled: false,
} as const;

export const locationLabel = `${site.city}, ${site.region}`;

export function canonicalUrl(path: string): string {
  if (path === "/") {
    return `${site.origin}/`;
  }
  return `${site.origin}${path}`;
}

export const sampleStylist = {
  stylistName: "Jordan Lee",
  businessName: "Northside Studio",
} as const;
