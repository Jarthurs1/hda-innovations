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
      "Software tailored to the way a business operates, from internal tools and customer applications to replacements for fragmented manual processes.",
    detail:
      "We design and develop software tailored to the way businesses operate, from internal tools and customer-facing applications to modern solutions that replace fragmented manual processes.",
    includes: [
      "Custom business applications and workflow solutions",
      "Internal tools that streamline manual processes",
      "Intuitive, user-focused application interfaces",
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
      "Artificial intelligence and automation that simplify repetitive tasks, improve efficiency, and help a business use its information.",
    detail:
      "We apply artificial intelligence and automation to simplify repetitive tasks, improve operational efficiency and help businesses make better use of their information.",
    includes: [
      "Intelligent automation of repetitive business tasks",
      "AI-powered workflow assistance",
      "Process evaluation and optimization",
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
      "Cloud-based solutions that balance scalability, security, reliability, and cost while staying straightforward to operate.",
    detail:
      "We design cloud-based solutions that balance scalability, security, reliability and cost while remaining straightforward to operate and maintain.",
    includes: [
      "Cloud application architecture and deployment",
      "Scalable, cost-effective cloud hosting",
      "Security, resilience and operational efficiency",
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
    title: "Business Process Improvement",
    summary:
      "Help identifying operational inefficiencies, simplifying workflows, and applying technology where it delivers a meaningful improvement.",
    detail:
      "We help businesses identify operational inefficiencies, simplify workflows and apply technology where it delivers meaningful improvements.",
    includes: [
      "Business workflow analysis and optimization",
      "Reduction of manual processes and operational friction",
      "Technology-enabled process improvements",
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
