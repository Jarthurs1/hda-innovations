import {
  Cloud,
  Code2,
  Compass,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  includes: readonly string[];
  icon: LucideIcon;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export const services: readonly Service[] = [
  {
    id: "custom-software",
    title: "Custom Software Development",
    summary:
      "Applications and tools designed around a specific operation, from the workflow through the interface.",
    detail:
      "We design and build software around the way a business actually works. That may be an internal tool, a customer-facing application, or a replacement for a process held together by spreadsheets and inboxes.",
    includes: [
      "Business applications shaped around a real workflow",
      "Internal tools that replace scattered manual handoffs",
      "Interfaces for the people who will use the software",
    ],
    icon: Code2,
    image: {
      src: "/services/blocks.webp",
      alt: "Interlocking blue and navy blocks representing modular software components.",
      width: 473,
      height: 266,
    },
  },
  {
    id: "ai-automation",
    title: "Artificial Intelligence & Automation",
    summary:
      "Practical automation and selective use of AI where it removes repetitive work or speeds a decision.",
    detail:
      "We look for the repetitive work first. Automation and AI are useful when they shorten a task someone already does, and they are left out when a clearer process is the better fix.",
    includes: [
      "Automation for repetitive, well-defined tasks",
      "Assistive AI where it reduces work rather than adding a demo",
      "A frank read on where a simpler process is enough",
    ],
    icon: Workflow,
    image: {
      src: "/services/network-nodes.webp",
      alt: "A geometric network of connected nodes representing intelligent automation.",
      width: 472,
      height: 266,
    },
  },
  {
    id: "cloud",
    title: "Cloud Solutions",
    summary:
      "Cloud-based systems planned for secure operation, clear ownership, and room to grow.",
    detail:
      "We design cloud-based systems that a business can operate without a large platform team. The work covers how an application is hosted, how environments are separated, and how access and routine operation stay understandable.",
    includes: [
      "Cloud-based applications and the environments they run in",
      "Hosting choices matched to the size of the system",
      "Attention to access, backups, and what is left running",
    ],
    icon: Cloud,
    image: {
      src: "/services/platforms.webp",
      alt: "Layered platforms and an abstract cloud representing cloud infrastructure.",
      width: 473,
      height: 266,
    },
  },
  {
    id: "consulting",
    title: "Technology & Product Consulting",
    summary:
      "A clear technical path: what to build, what to leave out, and how to introduce it.",
    detail:
      "We help decide what is worth building before the build absorbs the budget. Consulting can stand alone or sit in front of a development engagement.",
    includes: [
      "Product and technical direction before a build begins",
      "Scope a small team can finish",
      "A second opinion on an approach already in progress",
    ],
    icon: Compass,
    image: {
      src: "/services/panels.webp",
      alt: "A sequence of connected translucent panels representing a streamlined workflow.",
      width: 472,
      height: 266,
    },
  },
];
