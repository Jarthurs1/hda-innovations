export const smsDisclosures = {
  frequency: "Message frequency varies.",
  rates: "Message and data rates may apply.",
  stop: "Reply STOP to opt out.",
  help: "Reply HELP for assistance.",
  purchase: "Consent is not a condition of purchase.",
  sharing:
    "Mobile opt-in information and SMS consent will not be sold, rented or shared with third parties or affiliates for their own marketing or promotional purposes.",
} as const;

export const sampleMessages = [
  {
    kind: "Opt-in confirmation",
    text: "Simple Salon — Northside Studio: You have opted in to appointment-related text messages. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for assistance.",
  },
  {
    kind: "Appointment reminder",
    text: "Simple Salon — Northside Studio: Reminder, your appointment with Jordan is Tuesday at 2:00 PM. Reply YES to confirm. Reply STOP to opt out or HELP for assistance.",
  },
  {
    kind: "Appointment confirmation",
    text: "Simple Salon — Northside Studio: Your appointment with Jordan is confirmed for Tuesday at 2:00 PM. Reply STOP to opt out.",
  },
  {
    kind: "Rescheduling notice",
    text: "Simple Salon — Northside Studio: Your appointment has been rescheduled to Thursday at 11:00 AM. Reply STOP to opt out.",
  },
  {
    kind: "HELP response",
    text: "Simple Salon — Northside Studio: For assistance, contact john@hdainnovations.com. Reply STOP to opt out.",
  },
  {
    kind: "STOP confirmation",
    text: "Simple Salon: You have been unsubscribed and will no longer receive appointment text messages from this messaging program.",
  },
] as const;

export const consentLanguage =
  "I agree to receive appointment-related text messages from Northside Studio through Simple Salon, including appointment reminders, confirmations and rescheduling notices. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for assistance. Consent is not a condition of purchase.";
