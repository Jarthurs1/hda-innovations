export function howItWorksHref(base: string = import.meta.env.BASE_URL) {
  const prefix = String(base ?? "/");
  return `${prefix.endsWith("/") ? prefix : `${prefix}/`}how-it-works`;
}

export function paperToDigitalHref(base: string = import.meta.env.BASE_URL) {
  return `${howItWorksHref(base)}/paper-to-digital`;
}

export function screenAsset(file: string, base: string = import.meta.env.BASE_URL) {
  const prefix = String(base ?? "/").replace(/\/$/, "");
  return `${prefix}/${file}`;
}

export const demoApp = {
  url: "https://main.d1rx8wqii3xufh.amplifyapp.com",
  username: "webtestuser",
  password: "Salon47Blue!",
} as const;

export const screenshots = [
  {
    id: "book",
    title: "Book Appointments",
    body: "Create appointments in seconds. Select a client, choose a service, set the duration and find available time in your schedule.",
    src: screenAsset("book.webp"),
    width: 473,
    height: 1024,
    alt: "Simple Salon booking screen for Demo Salon on Thursday, December 17",
    emphasis: false,
    order: "order-2 lg:order-1",
  },
  {
    id: "calendar",
    title: "Manage Your Day",
    body: "View your daily appointments, available time slots, blocked time and confirmation statuses at a glance. Easily identify which clients have confirmed and which are awaiting a response.",
    src: screenAsset("calendar.webp"),
    width: 473,
    height: 1024,
    alt: "Simple Salon calendar for Demo Salon on Thursday, December 17",
    emphasis: true,
    order: "order-1 lg:order-2",
  },
  {
    id: "clients",
    title: "Organize Your Clients",
    body: "Keep your client information in one convenient location. Quickly search by name, phone number or email and access client details when needed.",
    src: screenAsset("clients.webp"),
    width: 473,
    height: 1024,
    alt: "Simple Salon client directory for Demo Salon",
    emphasis: false,
    order: "order-3",
  },
] as const;

export const benefits = [
  {
    title: "Simple Scheduling",
    body: "Replace your paper appointment book with an intuitive digital calendar.",
    icon: "calendar",
  },
  {
    title: "Automatic Reminders",
    body: "Reduce manual texts and appointment follow-ups with automated reminders and confirmations.",
    icon: "message",
  },
  {
    title: "Client Management",
    body: "Keep client information organized, searchable and easily accessible.",
    icon: "users",
  },
  {
    title: "Paper to Digital",
    body: "Turn handwritten appointments and customer lists into digital records with AI-assisted photo import.",
    icon: "scan",
    href: paperToDigitalHref(),
  },
] as const;
