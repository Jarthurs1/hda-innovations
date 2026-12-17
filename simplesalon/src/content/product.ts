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
