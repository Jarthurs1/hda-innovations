import { sampleStylist } from "../config/site.ts";

export const smsDisclosures = {
  frequency: "Message frequency varies.",
  rates: "Message and data rates may apply.",
  stop: "Reply STOP to opt out.",
  help: "Reply HELP for assistance.",
  purchase: "Consent is not a condition of purchase.",
  sharing:
    "Mobile opt-in information and consent are not shared with third parties or affiliates for their own marketing or promotional purposes.",
} as const;

export const sampleMessages = [
  {
    kind: "Appointment reminder",
    text: `${sampleStylist.stylistName} at ${sampleStylist.businessName}: Reminder — your appointment is Tuesday at 2:00 PM. ${smsDisclosures.rates} ${smsDisclosures.stop} ${smsDisclosures.help}`,
  },
  {
    kind: "Appointment confirmation",
    text: `${sampleStylist.stylistName} at ${sampleStylist.businessName}: Your appointment is confirmed for Tuesday at 2:00 PM. ${smsDisclosures.stop} ${smsDisclosures.help}`,
  },
  {
    kind: "Rescheduling notice",
    text: `${sampleStylist.stylistName} at ${sampleStylist.businessName}: Your appointment has been moved to Thursday at 11:00 AM. ${smsDisclosures.stop} ${smsDisclosures.help}`,
  },
] as const;

export const registrationChecks = [
  "Registered legal name, formation status, and a business address suitable for the carrier application. Do not publish a residential address on this website unless that has been explicitly approved.",
  "The AWS account, toll-free number, and AWS End User Messaging origination identity. None of these are provisioned by this website.",
  "That consent will be collected inside the Simple Salon application, with the language shown, the time, and the source stored. This public demonstration does not do that.",
  "Final message templates, including the stylist or salon name, and a check that each template stays within the appointment-message scope.",
  "A monitored contact for HELP replies. Email john@hdainnovations.com. No support phone number has been assigned, and automated HELP replies are not operational.",
  "That the program remains limited to appointment-related messages. Marketing texts would need a separate consent design.",
  "Counsel review of the privacy policy and terms, including the legal entity name after formation.",
  "Public availability of these pages on the production hostname before a registration is submitted.",
  "The expected number of messages per appointment, once product behavior is final. The public line will continue to say that message frequency varies.",
  "The list of companies that transmit messages. Describe them as delivery processors, not as marketing recipients.",
  "How a STOP reply will be recorded and how quickly further messages will stop, once messaging exists.",
  "The program model: a platform sending on behalf of independent stylists, with both Simple Salon and the stylist identified.",
] as const;
