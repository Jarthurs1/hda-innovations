export const smsDisclosures = {
  frequency: "Message frequency varies.",
  rates: "Message and data rates may apply.",
  stop: "Reply STOP to opt out.",
  help: "Reply HELP for assistance.",
  purchase: "Consent is not a condition of purchase.",
  sharing:
    "Mobile telephone numbers, SMS opt-in information, and consent records will not be sold, rented, or shared with third parties or affiliates for their marketing or promotional purposes.",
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
    text: "Toll-free opt-out confirmations are sent by the mobile carrier, not by Simple Salon. Replying STOP blocks further texts from that toll-free number. The carrier’s confirmation cannot be changed by the application. A typical carrier message is: NETWORK MSG: You replied with the word “stop” which blocks all texts sent from this number. Text back “unstop” or “start” to receive messages again.",
  },
] as const;

export const consentLanguage =
  "I agree to receive appointment-related text messages from Northside Studio through Simple Salon, including appointment reminders, confirmations and rescheduling notices. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for assistance. Consent is not a condition of purchase.";
