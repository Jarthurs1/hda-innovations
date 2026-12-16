import {
  Bell,
  CalendarClock,
  CalendarDays,
  Check,
  RefreshCw,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Feature = {
  title: string;
  body: string;
  icon: LucideIcon;
};

export const features: readonly Feature[] = [
  {
    title: "Appointment scheduling",
    body: "Record each visit in a schedule made for a stylist working on their own.",
    icon: CalendarDays,
  },
  {
    title: "Calendar management",
    body: "See the day and move through upcoming appointments without a separate spreadsheet.",
    icon: CalendarClock,
  },
  {
    title: "Customer management",
    body: "Keep a client's name and appointment details with the stylist who sees them.",
    icon: Users,
  },
  {
    title: "Appointment reminders",
    body: "Designed to remind a client of an upcoming visit after they have agreed to receive texts. Messages are not being sent.",
    icon: Bell,
  },
  {
    title: "Appointment confirmations",
    body: "Designed to confirm that a time is set. Confirmation texts are part of the planned program and are not operational.",
    icon: Check,
  },
  {
    title: "Rescheduling",
    body: "When a time changes, the stylist updates the appointment. A notice of the new time is planned for clients who have consented.",
    icon: RefreshCw,
  },
];

export const steps = [
  {
    number: "01",
    title: "Add the appointment",
    body: "Put the visit on the Simple Salon calendar when you schedule it with your client.",
  },
  {
    number: "02",
    title: "Keep the client with the visit",
    body: "The stylist's record holds the client and the appointment together.",
  },
  {
    number: "03",
    title: "Adjust the time in one place",
    body: "If the visit moves, update it on the calendar rather than in a separate note.",
  },
  {
    number: "04",
    title: "Message only with consent",
    body: "When text messaging is available, reminders and confirmations go only to clients who have agreed to receive them.",
  },
] as const;

export const questions = [
  {
    question: "Who is Simple Salon for?",
    answer:
      "Independent hair stylists and solo salon operators who want a calmer way to keep appointments organized.",
  },
  {
    question: "What is available today?",
    answer:
      "Simple Salon is under development. This website describes the product. It is not the scheduling application, and it cannot create or change an appointment.",
  },
  {
    question: "How will text messages work?",
    answer:
      "A future appointment-messaging program is described on the SMS program page. Text messaging is not currently operational, and carrier approval has not been obtained. Messages are intended only for people who have agreed to receive them.",
  },
  {
    question: "Can someone refuse text messages?",
    answer:
      "Yes. The intended program treats consent as optional. Consent is not a condition of purchase. Reply STOP is the intended way to opt out once messaging exists. That opt-out handling is not operational yet.",
  },
  {
    question: "Who develops Simple Salon?",
    answer:
      "Simple Salon is developed by HDA Innovations, an independent software company in Atlanta, Georgia.",
  },
  {
    question: "How do I ask a question?",
    answer:
      "Use the support section on this page. The mailbox is the planned address, and it is not active until it is configured.",
  },
] as const;
